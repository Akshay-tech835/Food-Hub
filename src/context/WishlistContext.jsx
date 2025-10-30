import { createContext, useContext, useState } from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  const addToWishlist = (item) => {
    setWishlist((prev) =>
      prev.find((i) => i.name === item.name) ? prev : [...prev, item]
    );
  };

  const removeFromWishlist = (itemName) => {
    setWishlist((prev) => prev.filter((item) => item.name !== itemName));
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
