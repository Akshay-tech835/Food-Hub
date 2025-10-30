import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./FoodDetails.css";

// Rating component
const Rating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="food-rating">
      {Array(fullStars)
        .fill()
        .map((_, i) => (
          <span key={`full-${i}`}>&#9733;</span> // ★
        ))}
      {halfStar && <span className="half-star">&#189;</span>} {/* ½ for half star */}
      {Array(emptyStars)
        .fill()
        .map((_, i) => (
          <span key={`empty-${i}`}>&#9734;</span> // ☆
        ))}
      <span className="rating-number">({rating})</span>
    </div>
  );
};

function FoodDetails() {

  
  const location = useLocation();
  const navigate = useNavigate();
  const { food } = location.state || {};
  const { cart, addToCart, incrementQuantity, decrementQuantity } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();

  if (!food) {
    return <p>No food selected.</p>;
  }

  const cartItem = cart.find((f) => f.name === food.name);
  const qty = cartItem ? cartItem.quantity : 0;

  // Check if food is in wishlist
  const inWishlist = wishlist.some((item) => item.name === food.name);

  const handleAddToCart = () => {
    addToCart(food);
  };

  return (
    <div className="food-details">
      <div className="food-img-container">
        <img src={food.img} alt={food.name} className="food-details-img" />

        {/* Wishlist Heart */}
        <span
          className={`wishlist-icon ${inWishlist ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            inWishlist ? removeFromWishlist(food.name) : addToWishlist(food);
          }}
        >
          {inWishlist ? "❤️" : "🤍"}
        </span>
      </div>

      <h2 className="head-sp">{food.name}</h2>
      <p className="food-desc">{food.desc}</p>

      {/* Rating under description */}
      <Rating rating={food.rating || 4.5} />

      <p className="food-price">₹{food.price}</p>

      {qty === 0 ? (
        <button className="add-cart-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      ) : (
        <div className="quantity-control">
          <button
            className="circle-btn"
            onClick={() => decrementQuantity(food.name)}
          >
            −
          </button>
          <span className="quantity">{qty}</span>
          <button
            className="circle-btn"
            onClick={() => incrementQuantity(food.name)}
          >
            +
          </button>
        </div>
      )}

      <br />
      <button className="checkout-btn" onClick={() => navigate("/checkout")}>
        Go to Checkout
      </button>
    </div>
  );
}

export default FoodDetails;
