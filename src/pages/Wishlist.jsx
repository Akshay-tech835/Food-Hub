import React from "react";
import { useWishlist } from "../context/WishlistContext";
import "./Wishlist.css";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();

  const handleClick = (food) => {
    navigate("/checkout", { state: { food, quantity: 1 } });
  };

  return (
    <div className="wishlist-container">
      <h2>My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p className="empty-msg">Your wishlist is empty.</p>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((food, index) => (
            <div key={index} className="wishlist-card">
              <img className="zoom-img"
                src={food.img}
                alt={food.name}
                onClick={() => handleClick(food)}
              />
              <h3>{food.name}</h3>
              <p className="wishlist-para">{food.desc}</p>

              <div className="wishlist-bottom">
                <span>₹{food.price}</span>
                <button
                  className="remove-btn"
                  onClick={() => removeFromWishlist(food.name)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
