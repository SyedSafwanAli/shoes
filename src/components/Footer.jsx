import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="w-full max-w-screen-2xl mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-black text-xs font-black">SS</span>
              </div>
              <span className="text-xl font-black tracking-tight">
                SOLE<span className="text-gray-400">STEP</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Pakistan's trusted destination for authentic premium footwear. Quality craftsmanship, genuine products, delivered nationwide.
            </p>
            <div className="flex gap-3">
              {[
                { label: "Facebook", href: "#", icon: "f" },
                { label: "Instagram", href: "#", icon: "in" },
                { label: "WhatsApp", href: "https://wa.me/923001234567", icon: "w" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 border border-gray-700 flex items-center justify-center text-gray-400 hover:border-white hover:text-white transition-colors text-xs font-bold"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm tracking-widest uppercase mb-4 text-gray-300">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { to: "/",            label: "Home" },
                { to: "/shop",        label: "Shop All" },
                { to: "/sale",        label: "Sale" },
                { to: "/new-arrivals",label: "New Arrivals" },
                { to: "/wishlist",    label: "My Wishlist" },
                { to: "/about",       label: "About Us" },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-semibold text-sm tracking-widest uppercase mb-4 text-gray-300">Help</h3>
            <ul className="space-y-2.5">
              {[
                { to: "/contact",     label: "Contact Us" },
                { to: "/track-order", label: "Track Order" },
                { to: "/contact",     label: "Returns & Exchange" },
                { to: "/contact",     label: "Size Guide" },
                { to: "/contact",     label: "FAQs" },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm tracking-widest uppercase mb-4 text-gray-300">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex gap-3 items-start">
                <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Gulshan-e-Iqbal, Karachi, Pakistan
              </li>
              <li className="flex gap-3 items-center">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +92 300 1234567
              </li>
              <li className="flex gap-3 items-center">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@solestep.pk
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="bg-gray-800 text-gray-300 text-xs px-3 py-1.5">JazzCash</span>
              <span className="bg-gray-800 text-gray-300 text-xs px-3 py-1.5">EasyPaisa</span>
              <span className="bg-gray-800 text-gray-300 text-xs px-3 py-1.5">Cash on Delivery</span>
              <span className="bg-gray-800 text-gray-300 text-xs px-3 py-1.5">Bank Transfer</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© 2025 SoleStep. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/contact" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-gray-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
