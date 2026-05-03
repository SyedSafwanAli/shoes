import { useState, useEffect, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { useCartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import ReviewCard from "../components/ReviewCard";
import { DetailSkeleton, ErrorBox } from "../components/Skeleton";
import { ShoesIcon, TruckIcon, PackageIcon, RefreshIcon, MessageIcon, CheckIcon } from "../components/Icons";
import { getProduct } from "../services/api";
import { formatPrice } from "../utils/products";

const reviews = [
  { name: "Ahmed R.", rating: 5, review: "Absolutely amazing quality. Fits true to size and very comfortable.", date: "1 week ago" },
  { name: "Fatima K.", rating: 4, review: "Great shoes, fast delivery. The color is exactly as shown.", date: "2 weeks ago" },
  { name: "Usman B.", rating: 5, review: "Best purchase I've made in a long time. Premium quality!", date: "3 weeks ago" },
];

export default function ProductDetail() {
  const { slug }     = useParams();
  const navigate     = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useCartContext();

  const [product,      setProduct]      = useState(null);
  const [related,      setRelated]      = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity,     setQuantity]     = useState(1);
  const [activeImage,  setActiveImage]  = useState(0);
  const [tab,          setTab]          = useState("description");

  const loadProduct = useCallback((signal) => {
    setLoading(true);
    setError(null);
    setSelectedSize(null);
    setQuantity(1);
    setActiveImage(0);
    setTab("description");

    getProduct(slug, signal)
      .then(({ product: p, related: r }) => {
        setProduct(p);
        setRelated(r);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });
  }, [slug]);

  useEffect(() => {
    const controller = new AbortController();
    loadProduct(controller.signal);
    return () => controller.abort();
  }, [loadProduct]);

  const handleAddToCart = () => {
    if (!selectedSize) { toast.error("Please select a size"); return; }
    addToCart(product, selectedSize, quantity);
    toast.success("Added to cart!");
  };

  const handleBuyNow = () => {
    if (!selectedSize) { toast.error("Please select a size"); return; }
    addToCart(product, selectedSize, quantity);
    navigate("/checkout");
  };

  // ── Loading ──────────────────────────────────────────────────
  if (loading) return <DetailSkeleton />;

  // ── Error ────────────────────────────────────────────────────
  if (error) {
    return (
      <ErrorBox
        message={error}
        onRetry={() => {
          const ctrl = new AbortController();
          loadProduct(ctrl.signal);
        }}
      />
    );
  }

  // ── Not found ────────────────────────────────────────────────
  if (!product) {
    return (
      <div className="text-center py-32">
        <ShoesIcon className="w-14 h-14 mx-auto mb-4 text-gray-300" />
        <h2 className="text-2xl font-bold mb-2">Product not found</h2>
        <Link to="/shop" className="text-gray-500 underline">Back to shop</Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const images     = product.images?.length ? product.images : [product.image];

  return (
    <>
      <Helmet>
        <title>{product.name} | SoleStep Pakistan</title>
        <meta name="description" content={`Buy ${product.name} online in Pakistan. ${(product.description || '').slice(0, 120)}... Cash on delivery available.`} />
      </Helmet>

      <div className="w-full max-w-screen-2xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:text-gray-700 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-gray-700 transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-gray-700 transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-700 font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* ── Images ── */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden bg-gray-100">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  src={images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.discount > 0 && (
                  <span className="bg-black text-white text-xs font-bold px-3 py-1 rounded-full">-{product.discount}% OFF</span>
                )}
                {product.stock <= 5 && product.stock > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">Only {product.stock} left!</span>
                )}
                {product.stock === 0 && (
                  <span className="bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">Out of Stock</span>
                )}
              </div>

              <button
                onClick={() => toggleWishlist(product)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${wishlisted ? "bg-red-50 text-red-500" : "bg-white text-gray-400 hover:text-red-500"}`}
              >
                <svg className="w-5 h-5" fill={wishlisted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-20 h-20 rounded overflow-hidden border-2 transition-all ${activeImage === i ? "border-black" : "border-transparent hover:border-gray-300"}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Info ── */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{product.category}</p>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 leading-tight">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating || 4.5) ? "text-amber-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-bold text-gray-900">{product.rating}</span>
              <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-black text-gray-900">{formatPrice(product.price)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-lg text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="bg-green-100 text-green-700 text-sm font-bold px-2.5 py-0.5 rounded-full">
                    Save {formatPrice(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {["COD Available", "Free Returns", "100% Authentic"].map((b) => (
                <span key={b} className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1">
                  <CheckIcon className="w-3 h-3 text-green-500" /> {b}
                </span>
              ))}
            </div>

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div className="mb-5">
                <p className="text-sm font-semibold text-gray-700 mb-2">
                  Color: <span className="font-normal text-gray-500">{product.colors[0]}</span>
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map((c) => (
                    <span key={c} className="px-3 py-1.5 border border-gray-200 rounded-sm text-sm text-gray-600">{c}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Size selector */}
            {product.sizes?.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-700">
                    Size (UK): {selectedSize && <span className="font-bold text-black">{selectedSize}</span>}
                  </p>
                  <button className="text-xs text-gray-400 underline hover:text-gray-700">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`w-12 h-12 rounded text-sm font-semibold border-2 transition-all ${selectedSize === s ? "border-black bg-black text-white" : "border-gray-200 text-gray-700 hover:border-gray-400"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {!selectedSize && (
                  <p className="text-xs text-gray-400 mt-2">Please select a size to continue</p>
                )}
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-2">Quantity</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-200 rounded overflow-hidden">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">−</button>
                  <span className="w-12 text-center font-semibold text-sm">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(product.stock || 10, quantity + 1))} className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">+</button>
                </div>
                <span className="text-xs text-gray-400">{product.stock} in stock</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 border-2 border-black text-black py-4 font-bold hover:bg-black hover:text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 bg-black text-white py-4 font-bold hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buy Now – COD
              </button>
            </div>

            {/* Delivery info */}
            <div className="bg-gray-50 p-4 space-y-3">
              {[
                { Icon: TruckIcon,   text: "Free delivery on orders above PKR 5,000" },
                { Icon: PackageIcon, text: "Ships within 1-2 business days" },
                { Icon: RefreshIcon, text: "7-day easy returns & exchanges" },
                { Icon: MessageIcon, text: "Need help? Chat on WhatsApp" },
              ].map((i) => (
                <div key={i.text} className="flex items-center gap-3 text-sm text-gray-600">
                  <i.Icon className="w-4 h-4 shrink-0 text-gray-500" />
                  <span>{i.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="mt-16 border-t border-gray-100 pt-10">
          <div className="flex gap-6 border-b border-gray-100 mb-8">
            {["description", "features", "reviews"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`pb-3 text-sm font-semibold capitalize border-b-2 transition-colors ${tab === t ? "border-black text-black" : "border-transparent text-gray-400 hover:text-gray-700"}`}
              >
                {t === "reviews" ? `Reviews (${reviews.length})` : t}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {tab === "description" && (
                <p className="text-gray-600 leading-relaxed max-w-3xl">{product.description}</p>
              )}
              {tab === "features" && (
                <ul className="space-y-3 max-w-xl">
                  {(product.features || []).map((f) => (
                    <li key={f} className="flex items-center gap-3 text-gray-700">
                      <span className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center shrink-0">
                        <CheckIcon className="w-3 h-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                  {(!product.features || product.features.length === 0) && (
                    <p className="text-gray-400 text-sm">No features listed.</p>
                  )}
                </ul>
              )}
              {tab === "reviews" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {reviews.map((r) => <ReviewCard key={r.name} {...r} />)}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Related products ── */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-gray-100 pt-10">
            <h2 className="text-2xl font-black text-gray-900 mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      {/* Sticky mobile bar */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-gray-100 p-4 flex gap-3 lg:hidden z-40 shadow-2xl">
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="flex-1 border-2 border-black text-black py-3.5 rounded font-bold text-sm hover:bg-black hover:text-white transition-all disabled:opacity-50"
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          disabled={product.stock === 0}
          className="flex-1 bg-black text-white py-3.5 rounded font-bold text-sm hover:bg-gray-800 transition-colors disabled:opacity-50"
        >
          Buy Now
        </button>
      </div>
    </>
  );
}
