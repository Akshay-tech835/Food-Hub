import React from "react";
import './Newsletter.css';
function Newsletter() {
  return (
    <section className="newsletter" id="newsletter">
      <h2>Subscribe to Our Newsletter</h2>
      <p>Stay updated with the latest recipes and offers.</p>
      <form>
        <input type="email" placeholder="Enter your email" required />
        <button type="submit">Subscribe</button>
      </form>
    </section>
  );
}

export default Newsletter;
