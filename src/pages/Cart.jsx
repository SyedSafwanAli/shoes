import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { useCartContext } from "../context/CartContext";
import { CartIcon, CheckIcon } from "../components/Icons";
import { formatPrice } from "../utils/products";

const COUPONS = { SOLE10: 10, FIRST20: 20, SAVE15: 15 };

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total, itemCount } = useCartContext();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState("");
  const navigate = useNavigate();

  const applyCoupon = () => {
    const pct = COUPONS[coupon.toUpperCase()];
    if (pct) {
      setDiscount(pct);
      setCouponApplied(coupon.toUpperCase());
      toast.success(`${pct}% discount applied!`);
    } else {
      toast.error("Invalid coupon code");
    }
  };

  const discountAmount = Math.round(total * discount / 100);
  const finalTotal = total - discountAmount;
  const shipping = finalTotal >= 5000 ? 0 : 299;
  const orderTotal = finalTotal + shipping;

  if (cart.length === 0) {
    return (
      <>
        <Helmet>
          <title>Your Cart | SoleStep Pakistan</title>
        </Helmet>
        <div className="max-w-2xl mx-auto px-4 py-32 text-center">
          <CartIcon className="w-16 h-16 mx-auto mb-6 text-gray-300" />
          <h1 className="text-2xl font-black text-gray-900 mb-3">Your cart is empty</h1>
          <p className="text-gray-500 mb-8">Looks like you haven't added any shoes yet. Start shopping!</p>
          <Link to="/shop" className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors">
            Browse Shoes
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`Cart (${itemCount} items) | SoleStep Pakistan`}</title>
        <meta name="description" content="Review your cart and proceed to checkout. Cash on delivery available." />
      </Helmet>

      <div className="w-full max-w-screen-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-8">
          Shopping Cart <span className="text-gray-400 font-normal text-xl">({itemCount} items)</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={`${item.id}-${item.size}`}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white border border-gray-100  p-4 sm:p-5 flex gap-4 hover:border-gray-200 hover:shadow-sm transition-all"
                >
                  <Link to={`/product/${item.slug}`} className="shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded bg-gray-50"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase">{item.category}</p>
                        <Link to={`/product/${item.slug}`}>
                          <h3 className="font-bold text-gray-900 text-sm sm:text-base hover:underline leading-tight">{item.name}</h3>
                        </Link>
                      </div>
                      <button
                        onClick={() => { removeFromCart(item.id, item.size); toast("Item removed"); }}
                        className="text-gray-300 hover:text-red-500 transition-colors shrink-0"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-sm">Size: UK {item.size}</span>
                    </div>

                    <div className="flex items-center justify-between flex-wrap gap-3">
                      <div className="flex items-center border border-gray-200 rounded overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600 text-lg"
                        >
                          −
                        </button>
                        <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600 text-lg"
                        >
                          +
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                        {item.quantity > 1 && (
                          <p className="text-xs text-gray-400">{formatPrice(item.price)} each</p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <div className="flex justify-between items-center pt-2">
              <Link to="/shop" className="text-sm text-gray-500 hover:text-black transition-colors flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50  p-6 sticky top-24">
              <h2 className="font-bold text-gray-900 text-lg mb-5">Order Summary</h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal ({itemCount} items)</span>
                  <span>{formatPrice(total)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Coupon ({couponApplied})</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                    {shipping === 0 ? "FREE" : formatPrice(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-gray-400">Add {formatPrice(5000 - finalTotal)} more for free shipping</p>
                )}
                <div className="border-t border-gray-200 pt-3 flex justify-between font-black text-gray-900 text-lg">
                  <span>Total</span>
                  <span>{formatPrice(orderTotal)}</span>
                </div>
              </div>

              {/* Coupon */}
              {!couponApplied ? (
                <div className="flex gap-2 mb-5">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Coupon code"
                    className="flex-1 border border-gray-200 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 bg-white"
                    onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
                  />
                  <button onClick={applyCoupon} className="bg-black text-white px-4 py-2.5 rounded text-sm font-semibold hover:bg-gray-800 transition-colors">
                    Apply
                  </button>
                </div>
              ) : (
                <div className="bg-green-50 border border-green-200 rounded px-4 py-2.5 mb-5 flex items-center justify-between">
                  <span className="text-green-700 text-sm font-medium flex items-center gap-1"><CheckIcon className="w-3.5 h-3.5" /> {couponApplied} applied</span>
                  <button onClick={() => { setDiscount(0); setCouponApplied(""); setCoupon(""); }} className="text-xs text-gray-400 hover:text-gray-700">Remove</button>
                </div>
              )}

              <p className="text-xs text-gray-400 mb-3">Try: SOLE10, FIRST20, SAVE15</p>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-black text-white py-4  font-bold hover:bg-gray-800 transition-colors mb-3"
              >
                Proceed to Checkout
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Secure checkout — Cash on Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
