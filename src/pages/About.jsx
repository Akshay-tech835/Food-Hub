// src/components/About.jsx

import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import "./About.css";
import images from "../assets/images";

function About() {
  return (
    <div className="about-page">
      {/* Hero Section with CDN Image */}
      <section className="hero">
        <img
          src={images.about}
          alt="Delicious spread of food"
        />
        <h1 className="hero-title">Craving something delicious?</h1>
        <p className="hero-subtitle">
          Experience local flavor at your doorstep—fast, fresh, and delightful.
        </p>
        <Link to="/categories" className="cta-btn">
          Explore Our Menu
        </Link>
      </section>

      {/* Rest of the page */}
      <section className="story">
        <p>
          At Foodies Hub, every dish tells a story. We're passionate about
          delivering the best local tastes—crafted with love, from kitchens near
          you.
        </p>
        <p>
          Inspired by home recipes and fresh ingredients, our mission is simple:
          bring joy, one bite at a time.
        </p>
      </section>

      <section className="features">
        <div>
          <h3>Fast Delivery</h3>
          <p>Your favorites delivered hot in under 30 minutes.</p>
        </div>
        <div>
          <h3>Local Ingredients</h3>
          <p>
            We partner with local chefs and suppliers for freshness you can
            taste.
          </p>
        </div>
        <div>
          <h3>Always Open</h3>
          <p>We’re here 7 days a week to satisfy your cravings.</p>
        </div>
      </section>

      <section className="social-proof">
        <p>
          Featured in <strong>City Food Weekly</strong> &{" "}
          <strong>Top Eats Blog</strong>
        </p>
      </section>
      <section className="why-choose">
        <h2 className="why-sp">Why Choose Foodies Hub?</h2>
        <div className="why-grid">
          <div>
            <h4>🔥 Hot & Fresh</h4>
            <p>Every meal is packed with care and delivered piping hot.</p>
          </div>
          <div>
            <h4>💳 Easy Payments</h4>
            <p>Secure and multiple payment options at checkout.</p>
          </div>
          <div>
            <h4>⭐ Trusted by Thousands</h4>
            <p>Loved by over 10,000+ happy customers in your city.</p>
          </div>
        </div>
      </section>
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div>
            <h3>📱 Browse</h3>
            <p>Explore our wide range of cuisines and dishes.</p>
          </div>
          <div>
            <h3>🛒 Order</h3>
            <p>Add your favorites to cart and checkout securely.</p>
          </div>
          <div>
            <h3>🚴‍♂️ Enjoy</h3>
            <p>Our delivery partner brings it hot & fresh to you.</p>
          </div>
        </div>
      </section>

      <section className="partners">
        <h2>Trusted by Top Restaurants</h2>
        <div className="logos">
          <img
            src={images.dominos}
            alt="Dominos"
          />
          <img
            src={images.starbucks}
            alt="Starbucks"
          />
          <img
            src={images.kfc}
            alt="KFC"
          />
        </div>
      </section>

      <section className="coverage">
        <h2>Serving Happiness Across Cities</h2>
        <p>Mumbai • Bangalore • Delhi • Chennai • Hyderabad • Pune</p>
      </section>

      <section className="community">
        <h2>Join Our Foodie Community</h2>
        <p>Follow us for offers, recipes, and foodie fun!</p>
        <div className="social-links">
          <a href="https://www.facebook.com">
            <FaFacebookF />
          </a>
          <a href="https://www.instagram.com">
            <FaInstagram />
          </a>
          <a href="https://twitter.com">
            <FaTwitter />
          </a>
        </div>
      </section>

      <section className="download-ap">
        <h2>Order Anytime, Anywhere</h2>
        <p>Download our app for a faster and smoother experience.</p>
        <div className="app-buttons">
          <a
            href="https://play.google.com/store"
            title="Download on Google Play"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
            />
          </a>
          <a
            href="https://www.apple.com/app-store"
            title="Download on App Store"
          >
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
            />
          </a>
        </div>
      </section>
    </div>
  );
}

export default About;
