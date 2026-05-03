import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { useCartContext } from "../context/CartContext";
import { formatPrice } from "../utils/products";
import { HeartIcon, CartIcon, ShoesIcon } from "../components/Icons";

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useCartContext();

  const handleMoveToCart = (product) => {
    addToCart(product, product.sizes?.[0] || 7, 1);
    toggleWishlist(product);
    toast.success(`${product.name} moved to cart!`);
  };

  const handleRemove = (product) => {
    toggleWishlist(product);
    toast("Removed from wishlist");
  };

  const handleMoveAll = () => {
    wishlist.forEach((p) => {
      addToCart(p, p.sizes?.[0] || 7, 1);
      toggleWishlist(p);
    });
    toast.success("All items moved to cart!");
  };

  return (
    <>
      <Helmet>
        <title>My Wishlist | SoleStep Pakistan</title>
        <meta name="description" content="Your saved shoes on SoleStep. Add to cart and order with cash on delivery." />
      </Helmet>

      <div className="w-full max-w-screen-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 flex items-center gap-3">
              <HeartIcon className="w-7 h-7 text-red-500" filled />
              My Wishlist
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {wishlist.length === 0 ? "No saved items" : `${wishlist.length} saved item${wishlist.length > 1 ? "s" : ""}`}
            </p>
          </div>
          {wishlist.length > 0 && (
            <button
              onClick={handleMoveAll}
              className="hidden sm:flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors"
            >
              <CartIcon className="w-4 h-4" />
              Move All to Cart
            </button>
          )}
        </div>

        {wishlist.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-28"
          >
            <ShoesIcon className="w-16 h-16 mx-auto mb-4 text-gray-200" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Your wishlist is empty</h3>
            <p className="text-gray-500 mb-8">Save your favourite shoes to buy them later</p>
            <Link
              to="/shop"
              className="bg-black text-white px-8 py-3.5 rounded-full font-semibold hover:bg-gray-800 transition-colors inline-block"
            >
              Browse Shoes
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Mobile move-all */}
            <button
              onClick={handleMoveAll}
              className="sm:hidden w-full mb-6 flex items-center justify-center gap-2 bg-black text-white px-5 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors"
            >
              <CartIcon className="w-4 h-4" />
              Move All to Cart
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              <AnimatePresence mode="popLayout">
                {wishlist.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.25 }}
                    className="bg-white border border-gray-200 overflow-hidden group hover:shadow-md transition-shadow"
                  >
                    {/* Image */}
                    <Link to={`/product/${product.slug}`} className="block relative overflow-hidden bg-gray-50 aspect-square">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {product.discount > 0 && (
                        <span className="absolute top-3 left-3 bg-black text-white text-xs font-bold px-2 py-0.5">
                          -{product.discount}%
                        </span>
                      )}
                      {/* Remove button */}
                      <button
                        onClick={(e) => { e.preventDefault(); handleRemove(product); }}
                        className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-red-500 hover:bg-red-50 transition-colors shadow-sm"
                        aria-label="Remove from wishlist"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </Link>

                    {/* Info */}
                    <div className="p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{product.category}</p>
                      <Link to={`/product/${product.slug}`}>
                        <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-2 hover:text-black">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="font-bold text-gray-900">{formatPrice(product.price)}</span>
                        {product.originalPrice > product.price && (
                          <span className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                        )}
                      </div>

                      {product.stock === 0 ? (
                        <p className="text-center text-sm text-red-500 font-semibold py-2">Out of Stock</p>
                      ) : (
                        <button
                          onClick={() => handleMoveToCart(product)}
                          className="w-full bg-black text-white py-2.5 text-sm font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                        >
                          <CartIcon className="w-4 h-4" />
                          Move to Cart
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </>
  );
}
