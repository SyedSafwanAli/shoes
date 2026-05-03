import { createContext, useContext } from "react";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const cart = useCart();
  const wishlist = useWishlist();

  return (
    <CartContext.Provider value={{ ...cart, ...wishlist }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCartContext = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCartContext must be used inside CartProvider");
  return ctx;
};
