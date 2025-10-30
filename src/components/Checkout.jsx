import { useNavigate } from "react-router-dom";
import "./Checkout.css";
import { useCart } from "../context/CartContext";

function Checkout() {
  const navigate = useNavigate();
  const { cart, removeFromCart } = useCart(); // ✅ added removeFromCart

  // If cart is empty, show message

  // Compute grand total
  const grandTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Navigate to /payment page
  const handleProceed = () => {
    navigate("/payment", { state: { cart } }); // Pass cart data if needed in payment page
  };

  return (
    <div className="checkout-container">
      <h2 className="checkout-heading">Order Summary</h2>

      {(!cart || cart.length === 0) ? (
        <p className="empty-msg">No food selected!</p>
      ) : (
        <>
          {cart.map(item => (
            <div className="checkout-card" key={item.name}>
              <img className="zoom-img" src={item.img} alt={item.name} />
              <div className="checkout-details">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <p className="checkout-price">
                  ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                </p>
                {/* ✅ Remove button */}
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.name)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div
  className={`checkout-total ${cart.length === 1 ? "single-item" : ""}`}
>
            <h3>Grand Total: ₹{grandTotal}</h3>
            <button className="checkout-btn" onClick={handleProceed}>
              Proceed to Pay
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Checkout;
