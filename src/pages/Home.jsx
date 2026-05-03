import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import ProductCard from "../components/ProductCard";
import ReviewCard from "../components/ReviewCard";
import CountdownTimer from "../components/CountdownTimer";
import HeroSlider from "../components/HeroSlider";
import { ProductGridSkeleton, ErrorBox } from "../components/Skeleton";
import {
  TruckIcon, RefreshIcon, CashIcon, ShieldCheckIcon,
  TrophyIcon, RocketIcon, BadgeIcon, PackageIcon, TargetIcon,
  SneakersCategoryIcon, CasualCategoryIcon, FormalCategoryIcon, SportsCategoryIcon,
  BootsCategoryIcon, RunningCategoryIcon, KidsCategoryIcon, ShoesIcon,
  StarIcon,
} from "../components/Icons";
import { getProducts } from "../services/api";
import toast from "react-hot-toast";
import { categories } from "../utils/products";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const reviews = [
  { name: "Ahmed Hassan", rating: 5, review: "Absolutely love my Nike Air Max from SoleStep! The quality is premium and delivery was super fast. Will definitely order again.", date: "2 days ago" },
  { name: "Fatima Malik",  rating: 5, review: "Best shoe store in Pakistan! Got my Adidas Ultraboost and they're exactly as described. The COD option made it so convenient.", date: "1 week ago" },
  { name: "Usman Khan",    rating: 5, review: "Ordered Jordan 1s and they arrived in perfect condition. The packaging was amazing and the shoes are 100% authentic. Highly recommend!", date: "2 weeks ago" },
  { name: "Zara Ahmed",    rating: 4, review: "Great experience shopping at SoleStep. Size guide was accurate and the shoes fit perfectly. Fast shipping and great customer service.", date: "3 weeks ago" },
  { name: "Bilal Raza",    rating: 5, review: "The Timberland boots I ordered are phenomenal. Premium quality and exactly what I was looking for. SoleStep never disappoints!", date: "1 month ago" },
  { name: "Sana Javed",    rating: 5, review: "Love how easy it is to shop here. The website is clean, products are great, and the delivery was on time. 5 stars!", date: "1 month ago" },
];

const trustBadges = [
  { Icon: TruckIcon,       title: "Free Delivery",        desc: "Complimentary shipping on orders over PKR 5,000" },
  { Icon: CashIcon,        title: "Flexible Payment",     desc: "JazzCash, EasyPaisa, Bank Transfer & COD" },
  { Icon: RefreshIcon,     title: "Easy Returns",         desc: "7-day hassle-free returns & exchanges" },
  { Icon: ShieldCheckIcon, title: "100% Authentic",       desc: "Sourced directly from authorized distributors" },
];

const whyUs = [
  { Icon: TrophyIcon,  title: "100% Authentic",            desc: "Every shoe is sourced directly from authorized distributors. No fakes, ever." },
  { Icon: RocketIcon,  title: "Fast Nationwide Delivery",  desc: "Order today and receive within 2-4 business days. Express delivery available." },
  { Icon: BadgeIcon,   title: "Best Price Guarantee",      desc: "Found it cheaper elsewhere? We'll match or beat any verified price." },
  { Icon: RefreshIcon, title: "Hassle-Free Returns",       desc: "Not satisfied? Return within 7 days for a full refund or exchange." },
  { Icon: PackageIcon, title: "Premium Packaging",         desc: "Every order arrives in beautiful branded packaging — perfect for gifting." },
  { Icon: TargetIcon,  title: "Expert Curation",           desc: "Our team handpicks only the finest footwear from global top brands." },
];

const categoryIcons = {
  Sneakers: SneakersCategoryIcon,
  Casual:   CasualCategoryIcon,
  Formal:   FormalCategoryIcon,
  Sports:   SportsCategoryIcon,
  Boots:    BootsCategoryIcon,
  Running:  RunningCategoryIcon,
  Kids:     KidsCategoryIcon,
  Sandals:  ShoesIcon,
};

