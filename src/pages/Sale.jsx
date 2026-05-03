import { useState, useMemo, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "../components/ProductCard";
import CountdownTimer from "../components/CountdownTimer";
import { ProductGridSkeleton, ErrorBox } from "../components/Skeleton";
import { TagIcon, ShoesIcon } from "../components/Icons";
import { getProducts } from "../services/api";

const CATEGORIES = ["All", "Sneakers", "Casual", "Formal", "Sports", "Boots", "Running", "Kids", "Sandals"];
const SORT_OPTIONS = [
  { value: "discount", label: "Biggest Discount" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
];

export default function Sale() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [category, setCategory]       = useState("All");
  const [sort, setSort]               = useState("discount");

  const loadProducts = useCallback(() => {
    setLoading(true);
    setError(null);
    const controller = new AbortController();
    getProducts({ sort: "newest" }, controller.signal)
      .then((data) => { setAllProducts(data); setLoading(false); })
      .catch((err) => {
        if (err.name !== "AbortError") { setError(err.message); setLoading(false); }
      });
    return controller;
  }, []);

  useEffect(() => {
    const c = loadProducts();
    return () => c.abort();
  }, [loadProducts]);

  const filtered = useMemo(() => {
    let list = allProducts.filter((p) => p.discount > 0);
    if (category !== "All") list = list.filter((p) => p.category === category);

    switch (sort) {
      case "discount":   list.sort((a, b) => (b.discount || 0) - (a.discount || 0)); break;
      case "price_asc":  list.sort((a, b) => a.price - b.price); break;
      case "price_desc": list.sort((a, b) => b.price - a.price); break;
      case "popular":    list.sort((a, b) => (b.reviews || 0) - (a.reviews || 0)); break;
      default: break;
    }
    return list;
  }, [allProducts, category, sort]);

  const totalSavings = useMemo(() =>
    filtered.reduce((sum, p) => sum + ((p.originalPrice || p.price) - p.price), 0),
  [filtered]);

  return (
    <>
      <Helmet>
        <title>Sale – Up to 30% OFF | SoleStep Pakistan</title>
        <meta name="description" content="Massive discounts on premium shoes. Nike, Adidas, Jordan & more. COD available." />
      </Helmet>

      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-red-600 via-red-700 to-black text-white">
        <div className="w-full max-w-screen-2xl mx-auto px-4 py-14 sm:py-20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <TagIcon className="w-5 h-5 text-red-300" />
                <span className="text-red-300 font-bold text-sm uppercase tracking-widest">Limited Time Offer</span>
              </div>
              <h1 className="text-5xl sm:text-7xl font-black mb-3 leading-none">
                SALE<span className="text-red-400">.</span>
              </h1>
              <p className="text-2xl sm:text-3xl font-bold text-white/80 mb-2">Up to <span className="text-yellow-400">30% OFF</span></p>
              <p className="text-white/60 max-w-md">
                Grab your favourite kicks at unbeatable prices. All sizes. All brands. Cash on delivery available.
              </p>
              {!loading && (
                <div className="flex gap-6 mt-6">
                  <div>
                    <p className="text-3xl font-black text-yellow-400">{filtered.length}</p>
                    <p className="text-white/60 text-sm">Items on Sale</p>
                  </div>
                  <div className="w-px bg-white/20" />
                  <div>
                    <p className="text-3xl font-black text-yellow-400">
                      PKR {totalSavings.toLocaleString()}
                    </p>
                    <p className="text-white/60 text-sm">Total Savings Available</p>
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="text-white/60 text-sm uppercase tracking-widest mb-3 font-semibold">Sale Ends In</p>
              <CountdownTimer label="" dark={false} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="bg-black text-white">
        <div className="w-full max-w-screen-2xl mx-auto px-4 py-3 flex flex-wrap gap-6 text-xs font-semibold uppercase tracking-widest text-white/70">
          <span>Free Shipping Above PKR 5,000</span>
          <span>·</span>
          <span>Cash on Delivery</span>
          <span>·</span>
          <span>7-Day Returns</span>
          <span>·</span>
          <span>100% Authentic</span>
        </div>
      </div>

      <div className="w-full max-w-screen-2xl mx-auto px-4 py-8">
        {/* Category tabs + sort */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
                  category === c
                    ? "bg-black text-white border-black"
                    : "border-gray-200 text-gray-600 hover:border-gray-400"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-sm text-gray-500">
              {loading ? "Loading..." : `${filtered.length} items`}
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none bg-white cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <ProductGridSkeleton count={8} />
        ) : error ? (
          <ErrorBox message={error} onRetry={loadProducts} />
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <ShoesIcon className="w-14 h-14 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No sale items in this category</h3>
            <p className="text-gray-500 mb-6">Try selecting a different category</p>
            <button onClick={() => setCategory("All")} className="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors">
              View All Sale Items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.03, duration: 0.3 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </>
  );
}
