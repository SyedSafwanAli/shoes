import { useState, useMemo, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton, ErrorBox, ProductSkeleton } from "../components/Skeleton";
import { ShoesIcon } from "../components/Icons";
import { getProducts } from "../services/api";

const SIZES        = [5, 6, 7, 8, 9, 10, 11, 12];
const COLORS       = ["Black", "White", "Red", "Blue", "Navy", "Grey", "Brown", "Green"];
const CATEGORIES   = ["Sneakers", "Casual", "Formal", "Sports", "Boots", "Running", "Kids", "Sandals"];
const SORT_OPTIONS = [
  { value: "newest",     label: "Newest First" },
  { value: "price_asc",  label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "popular",    label: "Most Popular" },
  { value: "discount",   label: "Biggest Discount" },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  // ── All products fetched from API ────────────────────────────
  const [allProducts, setAllProducts] = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState(null);

  // ── Filter state ─────────────────────────────────────────────
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "",
    minPrice: "",
    maxPrice: "",
    sizes:    [],
    colors:   [],
    search:   searchParams.get("search") || "",
    sort:     "newest",
  });

  const [filtersOpen, setFiltersOpen] = useState(false);

  // ── Sync URL params → filters ────────────────────────────────
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: searchParams.get("category") || "",
      search:   searchParams.get("search")   || "",
    }));
  }, [searchParams]);

  // ── Fetch all products once ──────────────────────────────────
  const loadProducts = useCallback(() => {
    setLoading(true);
    setError(null);
    const controller = new AbortController();

    getProducts({ sort: 'newest' }, controller.signal)
      .then((data) => { setAllProducts(data); setLoading(false); })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return controller;
  }, []);

  useEffect(() => {
    const controller = loadProducts();
    return () => controller.abort();
  }, [loadProducts]);

  // ── Client-side filtering + sorting ─────────────────────────
  const filtered = useMemo(() => {
    let list = [...allProducts];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    if (filters.category) list = list.filter((p) => p.category === filters.category);
    if (filters.minPrice) list = list.filter((p) => p.price >= Number(filters.minPrice));
    if (filters.maxPrice) list = list.filter((p) => p.price <= Number(filters.maxPrice));
    if (filters.sizes.length)
      list = list.filter((p) => filters.sizes.some((s) => (p.sizes || []).includes(s)));
    if (filters.colors.length)
      list = list.filter((p) =>
        filters.colors.some((c) =>
          (p.colors || []).some((pc) => pc.toLowerCase().includes(c.toLowerCase()))
        )
      );

    switch (filters.sort) {
      case "price_asc":  list.sort((a, b) => a.price - b.price); break;
      case "price_desc": list.sort((a, b) => b.price - a.price); break;
      case "popular":    list.sort((a, b) => (b.reviews || 0) - (a.reviews || 0)); break;
      case "discount":   list.sort((a, b) => (b.discount || 0) - (a.discount || 0)); break;
      default:           break;
    }

    return list;
  }, [allProducts, filters]);

  const toggleSize  = (s) => setFilters((p) => ({
    ...p, sizes: p.sizes.includes(s) ? p.sizes.filter((x) => x !== s) : [...p.sizes, s],
  }));
  const toggleColor = (c) => setFilters((p) => ({
    ...p, colors: p.colors.includes(c) ? p.colors.filter((x) => x !== c) : [...p.colors, c],
  }));
  const clearFilters = () => setFilters({
    category: "", minPrice: "", maxPrice: "",
    sizes: [], colors: [], search: "", sort: "newest",
  });

  const hasFilters = filters.category || filters.minPrice || filters.maxPrice ||
    filters.sizes.length || filters.colors.length || filters.search;

  // ── Filter panel (shared desktop + mobile) ───────────────────
  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Search</label>
        <input
          type="text"
          value={filters.search}
          onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
          placeholder="Search shoes..."
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-gray-400"
        />
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Category</label>
        <div className="space-y-2">
          <button
            onClick={() => setFilters((p) => ({ ...p, category: "" }))}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!filters.category ? "bg-black text-white font-medium" : "text-gray-600 hover:bg-gray-50"}`}
          >
            All Categories
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilters((p) => ({ ...p, category: c }))}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${filters.category === c ? "bg-black text-white font-medium" : "text-gray-600 hover:bg-gray-50"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Price (PKR)</label>
        <div className="flex gap-2">
          <input
            type="number" placeholder="Min" value={filters.minPrice}
            onChange={(e) => setFilters((p) => ({ ...p, minPrice: e.target.value }))}
            className="w-1/2 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
          />
          <input
            type="number" placeholder="Max" value={filters.maxPrice}
            onChange={(e) => setFilters((p) => ({ ...p, maxPrice: e.target.value }))}
            className="w-1/2 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Size (UK)</label>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => toggleSize(s)}
              className={`w-10 h-10 rounded-lg text-sm font-medium border transition-colors ${filters.sizes.includes(s) ? "bg-black text-white border-black" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Color</label>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => toggleColor(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${filters.colors.includes(c) ? "bg-black text-white border-black" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {hasFilters && (
        <button
          onClick={clearFilters}
          className="w-full py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Shop Premium Shoes | SoleStep Pakistan</title>
        <meta name="description" content="Browse our full collection of premium branded shoes. Filter by category, size, color, and price. Nike, Adidas, Jordan, and more. COD available." />
      </Helmet>

      <div className="w-full max-w-screen-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
              {filters.category || "All Shoes"}
              {filters.search && <span className="text-gray-400 text-lg ml-2">"{filters.search}"</span>}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {loading ? "Loading..." : `${filtered.length} products found`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filters
              {hasFilters && <span className="bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">!</span>}
            </button>

            <select
              value={filters.sort}
              onChange={(e) => setFilters((p) => ({ ...p, sort: e.target.value }))}
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 bg-white cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 bg-white border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-gray-900">Filters</h2>
                {hasFilters && (
                  <button onClick={clearFilters} className="text-xs text-gray-400 hover:text-gray-700 transition-colors">Clear all</button>
                )}
              </div>
              <FilterPanel />
            </div>
          </aside>

          {/* Products grid */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <ProductGridSkeleton count={8} />
            ) : error ? (
              <ErrorBox message={error} onRetry={loadProducts} />
            ) : filtered.length === 0 ? (
              <div className="text-center py-24">
                <ShoesIcon className="w-14 h-14 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">No shoes found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your filters or search term</p>
                <button onClick={clearFilters} className="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors">
                  Clear Filters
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
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30 }}
              className="fixed right-0 top-0 h-full w-80 bg-white z-50 overflow-y-auto p-6 lg:hidden shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-gray-900 text-lg">Filters</h2>
                <button onClick={() => setFiltersOpen(false)} className="text-gray-400 hover:text-gray-700">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <FilterPanel />
              <button
                onClick={() => setFiltersOpen(false)}
                className="w-full mt-6 bg-black text-white py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
              >
                Show {filtered.length} results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
