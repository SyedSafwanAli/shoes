import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCartContext } from "../context/CartContext";
import { useSettings } from "../context/SettingsContext";
import { HeartIcon } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { itemCount, wishlist } = useCartContext();
  const settings = useSettings();
  const wishlistCount = wishlist?.length || 0;
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { to: "/",             label: "Home" },
    { to: "/shop",         label: "Shop" },
    { to: "/new-arrivals", label: "New Arrivals" },
    { to: "/track-order",  label: "Track Order" },
    { to: "/about",        label: "About" },
    { to: "/contact",      label: "Contact" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery("");
    }
  };

  return (
    <>
      {/* Free shipping banner */}
      <div className="bg-black text-white text-center text-xs py-2 font-medium tracking-widest uppercase">
        {settings.announcement_bar}
      </div>

      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-md" : "border-b border-gray-100"}`}
      >
        <nav className="w-full max-w-screen-2xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-black">SS</span>
            </div>
            <span className="text-xl font-black tracking-tight text-black group-hover:text-gray-700 transition-colors">
              SOLE<span className="text-gray-400">STEP</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `text-sm font-medium tracking-wide transition-colors hover:text-black ${isActive ? "text-black border-b-2 border-black pb-0.5" : "text-gray-500"}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to="/sale"
                className={({ isActive }) =>
                  `text-sm font-black tracking-wide transition-colors px-3 py-1 rounded-full ${isActive ? "bg-red-600 text-white" : "bg-red-500 text-white hover:bg-red-600"}`
                }
              >
                SALE
              </NavLink>
            </li>
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-gray-600 hover:text-black transition-colors"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 text-gray-600 hover:text-black transition-colors" aria-label="Wishlist">
              <HeartIcon className="w-5 h-5" />
              {wishlistCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold"
                >
                  {wishlistCount > 9 ? "9+" : wishlistCount}
                </motion.span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-black transition-colors" aria-label="Cart">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold"
                >
                  {itemCount > 9 ? "9+" : itemCount}
                </motion.span>
              )}
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 text-gray-600 hover:text-black transition-colors"
              aria-label="Menu"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span className={`block h-0.5 bg-current transition-transform duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`block h-0.5 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 bg-current transition-transform duration-300 ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-gray-100 bg-white"
            >
              <ul className="px-4 py-4 space-y-1">
                {navLinks.map((l) => (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.to === "/"}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `block py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-black text-white" : "text-gray-700 hover:bg-gray-50"}`
                      }
                    >
                      {l.label}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <NavLink
                    to="/sale"
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block py-2.5 px-3 rounded-lg text-sm font-black transition-colors ${isActive ? "bg-red-600 text-white" : "bg-red-500 text-white"}`
                    }
                  >
                    SALE
                  </NavLink>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.form
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              onSubmit={handleSearch}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white shadow-2xl overflow-hidden"
            >
              <div className="flex items-center px-6 py-4 gap-4">
                <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search shoes, brands, categories..."
                  className="flex-1 text-lg outline-none placeholder-gray-400 text-gray-900"
                />
                <button type="button" onClick={() => setSearchOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="border-t border-gray-100 px-6 py-3 flex gap-2 flex-wrap">
                {["Nike", "Adidas", "Sneakers", "Sports", "Formal"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => { setQuery(t); }}
                    className="text-xs bg-gray-100 hover:bg-black hover:text-white text-gray-600 px-3 py-1.5 rounded-full transition-colors"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
