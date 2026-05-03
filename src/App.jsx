import { BrowserRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "react-hot-toast";
import { useEffect, Suspense, lazy } from "react";
import { CartProvider } from "./context/CartContext";
import { SettingsProvider } from "./context/SettingsContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { PageSkeleton } from "./components/Skeleton";

const Home        = lazy(() => import("./pages/Home"));
const Shop        = lazy(() => import("./pages/Shop"));
const Sale        = lazy(() => import("./pages/Sale"));
const NewArrivals = lazy(() => import("./pages/NewArrivals"));
const Wishlist    = lazy(() => import("./pages/Wishlist"));
const TrackOrder  = lazy(() => import("./pages/TrackOrder"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Cart        = lazy(() => import("./pages/Cart"));
const Checkout    = lazy(() => import("./pages/Checkout"));
const About       = lazy(() => import("./pages/About"));
const Contact     = lazy(() => import("./pages/Contact"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout() {
  const { pathname } = useLocation();
  const isCheckout = pathname === "/checkout";

  return (
    <div className="min-h-screen flex flex-col">
      {!isCheckout && <Navbar />}
      <main className="flex-1">
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/sale" element={<Sale />} />
            <Route path="/new-arrivals" element={<NewArrivals />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/track-order" element={<TrackOrder />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={
              <div className="text-center py-32">
                <p className="text-6xl font-black text-gray-200 mb-4">404</p>
                <h1 className="text-2xl font-black mb-4 text-gray-900">Page not found</h1>
                <a href="/" className="text-gray-500 underline">Go home</a>
              </div>
            } />
          </Routes>
        </Suspense>
      </main>
      {!isCheckout && <Footer />}
      {!isCheckout && <WhatsAppButton />}
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <CartProvider>
        <SettingsProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 2500,
              style: {
                background: "#0f0f0f",
                color: "#fff",
                borderRadius: "12px",
                padding: "12px 16px",
                fontSize: "14px",
                fontWeight: 500,
              },
              success: {
                iconTheme: { primary: "#22c55e", secondary: "#fff" },
              },
              error: {
                iconTheme: { primary: "#ef4444", secondary: "#fff" },
              },
            }}
          />
        </BrowserRouter>
        </SettingsProvider>
      </CartProvider>
    </HelmetProvider>
  );
}
