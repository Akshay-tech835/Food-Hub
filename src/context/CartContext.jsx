import React, { createContext, useContext, useState } from "react";

// Create the CartContext
const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Add an item to cart: increment quantity if it already exists
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((f) => f.name === item.name);
      if (existing) {
        return prev.map((f) =>
          f.name === item.name
            ? { ...f, quantity: (f.quantity || 1) + 1 }
            : f
        );
      } else {
        return [...prev, { ...item, quantity: 1 }];
      }
    });
  };

  // Remove an item completely from the cart
  const removeFromCart = (name) => {
    setCart((prev) => prev.filter((f) => f.name !== name));
  };

  // Increment quantity of an item
  const incrementQuantity = (name) => {
    setCart((prev) =>
      prev.map((f) =>
        f.name === name ? { ...f, quantity: (f.quantity || 1) + 1 } : f
      )
    );
  };

  // Decrement quantity; remove item if quantity becomes 0
  const decrementQuantity = (name) => {
    setCart((prev) =>
      prev
        .map((f) =>
          f.name === name
            ? { ...f, quantity: (f.quantity || 1) - 1 }
            : f
        )
        .filter((f) => f.quantity > 0)
    );
  };

  // Total number of items in cart
  const totalCount = cart.reduce((sum, f) => sum + (f.quantity || 0), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        incrementQuantity,
        decrementQuantity,
        totalCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook to access cart context
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
