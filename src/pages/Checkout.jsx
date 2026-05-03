import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { useCartContext } from "../context/CartContext";
import { useSettings } from "../context/SettingsContext";
import { formatPrice } from "../utils/products";
import { submitCartOrders } from "../services/api";

const CITIES = [
  "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan",
  "Peshawar", "Quetta", "Sialkot", "Gujranwala", "Hyderabad", "Abbottabad",
  "Bahawalpur", "Sargodha", "Sukkur", "Larkana",
];

const PAYMENT_METHODS = [
  {
    id: "cod",
    label: "Cash on Delivery",
    desc: "Pay in cash when your order arrives. No upfront payment required.",
    badge: "Most Popular",
  },
  {
    id: "jazzcash",
    label: "JazzCash",
    desc: "Pay instantly via JazzCash mobile wallet.",
    badge: "Instant",
  },
  {
    id: "easypaisa",
    label: "EasyPaisa",
    desc: "Pay via EasyPaisa mobile account or retailer.",
    badge: null,
  },
  {
    id: "bank",
    label: "Bank Transfer",
    desc: "Direct transfer via IBFT or internet banking.",
    badge: null,
  },
];

function buildPaymentInfo(settings) {
  return {
    jazzcash: {
      bgCls: "bg-red-50 border-red-200",
      titleCls: "text-red-800",
      textCls: "text-red-700",
      accentCls: "bg-red-100 text-red-900",
      title: "JazzCash Payment Instructions",
      accountLabel: "Send to JazzCash Number",
      account: settings.jazzcash_account,
      accountTitle: settings.jazzcash_name,
      bankDetails: null,
      steps: ["Open JazzCash app or dial *786#", "Select 'Send Money'", "Enter the amount & number above, then confirm"],
      placeholder: "JazzCash Transaction ID (11 digits)",
    },
    easypaisa: {
      bgCls: "bg-emerald-50 border-emerald-200",
      titleCls: "text-emerald-800",
      textCls: "text-emerald-700",
      accentCls: "bg-emerald-100 text-emerald-900",
      title: "EasyPaisa Payment Instructions",
      accountLabel: "Send to EasyPaisa Account",
      account: settings.easypaisa_account,
      accountTitle: settings.easypaisa_name,
      bankDetails: null,
      steps: ["Open EasyPaisa app or visit an EasyPaisa retailer", "Send payment to the number above", "Note the Transaction ID from your SMS confirmation"],
      placeholder: "EasyPaisa Transaction ID",
    },
    bank: {
      bgCls: "bg-blue-50 border-blue-200",
      titleCls: "text-blue-800",
      textCls: "text-blue-700",
      accentCls: "bg-blue-100 text-blue-900",
      title: "Bank Transfer Details",
      accountLabel: null,
      account: null,
      accountTitle: null,
      bankDetails: {
        Bank: settings.bank_name,
        "Account Title": settings.bank_title,
        "Account No.": settings.bank_account,
        IBAN: settings.bank_iban,
      },
      steps: ["Log in to your internet banking or visit any bank branch", "Transfer the exact amount to the account above", "Save the Transaction / Reference ID"],
      placeholder: "Bank Transaction / Reference ID",
    },
  };
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">{label}</label>
      {children}
      {error && (
        <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
          <svg className="w-3 h-3 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (err) =>
  `w-full border rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 bg-white transition-all outline-none focus:ring-2 ${
    err
      ? "border-red-400 focus:ring-red-100 bg-red-50"
      : "border-gray-300 focus:ring-blue-100 focus:border-blue-400"
  }`;

function PaymentInstructions({ method, amount }) {
  const info = PAYMENT_INFO[method];
  if (!info) return null;
  return (
    <div className={`rounded-xl border p-4 ${info.bgCls}`}>
      <p className={`text-sm font-bold mb-3 ${info.titleCls}`}>{info.title}</p>

      {/* Amount to send */}
      <div className={`rounded-lg px-4 py-3 mb-4 flex items-center justify-between ${info.accentCls}`}>
        <span className={`text-sm font-medium ${info.textCls}`}>Amount to Transfer</span>
        <span className={`text-base font-black ${info.titleCls}`}>{formatPrice(amount)}</span>
      </div>

      {/* Bank details or mobile account */}
      {info.bankDetails ? (
        <div className="space-y-2 mb-4">
          {Object.entries(info.bankDetails).map(([k, v]) => (
            <div key={k} className="flex justify-between text-xs">
              <span className={info.textCls}>{k}</span>
              <span className={`font-semibold ${info.titleCls} select-all`}>{v}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className={`rounded-lg px-4 py-3 mb-4 flex items-center justify-between ${info.accentCls}`}>
          <div>
            <p className={`text-xs ${info.textCls}`}>{info.accountLabel}</p>
            <p className={`text-lg font-black tracking-wider ${info.titleCls}`}>{info.account}</p>
            <p className={`text-xs ${info.textCls}`}>Account Title: {info.accountTitle}</p>
          </div>
          <button
            type="button"
            onClick={() => { navigator.clipboard?.writeText(info.account.replace(/-/g, "")); toast.success("Number copied!"); }}
            className={`text-xs font-semibold px-3 py-1.5 rounded-md ${info.accentCls} hover:opacity-80 transition-opacity`}
          >
            Copy
          </button>
        </div>
      )}

      {/* Steps */}
      <ol className="space-y-1.5">
        {info.steps.map((s, i) => (
          <li key={i} className={`text-xs flex gap-2 ${info.textCls}`}>
            <span className={`shrink-0 font-bold ${info.titleCls}`}>{i + 1}.</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Checkout() {
  const { cart, total, clearCart } = useCartContext();
  const settings = useSettings();
  const PAYMENT_INFO = buildPaymentInfo(settings);
  const navigate = useNavigate();

  const [submitted, setSubmitted]     = useState(false);
  const [orderIds, setOrderIds]       = useState([]);
  const [loading, setLoading]         = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [transactionId, setTransactionId] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "", notes: "" });
  const [errors, setErrors] = useState({});

  const shipping   = total >= 5000 ? 0 : 299;
  const orderTotal = total + shipping;

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!/^03[0-9]{9}$/.test(form.phone.replace(/[\s\-]/g, ""))) e.phone = "Enter a valid Pakistani number (03XXXXXXXXX)";
    if (!form.city) e.city = "Please select your city";
    if (form.address.trim().length < 10) e.address = "Please enter your complete address";
    if (paymentMethod !== "cod" && !transactionId.trim()) e.transactionId = "Transaction ID is required to verify your payment";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const result = await submitCartOrders(cart, {
        name: form.name, phone: form.phone,
        address: form.address, city: form.city, notes: form.notes,
        paymentMethod,
        transactionId: paymentMethod !== "cod" ? transactionId : "",
      });
      if (result.failed > 0)
        toast(`${result.succeeded} of ${result.succeeded + result.failed} items ordered successfully.`, { icon: "⚠️" });
      setOrderIds(result.orderIds);
      clearCart();
      setSubmitted(true);
    } catch (err) {
      toast.error(err.message || "Order placement failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const onChange = (field) => (e) => {
    setForm((p) => ({ ...p, [field]: e.target.value }));
    setErrors((p) => ({ ...p, [field]: "" }));
  };

  if (!submitted && cart.length === 0) {
    navigate("/cart");
    return null;
  }

  const paymentLabel = PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label ?? "Cash on Delivery";

  // ── Success Screen ───────────────────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <Helmet><title>Order Confirmed | SoleStep Pakistan</title></Helmet>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 sm:p-12 max-w-lg w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.1, duration: 0.5 }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>

          <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-2">Order Confirmed</p>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">
            Thank you, {form.name.split(" ")[0]}!
          </h1>
          {orderIds.length > 0 && (
            <p className="text-gray-500 text-sm mb-1">
              Order {orderIds.length > 1 ? "IDs" : "ID"}:{" "}
              <span className="font-bold text-gray-900">#{orderIds.join(", #")}</span>
            </p>
          )}
          <p className="text-gray-500 text-sm mb-8">
            Your order is confirmed and will be delivered to <strong>{form.city}</strong> within 2–4 business days.
            {paymentMethod === "cod" ? " Our team will call to confirm." : " Payment has been recorded."}
          </p>

          <div className="bg-gray-50 rounded-xl p-5 text-left space-y-3 mb-8">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Order Total</span>
              <span className="font-bold text-gray-900">{formatPrice(orderTotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Payment Method</span>
              <span className={`font-semibold ${paymentMethod === "cod" ? "text-green-600" : "text-blue-600"}`}>
                {paymentLabel}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Delivery City</span>
              <span className="font-semibold text-gray-900">{form.city}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Contact Number</span>
              <span className="font-semibold text-gray-900">{form.phone}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/track-order"
              className="flex-1 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold text-sm hover:bg-gray-50 transition-colors text-center"
            >
              Track Order
            </Link>
            <Link
              to="/"
              className="flex-1 bg-black text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-gray-800 transition-colors text-center"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // ── Checkout Form ────────────────────────────────────────────
  return (
    <>
      <Helmet>
        <title>Secure Checkout | SoleStep Pakistan</title>
        <meta name="description" content="Complete your order securely. Multiple payment options available." />
      </Helmet>

      <div className="min-h-screen bg-white flex flex-col">
        {/* Header */}
        <header className="border-b border-gray-200 bg-white sticky top-0 z-30">
          <div className="max-w-screen-xl mx-auto px-6 h-14 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-black">SS</span>
              </div>
              <span className="text-base font-black tracking-tight text-gray-900">
                SOLE<span className="text-gray-400">STEP</span>
              </span>
            </Link>
            <nav className="hidden sm:flex items-center gap-2 text-xs text-gray-400">
              <Link to="/cart" className="hover:text-gray-700 transition-colors">Cart</Link>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-gray-900 font-semibold">Information</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-gray-400">Payment</span>
            </nav>
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="hidden sm:inline">256-bit SSL Secured</span>
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col lg:flex-row max-w-screen-xl mx-auto w-full">

          {/* ── LEFT: Form ────────────────────────────────────── */}
          <div className="flex-1 lg:max-w-[55%] px-5 sm:px-10 py-8 lg:py-12 order-2 lg:order-1">

            {/* Mobile summary toggle */}
            <button
              type="button"
              onClick={() => setSummaryOpen((v) => !v)}
              className="lg:hidden w-full flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-6 text-sm font-semibold text-gray-900"
            >
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {summaryOpen ? "Hide" : "Show"} order summary
                <svg className={`w-4 h-4 transition-transform ${summaryOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <span className="font-bold">{formatPrice(orderTotal)}</span>
            </button>

            <AnimatePresence>
              {summaryOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="lg:hidden overflow-hidden mb-6"
                >
                  <OrderSummary cart={cart} total={total} shipping={shipping} orderTotal={orderTotal} />
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} noValidate>
              {/* Contact */}
              <section className="mb-8">
                <h2 className="text-base font-bold text-gray-900 mb-4">Contact Information</h2>
                <div className="space-y-3">
                  <Field label="Full Name" error={errors.name}>
                    <input
                      type="text"
                      value={form.name}
                      onChange={onChange("name")}
                      placeholder="e.g. Ahmed Hassan"
                      autoComplete="name"
                      className={inputCls(errors.name)}
                    />
                  </Field>
                  <Field label="Phone Number" error={errors.phone}>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-500 font-medium select-none">🇵🇰</span>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={onChange("phone")}
                        placeholder="03001234567"
                        autoComplete="tel"
                        className={`${inputCls(errors.phone)} pl-10`}
                      />
                    </div>
                  </Field>
                </div>
              </section>

              {/* Shipping */}
              <section className="mb-8">
                <h2 className="text-base font-bold text-gray-900 mb-4">Delivery Address</h2>
                <div className="space-y-3">
                  <Field label="City" error={errors.city}>
                    <select value={form.city} onChange={onChange("city")} className={inputCls(errors.city)}>
                      <option value="">Select your city</option>
                      {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </Field>
                  <Field label="Complete Address" error={errors.address}>
                    <textarea
                      value={form.address}
                      onChange={onChange("address")}
                      rows={3}
                      placeholder="House #12, Street 5, Gulshan-e-Iqbal, Block 10"
                      autoComplete="street-address"
                      className={`${inputCls(errors.address)} resize-none`}
                    />
                  </Field>
                  <Field label="Order Notes (optional)" error={null}>
                    <input
                      type="text"
                      value={form.notes}
                      onChange={onChange("notes")}
                      placeholder="Any special delivery instructions..."
                      className={inputCls(false)}
                    />
                  </Field>
                </div>
              </section>

              {/* Payment Method */}
              <section className="mb-8">
                <h2 className="text-base font-bold text-gray-900 mb-4">Payment Method</h2>
                <div className="space-y-2">
                  {PAYMENT_METHODS.map((m) => (
                    <label
                      key={m.id}
                      className={`flex items-center gap-4 border rounded-xl px-4 py-3.5 cursor-pointer transition-all ${
                        paymentMethod === m.id
                          ? "border-blue-500 bg-blue-50/60 ring-1 ring-blue-500"
                          : "border-gray-200 hover:border-gray-300 bg-white"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={m.id}
                        checked={paymentMethod === m.id}
                        onChange={() => {
                          setPaymentMethod(m.id);
                          setTransactionId("");
                          setErrors((p) => ({ ...p, transactionId: "" }));
                        }}
                        className="sr-only"
                      />
                      <div
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                          paymentMethod === m.id ? "border-blue-500" : "border-gray-300"
                        }`}
                      >
                        {paymentMethod === m.id && (
                          <div className="w-2 h-2 rounded-full bg-blue-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold text-gray-900">{m.label}</span>
                          {m.badge && (
                            <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full uppercase tracking-wide">
                              {m.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">{m.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {/* Online payment instructions */}
                <AnimatePresence>
                  {paymentMethod !== "cod" && (
                    <motion.div
                      key={paymentMethod}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden mt-4"
                    >
                      <PaymentInstructions method={paymentMethod} amount={orderTotal} />
                      <div className="mt-3">
                        <Field label="Transaction ID" error={errors.transactionId}>
                          <input
                            type="text"
                            value={transactionId}
                            onChange={(e) => {
                              setTransactionId(e.target.value);
                              setErrors((p) => ({ ...p, transactionId: "" }));
                            }}
                            placeholder={PAYMENT_INFO[paymentMethod]?.placeholder ?? "Enter Transaction ID"}
                            className={inputCls(errors.transactionId)}
                          />
                        </Field>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row-reverse gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3.5 rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Placing Order...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Confirm Order · {formatPrice(orderTotal)}
                    </>
                  )}
                </button>
                <Link
                  to="/cart"
                  className="sm:w-auto flex items-center justify-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors px-4 py-3"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Return to cart
                </Link>
              </div>

              <p className="text-center text-xs text-gray-400 mt-4">
                By placing your order you agree to our{" "}
                <Link to="/contact" className="underline hover:text-gray-600">Terms & Conditions</Link>.
                Your data is protected with 256-bit SSL encryption.
              </p>
            </form>
          </div>

          {/* ── RIGHT: Order Summary ───────────────────────────── */}
          <aside className="hidden lg:block lg:w-[45%] bg-gray-50 border-l border-gray-200 px-10 py-12 order-1 lg:order-2">
            <OrderSummary cart={cart} total={total} shipping={shipping} orderTotal={orderTotal} />
          </aside>
        </div>
      </div>
    </>
  );
}

function OrderSummary({ cart, total, shipping, orderTotal }) {
  return (
    <div>
      <div className="space-y-4 mb-6">
        {cart.map((item) => (
          <div key={`${item.id}-${item.size}`} className="flex items-center gap-4">
            <div className="relative shrink-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-xl object-cover bg-white border border-gray-200 shadow-sm"
              />
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-gray-600 text-white text-xs rounded-full flex items-center justify-center font-bold leading-none">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
              <p className="text-xs text-gray-400 mt-0.5">Size: UK {item.size}</p>
            </div>
            <span className="text-sm font-bold text-gray-900 shrink-0">
              {formatPrice(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-5 space-y-3">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Subtotal · {cart.reduce((s, i) => s + i.quantity, 0)} item{cart.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""}</span>
          <span>{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Delivery</span>
          {shipping === 0
            ? <span className="text-green-600 font-semibold">Free</span>
            : <span>{formatPrice(shipping)}</span>}
        </div>
        {shipping > 0 && (
          <p className="text-xs text-gray-400">Add PKR {(5000 - total).toLocaleString()} more for free delivery</p>
        )}
      </div>

      <div className="flex justify-between items-center border-t border-gray-200 mt-4 pt-4">
        <span className="text-base font-bold text-gray-900">Order Total</span>
        <div className="text-right">
          <span className="text-xs text-gray-400 mr-1">PKR</span>
          <span className="text-2xl font-black text-gray-900">{orderTotal.toLocaleString()}</span>
        </div>
      </div>

      <div className="mt-8 space-y-2.5">
        {[
          { icon: "🔒", text: "256-bit SSL encrypted & secure" },
          { icon: "✅", text: "100% authentic, sourced from authorized distributors" },
          { icon: "🚚", text: "Nationwide delivery in 2–4 business days" },
          { icon: "↩️", text: "7-day hassle-free returns & exchanges" },
        ].map((b) => (
          <div key={b.text} className="flex items-center gap-2.5 text-xs text-gray-500">
            <span>{b.icon}</span>
            {b.text}
          </div>
        ))}
      </div>
    </div>
  );
}
