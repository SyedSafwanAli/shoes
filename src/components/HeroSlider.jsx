import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { StarIcon } from "./Icons";
import { getSlides } from "../services/api";

// Tailwind gradient classes — must be spelled out so JIT includes them
const ACCENT_MAP = {
  neutral: "from-white to-gray-400",
  blue:    "from-blue-300 to-white",
  red:     "from-red-400 to-white",
  amber:   "from-amber-300 to-white",
  green:   "from-green-300 to-white",
  purple:  "from-purple-400 to-white",
};

const FALLBACK_SLIDES = [
  {
    id: 1,
    badge: "New Collection 2025",
    title: "Step Into",
    highlight: "Excellence",
    desc: "Pakistan's premier destination for authentic branded footwear. Competitive prices, genuine products, and nationwide delivery.",
    cta: { label: "Shop Now", href: "/shop" },
    cta2: { label: "View Sneakers", href: "/shop?category=Sneakers" },
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=90",
    accent: ACCENT_MAP.neutral,
    tag: "Nike Air Max",
  },
  {
    id: 2,
    badge: "Adidas Originals",
    title: "Engineered",
    highlight: "For Champions",
    desc: "Performance footwear that goes the distance. Every pair is designed for those who refuse to compromise on quality.",
    cta: { label: "Explore Running", href: "/shop?category=Running" },
    cta2: { label: "New Arrivals", href: "/new-arrivals" },
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=1600&q=90",
    accent: ACCENT_MAP.blue,
    tag: "Adidas Ultraboost",
  },
  {
    id: 3,
    badge: "Jordan Brand",
    title: "Heritage",
    highlight: "Reimagined",
    desc: "Iconic silhouettes that define a generation. Shop the latest Jordan Brand drops with guaranteed authenticity.",
    cta: { label: "Shop Jordans", href: "/shop?category=Sneakers" },
    cta2: { label: "Browse All", href: "/shop" },
    image: "https://images.unsplash.com/photo-1556906781-9a412961a28b?w=1600&q=90",
    accent: ACCENT_MAP.red,
    tag: "Air Jordan 1",
  },
  {
    id: 4,
    badge: "Exclusive Savings — Up to 26% OFF",
    title: "Premium Style,",
    highlight: "Exceptional Value",
    desc: "Discover hand-selected footwear at our best prices. Pay with JazzCash, EasyPaisa, or Cash on Delivery.",
    cta: { label: "Shop the Sale", href: "/sale" },
    cta2: { label: "View Bestsellers", href: "/shop" },
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=1600&q=90",
    accent: ACCENT_MAP.amber,
    tag: "Sale Collection",
  },
];

function transformSlide(s) {
  return {
    id:        s.id,
    badge:     s.badge,
    title:     s.title,
    highlight: s.highlight,
    desc:      s.description,
    cta:       { label: s.cta_label, href: s.cta_href },
    cta2:      s.cta2_label ? { label: s.cta2_label, href: s.cta2_href } : null,
    image:     s.image_url,
    accent:    ACCENT_MAP[s.accent_key] ?? ACCENT_MAP.neutral,
    tag:       s.badge || s.title,
  };
}

const slideVariants = {
  enter:  (dir) => ({ opacity: 0, x: dir > 0 ?  80 : -80 }),
  center: { opacity: 1, x: 0 },
  exit:   (dir) => ({ opacity: 0, x: dir > 0 ? -80 :  80 }),
};

const bgVariants = {
  enter:  { opacity: 0, scale: 1.04 },
  center: { opacity: 0.35, scale: 1 },
  exit:   { opacity: 0, scale: 0.97 },
};

export default function HeroSlider() {
  const [slides,  setSlides]  = useState(FALLBACK_SLIDES);
  const [current, setCurrent] = useState(0);
  const [dir,     setDir]     = useState(1);
  const [paused,  setPaused]  = useState(false);

  // Fetch slides from API; fall back to FALLBACK_SLIDES if empty/error
  useEffect(() => {
    const controller = new AbortController();
    getSlides(controller.signal)
      .then((raw) => {
        if (raw.length > 0) setSlides(raw.map(transformSlide));
      })
      .catch(() => {}); // keep fallback on error
    return () => controller.abort();
  }, []);

  const goTo = useCallback((idx) => {
    setDir(idx > current ? 1 : -1);
    setCurrent(idx);
  }, [current]);

  const next = useCallback(() => {
    setDir(1);
    setCurrent((c) => (c + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setDir(-1);
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, paused, slides.length]);

  const slide = slides[current];

  return (
    <section
      className="relative min-h-[90vh] flex items-center bg-[#0a0a0a] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background */}
      <AnimatePresence mode="sync" custom={dir}>
        <motion.div
          key={`bg-${slide.id}`}
          className="absolute inset-0"
          variants={bgVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <img
            src={slide.image}
            alt={slide.tag}
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative w-full max-w-screen-2xl mx-auto px-4 py-20">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={`content-${slide.id}`}
            className="max-w-2xl"
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: "easeInOut" }}
          >
            {slide.badge && (
              <span className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
                {slide.badge}
              </span>
            )}

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              {slide.title}
              <br />
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${slide.accent}`}>
                {slide.highlight}
              </span>
            </h1>

            <p className="text-gray-300 text-lg sm:text-xl mb-8 leading-relaxed max-w-xl">
              {slide.desc}
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                to={slide.cta.href}
                className="bg-white text-black px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
              >
                {slide.cta.label}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              {slide.cta2 && (
                <Link
                  to={slide.cta2.href}
                  className="border border-white/30 text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-white/10 transition-colors"
                >
                  {slide.cta2.label}
                </Link>
              )}
            </div>

            <div className="flex items-center gap-6 text-white/70 text-sm">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["A", "F", "U"].map((l, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 border-2 border-black flex items-center justify-center text-white text-xs font-bold"
                    >
                      {l}
                    </div>
                  ))}
                </div>
                <span>10,000+ happy customers</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-amber-400 font-bold">4.9</span>
                <span className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-3.5 h-3.5" />)}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:scale-110"
            aria-label="Previous slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={next}
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:scale-110"
            aria-label="Next slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Dots */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`transition-all duration-300 rounded-full ${
                i === current ? "w-8 h-2.5 bg-white" : "w-2.5 h-2.5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      )}

      {/* Progress bar */}
      {!paused && slides.length > 1 && (
        <motion.div
          key={`progress-${current}`}
          className="absolute bottom-0 left-0 h-[3px] bg-white/60 z-20"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 5, ease: "linear" }}
        />
      )}
    </section>
  );
}
