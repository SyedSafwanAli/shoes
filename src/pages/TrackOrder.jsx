import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { API_BASE_URL } from "../config";

const STATUSES = ["pending", "confirmed", "shipped", "delivered"];
const STATUS_LABELS = {
  pending:   { label: "Order Placed",    desc: "Your order has been received" },
  confirmed: { label: "Confirmed",        desc: "Order confirmed by our team" },
  shipped:   { label: "Shipped",          desc: "Your order is on the way" },
  delivered: { label: "Delivered",        desc: "Order delivered successfully" },
  cancelled: { label: "Cancelled",        desc: "This order was cancelled" },
};

function StatusTimeline({ status }) {
  const isCancelled = status === "cancelled";
  const currentIdx  = STATUSES.indexOf(status);

  return (
    <div className="relative">
      {isCancelled ? (
        <div className="flex items-center gap-4 p-5 bg-red-50 border border-red-200 rounded-2xl">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center shrink-0">
            <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <div>
            <p className="font-bold text-red-700">Order Cancelled</p>
            <p className="text-sm text-red-500">This order has been cancelled.</p>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-0">
          {STATUSES.map((s, i) => {
            const done    = i <= currentIdx;
            const active  = i === currentIdx;
            const isLast  = i === STATUSES.length - 1;
            return (
              <div key={s} className="flex-1 flex flex-col items-center">
                {/* Line + dot */}
                <div className="flex items-center w-full">
                  <div className={`flex-1 h-1 ${i === 0 ? "invisible" : done ? "bg-black" : "bg-gray-200"}`} />
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: active ? 1.2 : 1 }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 transition-colors ${
                      done
                        ? "bg-black text-white"
                        : "bg-gray-100 border-2 border-gray-200 text-gray-400"
                    } ${active ? "ring-4 ring-black/10" : ""}`}
                  >
                    {done ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="text-xs font-bold">{i + 1}</span>
                    )}
                  </motion.div>
                  <div className={`flex-1 h-1 ${isLast ? "invisible" : done && i < currentIdx ? "bg-black" : "bg-gray-200"}`} />
                </div>
                {/* Label */}
                <div className="text-center mt-2 px-1">
                  <p className={`text-xs font-bold ${done ? "text-gray-900" : "text-gray-400"}`}>
                    {STATUS_LABELS[s].label}
                  </p>
                  {active && (
                    <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">{STATUS_LABELS[s].desc}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function TrackOrder() {
  const [form, setForm]     = useState({ orderId: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState("");
  const [order, setOrder]   = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setOrder(null);

    if (!form.orderId.trim() || !form.phone.trim()) {
      setError("Please enter both Order ID and phone number.");
      return;
    }

    setLoading(true);
    try {
      const res  = await fetch(`${API_BASE_URL}/track.php`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ order_id: form.orderId.trim(), phone: form.phone.trim() }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || "Order not found. Check your details.");
      } else {
        setOrder(data.order);
      }
    } catch {
      setError("Could not connect. Make sure XAMPP is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Track Your Order | SoleStep Pakistan</title>
        <meta name="description" content="Track your SoleStep order status. Enter your order ID and phone number to see delivery updates." />
      </Helmet>

      <div className="w-full max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h1 className="text-3xl font-black text-gray-900 mb-2">Track Your Order</h1>
          <p className="text-gray-500">Enter your order ID and phone number to check delivery status</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 p-6 sm:p-8 rounded-2xl shadow-sm mb-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Order ID</label>
              <input
                type="text"
                value={form.orderId}
                onChange={(e) => setForm((p) => ({ ...p, orderId: e.target.value }))}
                placeholder="e.g. 42"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="03001234567"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-gray-400"
              />
            </div>
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-600 bg-red-50 px-4 py-2.5 rounded-lg">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full bg-black text-white py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Tracking...
              </>
            ) : "Track Order"}
          </button>
        </form>

        {/* Result */}
        <AnimatePresence>
          {order && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
            >
              {/* Order header */}
              <div className="bg-gray-900 text-white px-6 py-5 flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Order</p>
                  <p className="text-2xl font-black">#{order.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-xs mb-1">{order.created_at}</p>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    order.status === "delivered"  ? "bg-green-500 text-white"  :
                    order.status === "shipped"    ? "bg-blue-500 text-white"   :
                    order.status === "confirmed"  ? "bg-yellow-400 text-black" :
                    order.status === "cancelled"  ? "bg-red-500 text-white"    :
                    "bg-gray-600 text-white"
                  }`}>
                    {STATUS_LABELS[order.status]?.label || order.status}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Timeline */}
                <StatusTimeline status={order.status} />

                {/* Product */}
                <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                  {order.product_image && (
                    <img
                      src={order.product_image}
                      alt={order.product_name}
                      className="w-16 h-16 rounded-lg object-cover bg-white border border-gray-200 shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{order.product_name}</p>
                    <p className="text-sm text-gray-500 mt-0.5">Qty: {order.quantity}</p>
                    <p className="text-sm font-bold text-gray-900 mt-1">PKR {parseInt(order.total_price).toLocaleString()}</p>
                  </div>
                </div>

                {/* Delivery info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-2 font-semibold">Delivery To</p>
                    <p className="font-semibold text-gray-900">{order.customer_name}</p>
                    <p className="text-sm text-gray-500 mt-1">{order.address}</p>
                    <p className="text-sm text-gray-500">{order.city}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-2 font-semibold">Payment</p>
                    <p className="font-semibold text-gray-900">Cash on Delivery</p>
                    <p className="text-sm text-green-600 font-semibold mt-1">Pay on arrival</p>
                    <p className="text-xs text-gray-400 mt-2">Phone: {order.phone}</p>
                  </div>
                </div>

                {order.notes && (
                  <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl">
                    <p className="text-xs text-amber-600 font-semibold uppercase tracking-widest mb-1">Notes</p>
                    <p className="text-sm text-gray-700">{order.notes}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
