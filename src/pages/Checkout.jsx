import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useCartContext } from "../context/CartContext";
import { formatPrice } from "../utils/products";

const CITIES = [
  "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan",
  "Peshawar", "Quetta", "Sialkot", "Gujranwala", "Hyderabad", "Abbottabad",
  "Bahawalpur", "Sargodha", "Sukkur", "Larkana",
];

export default function Checkout() {
  const { cart, total, clearCart } = useCartContext();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", city: "", address: "", notes: "",
  });
  const [errors, setErrors] = useState({});

  const shipping = total >= 5000 ? 0 : 299;
  const orderTotal = total + shipping;

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.phone.trim() || !/^03[0-9]{9}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter a valid Pakistani number (03XXXXXXXXX)";
    if (!form.city) e.city = "Please select your city";
    if (!form.address.trim() || form.address.trim().length < 10) e.address = "Please enter your complete address";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    clearCart();
    setSubmitted(true);
  };

  const onChange = (field) => (e) => {
    setForm((p) => ({ ...p, [field]: e.target.value }));
    setErrors((p) => ({ ...p, [field]: "" }));
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h1 className="text-3xl font-black text-gray-900 mb-3">Order Placed! 🎉</h1>
          <p className="text-gray-500 mb-2">Thank you, <span className="font-semibold text-gray-900">{form.name}</span>!</p>
          <p className="text-gray-500 mb-8">
            Your order will be delivered to <span className="font-semibold text-gray-900">{form.city}</span> within 2-4 business days. Our team will call you to confirm.
          </p>
          <div className="bg-gray-50  p-5 mb-8 text-left space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Order Total</span>
              <span className="font-bold">{formatPrice(orderTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Payment</span>
              <span className="font-semibold text-green-600">Cash on Delivery</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Phone</span>
              <span className="font-semibold">{form.phone}</span>
            </div>
          </div>
          <button onClick={() => navigate("/")} className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors">
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <>
      <Helmet>
        <title>Checkout | SoleStep Pakistan</title>
        <meta name="description" content="Complete your order with cash on delivery. Fast and secure checkout." />
      </Helmet>

      <div className="w-full max-w-screen-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-1">Checkout</h1>
          <p className="text-gray-500 text-sm">Fill in your details below. Pay on delivery.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-5">
            <div className="bg-amber-50 border border-amber-200  p-4 flex items-center gap-3">
              <span className="text-xl">🏠</span>
              <div>
                <p className="font-semibold text-amber-900 text-sm">Cash on Delivery Only</p>
                <p className="text-amber-700 text-xs">Pay when your order arrives at your doorstep</p>
              </div>
            </div>

            <div className="bg-white border border-gray-100  p-6 space-y-5">
              <h2 className="font-bold text-gray-900 text-lg">Delivery Information</h2>

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={onChange("name")}
                  placeholder="e.g. Ahmed Hassan"
                  className={`w-full border rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 transition-colors ${errors.name ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={onChange("phone")}
                  placeholder="03001234567"
                  className={`w-full border rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 transition-colors ${errors.phone ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">City *</label>
                <select
                  value={form.city}
                  onChange={onChange("city")}
                  className={`w-full border rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 bg-white transition-colors ${errors.city ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                >
                  <option value="">Select your city</option>
                  {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Complete Address *</label>
                <textarea
                  value={form.address}
                  onChange={onChange("address")}
                  placeholder="House #, Street, Block, Area (e.g. House #12, Street 5, Gulshan-e-Iqbal)"
                  rows={3}
                  className={`w-full border rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 resize-none transition-colors ${errors.address ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Order Notes (Optional)</label>
                <textarea
                  value={form.notes}
                  onChange={onChange("notes")}
                  placeholder="Any special instructions for delivery..."
                  rows={2}
                  className="w-full border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-4.5 py-4  font-bold text-base hover:bg-gray-800 transition-colors disabled:opacity-70 flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Placing Order...
                </>
              ) : (
                <>Confirm Order – {formatPrice(orderTotal)}</>
              )}
            </button>

            <p className="text-center text-xs text-gray-400">
              By confirming, you agree to our terms. Our team will call to verify your order.
            </p>
          </form>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="bg-gray-50  p-6 sticky top-24">
              <h2 className="font-bold text-gray-900 mb-5">Your Order ({cart.length} items)</h2>
              <div className="space-y-3 mb-5 max-h-72 overflow-y-auto">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-3 items-center">
                    <div className="relative">
                      <img src={item.image} alt={item.name} className="w-14 h-14 rounded object-cover bg-white" />
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-black text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-400">Size: UK {item.size}</p>
                    </div>
                    <span className="text-sm font-bold text-gray-900 shrink-0">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-black text-gray-900 text-lg border-t border-gray-200 pt-2">
                  <span>Total</span>
                  <span>{formatPrice(orderTotal)}</span>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {["Cash on Delivery", "100% Authentic Shoes", "Free Returns in 7 Days", "Secure Order"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-xs text-gray-600">
                    <span className="text-green-500 font-bold">✓</span> {b}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