export default function Home() {
  const [featured, setFeatured]   = useState([]);
  const [loading,  setLoading]    = useState(true);
  const [error,    setError]      = useState(null);

  const loadFeatured = () => {
    setLoading(true);
    setError(null);
    const controller = new AbortController();

    getProducts({ featured: true, limit: 8, sort: 'popular' }, controller.signal)
      .then(setFeatured)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => setLoading(false));

    return controller;
  };

  useEffect(() => {
    const controller = loadFeatured();
    return () => controller.abort();
  }, []);

  return (
    <>
      <Helmet>
        <title>SoleStep – Premium Shoes Online | COD Available Pakistan</title>
        <meta name="description" content="Shop premium branded shoes online in Pakistan. Nike, Adidas, Jordan, Puma & more. Cash on delivery available. Free shipping above PKR 5,000." />
        <meta property="og:title" content="SoleStep – Premium Shoes Online" />
        <meta property="og:description" content="Shop authentic branded shoes at best prices in Pakistan. COD available nationwide." />
      </Helmet>

      {/* Hero Slider */}
      <HeroSlider />

      {/* Trust badges */}
      <section className="w-full max-w-screen-2xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {trustBadges.map((b) => (
            <div key={b.title} className="flex items-center gap-3 bg-gray-50 p-4 border border-gray-200">
              <b.Icon className="w-6 h-6 shrink-0 text-gray-700" />
              <div>
                <p className="font-semibold text-gray-900 text-sm">{b.title}</p>
                <p className="text-xs text-gray-500">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sale banner */}
      <section className="w-full max-w-screen-2xl mx-auto px-4 mb-6">
        <div className="bg-gradient-to-r from-black to-gray-800 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-amber-400 font-bold text-sm uppercase tracking-widest mb-1">Limited Time Offer</p>
            <p className="text-white text-xl sm:text-2xl font-black">Up to 26% OFF — Exclusive Savings Await</p>
          </div>
          <CountdownTimer label="Sale ends in" dark={true} />
          <Link to="/sale" className="bg-white text-black px-6 py-3 rounded-full font-bold text-sm whitespace-nowrap hover:bg-gray-100 transition-colors">
            Grab Deal
          </Link>
        </div>
      </section>

      {/* Categories */}
      <motion.section {...fadeUp} className="w-full max-w-screen-2xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">Shop by Category</h2>
          <p className="text-gray-500 max-w-lg mx-auto">Explore our curated collections — from performance running to premium lifestyle</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {categories.map((cat, i) => {
            const CatIcon = categoryIcons[cat.name];
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link
                  to={`/shop?category=${cat.name}`}
                  className="group relative block overflow-hidden aspect-square bg-gray-900"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-end p-5 pb-6">
                    {CatIcon && <CatIcon className="w-8 h-8 text-white mb-2" />}
                    <h3 className="text-white font-black text-lg">{cat.name}</h3>
                    <span className="text-white/70 text-xs mt-1">{cat.count} styles</span>
                    <span className="mt-3 text-xs bg-white text-black px-4 py-1.5 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Shop Now
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Featured Products */}
      <motion.section {...fadeUp} className="w-full max-w-screen-2xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">Featured Collection</h2>
            <p className="text-gray-500">Handpicked bestsellers & new arrivals</p>
          </div>
          <Link to="/shop" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-black transition-colors border-b border-gray-300 hover:border-black pb-0.5">
            View All
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {loading ? (
          <ProductGridSkeleton count={8} />
        ) : error ? (
          <ErrorBox message={error} onRetry={loadFeatured} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {featured.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}

        {!loading && !error && (
          <div className="text-center mt-8">
            <Link to="/shop" className="inline-flex items-center gap-2 bg-black text-white px-8 py-3.5 rounded-full font-semibold hover:bg-gray-800 transition-colors">
              See All Products
            </Link>
          </div>
        )}
      </motion.section>

      {/* Why Choose Us */}
      <motion.section {...fadeUp} className="bg-gray-50 py-16 my-10">
        <div className="w-full max-w-screen-2xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">Why Choose SoleStep?</h2>
            <p className="text-gray-500 max-w-xl mx-auto">We're Pakistan's most trusted premium shoe destination</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyUs.map((item) => (
              <div key={item.title} className="bg-white p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300">
                <item.Icon className="w-8 h-8 mb-4 text-gray-800" />
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Reviews */}
      <motion.section {...fadeUp} className="w-full max-w-screen-2xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">Customer Love</h2>
          <div className="flex items-center justify-center gap-3 text-gray-500">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-4 h-4" />)}
            </div>
            <span className="font-bold text-gray-900">4.9</span>
            <span>based on 2,400+ reviews</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((r) => (
            <ReviewCard key={r.name} {...r} />
          ))}
        </div>
      </motion.section>

      {/* Newsletter */}
      <motion.section {...fadeUp} className="w-full max-w-screen-2xl mx-auto px-4 py-10">
        <div className="bg-black p-10 sm:p-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Get Exclusive Deals</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">Subscribe and be the first to know about new arrivals, flash sales, and exclusive member-only discounts.</p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => { e.preventDefault(); toast.success("You're subscribed! Watch for exclusive offers."); e.target.reset(); }}
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3.5 bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-white/50 text-sm"
            />
            <button
              type="submit"
              className="bg-white text-black px-7 py-3.5 font-bold text-sm hover:bg-gray-100 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
          <p className="text-gray-600 text-xs mt-4">No spam. Unsubscribe anytime.</p>
        </div>
      </motion.section>
    </>
  );
}
