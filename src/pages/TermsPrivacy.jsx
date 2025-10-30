// src/pages/TermsPrivacy.jsx
import React from "react";
import "./TermsPrivacy.css";

const TermsPrivacy = () => {
  return (
    <div className="terms-container">
      <h1>Terms & Privacy Policy</h1>
      <p className="terms-para">Last updated: September 12, 2025</p>

      <section>
        <h2>1. Acceptance of Terms</h2>
        <p className="terms-para">
          Welcome to Foodies Hub. By accessing or using our website, app and related services (collectively, the “Service”), you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use the Service.
        </p>
      </section>

      <section>
        <h2>2. Definitions</h2>
        <p className="terms-para">
          • “You”, “User”, “Customer” means any individual who accesses or uses our Service.<br />
          • “Content” means user-provided or third-party text, images, reviews, or other materials.<br />
          • “Service Providers” are third parties who assist us in operating the Service (e.g. payment processors, delivery partners etc.).<br />
          • “Personal Data” means any information that can directly or indirectly identify an individual.
        </p>
      </section>

      <section>
        <h2>3. User Accounts & Eligibility</h2>
        <p className="terms-para">
          You must be at least 18 years old (or have legal guardian consent where required) to use the Service. When you register, you agree to provide true, accurate, current, and complete information. You are responsible for safeguarding your account credentials and all activity that occurs under your account.
        </p>
      </section>

      <section>
        <h2>4. Use of the Service</h2>
        <p className="terms-para">
          You agree to use the Service only for lawful purposes, and in a manner consistent with all applicable laws, ethical standards, and these Terms. You must not misuse the Service (e.g. by uploading objectionable content, violating intellectual property rights, or interfering with others’ use of the Service).
        </p>
      </section>

      <section>
        <h2>5. Data Collection & Use</h2>
        <p className="terms-para">
          We collect information you provide directly (e.g. account registration, reviews, orders) and automatically (e.g. usage logs, IP address, device data, cookies). We use this information to provide and improve our services, personalise your experience, process orders, send updates, ensure security, and comply with legal requirements.
        </p>
      </section>

      <section>
        <h2>6. Information Sharing & Disclosure</h2>
        <p className="terms-para">
          We may share your personal data with service providers, partners (e.g. restaurants/delivery partners) needed to fulfil your orders, or to improve the Service. We may also disclose information when required by law or to protect the rights, safety, or property of ourselves or others.
        </p>
      </section>

      <section>
        <h2>7. Cookies & Tracking</h2>
        <p className="terms-para">
          We use cookies and similar tracking technologies to remember your preferences, measure usage, for analytics, and display relevant content. You can control or disable cookies through your browser, though this may affect some functionality of the Service.
        </p>
      </section>

      <section>
        <h2>8. User Rights</h2>
        <p className="terms-para">
          You have rights regarding your personal data: to access it, correct it, or request deletion. You can also opt out of non-essential communication. If you have questions, contact us at <a href="mailto:privacy@foodieshub.com">privacy@foodieshub.com</a>.
        </p>
      </section>

      <section>
        <h2>9. Security</h2>
        <p className="terms-para">
          We take reasonable technical and organisational measures to protect your data from unauthorised access, disclosure, or misuse. However, no method of transmission or storage is completely secure, so we cannot guarantee absolute security.
        </p>
      </section>

      <section>
        <h2>10. Changes to Terms & Policy</h2>
        <p className="terms-para-double">
          We may update these Terms & Privacy Policy from time to time. When we do, we will post the revised version with an updated “last updated” date. Continued use of the Service after those changes indicates acceptance of the new terms.
        </p>
      </section>

      <section>
        <h2>11. Governing Law & Jurisdiction</h2>
        <p className="terms-para-double">
          These Terms are governed by the laws of India/Karanataka. All disputes arising under or related to these Terms shall be subject to the exclusive jurisdiction of the courts located in Kengeri.
        </p>
      </section>

      <section>
        <h2>12. Contact Us</h2>
        <p className="terms-para-double">
          For any questions regarding these Terms or our Privacy practices, please contact us at{" "}
          <a href="mailto:support@foodieshub.com">support@foodieshub.com</a>.
        </p>
      </section>
    </div>
  );
};

export default TermsPrivacy;
