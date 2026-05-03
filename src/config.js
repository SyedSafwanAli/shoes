// ============================================================
// API Configuration
// Set VITE_API_URL in .env for production
// ============================================================

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost/backend/api';

// WhatsApp number for order notifications
export const WHATSAPP_NUMBER = '923001234567';

// Free shipping threshold (PKR)
export const FREE_SHIPPING_THRESHOLD = 5000;

// Shipping fee (PKR)
export const SHIPPING_FEE = 299;
