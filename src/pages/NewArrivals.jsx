import { useState, useMemo, useEffect, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton, ErrorBox } from "../components/Skeleton";
import { SparkleIcon, ShoesIcon } from "../components/Icons";
import { getProducts } from "../services/api";

const CATEGORIES = ["All", "Sneakers", "Casual", "Formal", "Sports", "Boots", "Running", "Kids", "Sandals"];

export default function NewArrivals() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [category, setCategory]       = useState("All");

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
    let list = allProducts.filter((p) => p.isNew);
    if (category !== "All") list = list.filter((p) => p.category === category);
    return list;
  }, [allProducts, category]);

  return (
    <>
      <Helmet>
        <title>New Arrivals | SoleStep Pakistan</title>
        <meta name="description" content="Check out the latest shoe arrivals at SoleStep. Fresh styles from Nike, Adidas, Jordan & more." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        <div className="w-full max-w-screen-2xl mx-auto px-4 py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <SparkleIcon className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 font-bold text-sm uppercase tracking-widest">Just Dropped</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black mb-3 leading-none">
              NEW<br />ARRIVALS<span className="text-yellow-400">.</span>
            </h1>
            <p className="text-white/60 max-w-lg text-lg">
              The freshest kicks just landed. Be the first to grab the latest styles before they sell out.
            </p>
            {!loading && (
              <p className="mt-6 text-yellow-400 font-bold text-xl">{filtered.length} New Styles</p>
            )}
          </motion.div>
        </div>
      </section>

      <div className="w-full max-w-screen-2xl mx-auto px-4 py-8">
        {/* Category tabs */}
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
          <span className="text-sm text-gray-500 shrink-0">
            {loading ? "Loading..." : `${filtered.length} items`}
          </span>
        </div>

        {/* Grid */}
        {loading ? (
          <ProductGridSkeleton count={8} />
        ) : error ? (
          <ErrorBox message={error} onRetry={loadProducts} />
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <ShoesIcon className="w-14 h-14 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No new arrivals in this category</h3>
            <button onClick={() => setCategory("All")} className="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors mt-4">
              View All New Arrivals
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
