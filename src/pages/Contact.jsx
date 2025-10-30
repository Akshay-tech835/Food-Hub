import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <h2>Get in Touch</h2>
      <p>Have a question or need help? Reach out—we're here for you!</p>

      <div className="contact-content">
        {/* Contact Info Section */}
        <div className="contact-info card">
          <div className="info-item">
            <i className="fas fa-envelope"></i>
            <span className="label">Email:</span>
            <a href="mailto:support@foodieshub.com">support@foodieshub.com</a>
          </div>
          <div className="info-item">
            <i className="fas fa-phone"></i>
            <span className="label">Phone:</span>
             <span>+91-9876543210</span> 
          </div>
          <div className="info-item">
            <i className="fas fa-clock"></i>
            <span className="label">Hours:</span>
            <span>9 AM–9 PM, Daily</span>
          </div>

          <div className="social-links">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram"></i> Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-facebook"></i> Facebook
            </a>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="contact-form card">
          <form>
            <label>
              Name<span className="required">*</span>
            </label>
            <input type="text" placeholder="Your Name" required />

            <label>
              Email<span className="required">*</span>
            </label>
            <input type="email" placeholder="Your Email" required />

            <label>
              Message<span className="required">*</span>
            </label>
            <textarea placeholder="Your Message" required></textarea>

            <button type="submit">Send Message</button>
            <p className="note">We’ll get back to you within 1–2 days.</p>
          </form>
        </div>
      </div>

      {/* Google Map Section */}
      <div className="map-container">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3896.846509918412!2d74.74214231482055!3d13.340880690611705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbca4a4f6f0d1d5%3A0xe7a6a5e5a2e6f06!2sUdupi%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1616750487637!5m2!1sen!2sin"
          width="100%"
          height="350"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;
