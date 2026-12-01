import { createContext, useContext, useState } from "react";
import { PRODUCTS } from "../data/products";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderNote, setOrderNote] = useState("");
  const [cartItems, setCartItems] = useState([
    { product: PRODUCTS[0], quantity: 2, variant: PRODUCTS[0].variants[0] },
    { product: PRODUCTS[2], quantity: 1, variant: PRODUCTS[2].variants[0] },
  ]);

  const addToCart = (product, quantity = 1, variant = null) => {
    const chosenVariant = variant || product.variants?.[0] || "Regular";
    setCartItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.product._id === product._id && item.variant === chosenVariant
      );
      if (existing) {
        return prev.map((item) =>
          item.product._id === product._id && item.variant === chosenVariant
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, variant: chosenVariant }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId, variant, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product._id === productId && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId, variant) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product._id === productId && item.variant === variant)
      )
    );
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        totalItems,
        subtotal,
        orderNote,
        setOrderNote,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}