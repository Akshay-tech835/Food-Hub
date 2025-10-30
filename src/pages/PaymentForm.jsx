import { useLocation } from "react-router-dom";
import { useState } from "react";
import "./PaymentForm.css";

function PaymentForm() {
  const location = useLocation();
  const { cart } = location.state || {}; // get cart from checkout
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  if (!cart || cart.length === 0) {
    return <h2 style={{ textAlign: "center" }}>No food selected!</h2>;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Order placed!\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: +91${formData.phone}\nAddress: ${formData.address}`
    );
  };

  // base calculations
  const itemTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const platformFee = 10;
  const deliveryFee = 40;
  const gst = itemTotal * 0.05; // 5% GST

  const grandTotal = (itemTotal + platformFee + deliveryFee + gst).toFixed(2);

  return (
    <div className="payment-page">
      {/* ===== Left Side ===== */}
      <div className="payment-left">
        <h2 className="payment-header">Delivery Details</h2>
        <form className="payment-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              Name<span className="req-asterisk">*</span>
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>
              Email<span className="req-asterisk">*</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>
              Phone<span className="req-asterisk">*</span>
            </label>
            <div className="phone-input-wrapper">
              <span className="country-code">+91</span>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your mobile number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: e.target.value.replace(/^(\+91)?/, ""),
                  })
                }
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>
              Address<span className="req-asterisk">*</span>
            </label>
            <textarea
              name="address"
              rows="4"
              placeholder="Enter your delivery address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="payment-btn">
            Pay Now
          </button>
        </form>
      </div>

      {/* ===== Right Side (Order Summary) ===== */}
      <div className="payment-right">
        <h3 className="payment-name">Order Summary</h3>

        {/* Cart Items */}
        {cart.map((item) => (
          <div className="food-summary" key={item.name}>
            <p>
              <span className="food-name">{item.name}</span> × {item.quantity}
            </p>
            <p>₹{item.price * item.quantity}</p>
          </div>
        ))}

        {/* Charges Section 
        <hr /> */}
        <div className="food-summary"><p>Item Total</p><p>₹{itemTotal}</p></div>
        <div className="food-summary"><p>Platform Fee</p><p>₹{platformFee}</p></div>
        <div className="food-summary"><p>GST (5%)</p><p>₹{gst.toFixed(2)}</p></div>
        <div className="food-summary"><p>Delivery Fee</p><p>₹{deliveryFee}</p></div>

        {/* Grand Total 
        <hr /> */}
        <div className="food-summary total">
          <p><strong>Grand Total</strong></p>
          <p><strong>₹{grandTotal}</strong></p>
        </div>

        {/* Payment Methods */}
        <div className="payment-methods">
          <h4>Payment Method</h4>
          <button className="method-btn">Credit/Debit Card</button>
          <button className="method-btn">UPI</button>
          <button className="method-btn">Cash on Delivery</button>
        </div>
      </div>
    </div>
  );
}

export default PaymentForm;
