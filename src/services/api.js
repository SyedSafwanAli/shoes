// ============================================================
// SoleStep API Service
// All backend communication goes through this file
// ============================================================

import { API_BASE_URL } from '../config';

// ── Custom API Error ─────────────────────────────────────────
export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name    = 'ApiError';
    this.status  = status;
    this.data    = data;
  }
}

// ── Core fetcher ─────────────────────────────────────────────
async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const config = {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  };

  try {
    const res = await fetch(url, config);
    const data = await res.json();

    if (!res.ok || data.success === false) {
      throw new ApiError(
        data.message || `Request failed (${res.status})`,
        res.status,
        data
      );
    }

    return data;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err.name === 'AbortError') throw err;
    throw new ApiError(
      'Could not connect to server. Check your connection.',
      0
    );
  }
}

// ── Products ──────────────────────────────────────────────────

/**
 * Fetch all products with optional filters
 * @param {Object} params - { category, search, sort, limit, featured }
 */
export async function getProducts(params = {}, signal = null) {
  const qs = new URLSearchParams();
  if (params.category) qs.set('category', params.category);
  if (params.search)   qs.set('search',   params.search);
  if (params.sort)     qs.set('sort',     params.sort);
  if (params.limit)    qs.set('limit',    params.limit);
  if (params.featured) qs.set('featured', '1');

  const query = qs.toString() ? `?${qs}` : '';
  const data  = await apiFetch(`/products.php${query}`, signal ? { signal } : {});
  return data.products ?? [];
}

/**
 * Fetch a single product by slug (or id)
 * @param {string} slug
 */
export async function getProduct(slug, signal = null) {
  const data = await apiFetch(
    `/product.php?slug=${encodeURIComponent(slug)}`,
    signal ? { signal } : {}
  );
  return {
    product: data.product,
    related: data.related ?? [],
  };
}

// ── Hero Slides ───────────────────────────────────────────────

export async function getSlides(signal = null) {
  const data = await apiFetch('/slides.php', signal ? { signal } : {});
  return data.slides ?? [];
}

// ── Site Settings ─────────────────────────────────────────────

export async function getSettings(signal = null) {
  const data = await apiFetch('/settings.php', signal ? { signal } : {});
  return data.settings ?? {};
}

// ── Orders ────────────────────────────────────────────────────

/**
 * Create a COD order
 * @param {Object} orderData
 * @param {string} orderData.customer_name
 * @param {string} orderData.phone
 * @param {string} orderData.address
 * @param {string} orderData.city
 * @param {number} orderData.product_id
 * @param {number} orderData.quantity
 * @param {string} [orderData.notes]
 */
export async function createOrder(orderData) {
  return apiFetch('/order.php', {
    method: 'POST',
    body: JSON.stringify(orderData),
  });
}

/**
 * Submit all cart items as individual COD orders
 * Returns array of results (success/failure per item)
 */
export async function submitCartOrders(cartItems, customerInfo) {
  const results = await Promise.allSettled(
    cartItems.map((item) =>
      createOrder({
        customer_name:  customerInfo.name,
        phone:          customerInfo.phone,
        address:        customerInfo.address,
        city:           customerInfo.city,
        notes:          customerInfo.notes || '',
        product_id:     item.id,
        quantity:       item.quantity,
        payment_method: customerInfo.paymentMethod || 'cod',
        transaction_id: customerInfo.transactionId || '',
      })
    )
  );

  const succeeded = results.filter((r) => r.status === 'fulfilled');
  const failed    = results.filter((r) => r.status === 'rejected');

  if (succeeded.length === 0) {
    // All failed
    const firstError = failed[0]?.reason;
    throw new ApiError(
      firstError?.message || 'Order failed. Please try again.',
      firstError?.status || 500
    );
  }

  return {
    succeeded: succeeded.length,
    failed:    failed.length,
    orderIds:  succeeded.map((r) => r.value.order_id),
  };
}
