// src/pages/Offers.jsx
import React from "react";
import "./Offers.css";

const Offers = () => {
  const offers = [
    {
      id: 1,
      title: "Flat 50% Off on First Order",
      code: "WELCOME50",
      description: "Valid for new users only on a minimum order of ₹299.",
      image:
        "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 2,
      title: "Free Delivery Weekend",
      code: "FREEDL",
      description: "Enjoy free delivery on all orders above ₹199 this weekend.",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 3,
      title: "Buy 1 Get 1 Free Pizza",
      code: "PIZZA1PLUS1",
      description: "Applicable on selected outlets and valid for 2 days only.",
      image:
        "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=80",
    },
  ];

  return (
    <div className="offers-container">
      <h1>Exclusive Offers</h1>
      <p className="offers-subtitle">
        Grab the best deals & discounts on your favorite meals 🍔🍕🥤
      </p>

      <div className="offers-grid">
        {offers.map((offer) => (
          <div key={offer.id} className="offer-card">
            <img src={offer.image} alt={offer.title} className="offer-img" />
            <div className="offer-content">
              <h2>{offer.title}</h2>
              <p>{offer.description}</p>
              <div className="offer-footer">
                <span className="offer-code">Code: {offer.code}</span>
                <button className="apply-offer">Apply</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offers;
