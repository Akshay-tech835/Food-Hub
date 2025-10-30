import React, { useEffect, useRef, useState } from "react";
import images from "../assets/images";
import "./Footer.css";

const Footer = () => {
  const sectionsRef = useRef([]);
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      sectionsRef.current.forEach((section, index) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top < window.innerHeight - 100) {
            setTimeout(() => {
              section.classList.add("visible");
            }, index * 150);
          }
        }
      });
      setShowTopButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const setRef = (el, index) => {
    sectionsRef.current[index] = el;
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo & About */}
        <div className="footer-section fade-in" ref={(el) => setRef(el, 0)}>
          <img src={images.logo} alt="Foodies Hub" className="footer-logo" />
          <p className="footer-about-text" >
            Delivering happiness through food, anytime anywhere.
            Your favorite meals, fresh and fast at your doorstep.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section fade-in" ref={(el) => setRef(el, 1)}>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/faq">FAQ</a></li>
          </ul>
        </div>

        {/* More Links */}
        <div className="footer-section fade-in" ref={(el) => setRef(el, 2)}>
          <h4>More</h4>
          <ul>
            <li><a href="/categories">Categories</a></li>
            <li><a href="/offers">Offers</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/terms">Terms & Privacy</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-section fade-in newsletter" ref={(el) => setRef(el, 3)}>
          <h4>Newsletter</h4>
          <p>Subscribe to get latest recipes and offers!</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        {/* Contact Us */}
        <div className="footer-section fade-in contact" ref={(el) => setRef(el, 4)}>
          <h4>Contact Us</h4><span className="contact-info">
          <p>Email: <a href="mailto:support@foodieshub.com">support@foodieshub.com</a></p>
  <p>Phone: <span className="contact-ho">+91 98765 43210</span></p>
  <p>Udupi, Karnataka, India</p></span>
          <div className="footer-social">
            <a href="https://www.facebook.com" target="_blank" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
            <a href="https://www.instagram.com" target="_blank" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="https://twitter.com" target="_blank" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            <a href="https://www.linkedin.com" target="_blank" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
            <a href="https://www.youtube.com" target="_blank" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
          </div>

     
        </div>

        {/* UPI Section */}
        <div className="footer-section fade-in upi" ref={(el) => setRef(el, 5)}>
          <h4>UPI Payment</h4>
          <p>Scan to pay using UPI:</p>
          <div className="upi-qr">
            <img 
              src={images.upi.paytm} 
              alt="Paytm Logo" 
              width="50" 
              height="50"
            /> 
            <img
              src={images.upi.phonepay}
              alt="PhonePe Logo"
              className="upi-logo" width="50" height="50"
            />  
            <img
              src={images.upi.gpay}
              alt="gpay Logo"
              className="upi-logo" width="50" height="50"
            />
          </div>
          <p className="hover-orange">axios@upi</p>
        </div>

        {/* Download App */}
        <div className="footer-section fade-in download-app" ref={(el) => setRef(el, 6)}>
          <h4>Download App</h4>
          <div className="app-links">
            <a href="https://play.google.com/store" title="Download on Google Play">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" />
            </a>
            <a href="https://www.apple.com/app-store" title="Download on App Store">
              <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom fade-in" ref={(el) => setRef(el, 7)}>
        <p>© 2025 Foodies Hub. All Rights Reserved.</p>
      </div>

      {/* Back to Top Button */}
      {showTopButton && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          title="Back to Top"
          aria-label="Back to Top"
        >
          ↑
        </button>
      )}

      {/* Sticky Chat Support Button */}
      <div className="sticky-chat-support">
        <button onClick={() => alert("Connecting you to support...")}>
          💬 Chat with Support
        </button>
      </div>
    </footer>
  );
};

export default Footer;
