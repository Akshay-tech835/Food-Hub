// src/pages/Faq.jsx
import React, { useState } from "react";
import "./Faq.css";

const Faq = () => {
  const faqs = [
    {
      question: "How do I place an order?",
      answer:
        "Simply browse our menu, add items to your cart, and proceed to checkout. You can pay online or choose cash on delivery.",
    },
    {
      question: "Do you charge for delivery?",
      answer:
        "Delivery charges may apply based on your location and order value. Free delivery is available on special offers.",
    },
    {
      question: "Can I cancel my order?",
      answer:
        "Yes, you can cancel your order within 5 minutes of placing it. After that, cancellations may not be possible if food prep has started.",
    },
    {
      question: "What if I receive the wrong order?",
      answer:
        "We’re sorry for the inconvenience. Please contact our support team immediately, and we’ll arrange a replacement or refund.",
    },
    {
      question: "Is my data safe with Foodies Hub?",
      answer:
        "Yes. We follow strict data privacy policies. Your personal information is never shared with third parties.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);
  const [search, setSearch] = useState("");

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Filter FAQs based on search text
  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="faq-container">
      <h1>Frequently Asked Questions</h1>
      <p className="faq-subtitle">
        Got questions? We’ve got answers. If you don’t find what you’re looking
        for, reach out to our support team.
      </p>

      {/* 🔍 Search Bar */}
      <div className="faq-search">
        <input
          type="text"
          placeholder="Search your question..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="faq-list">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${
                openIndex === index ? "open" : ""
              }`}
            >
              <button
                className="faq-question"
                onClick={() => toggleFaq(index)}
              >
                {faq.question}
                <span>{openIndex === index ? "−" : "+"}</span>
              </button>
              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))
        ) : (
          <p className="no-results">No questions found.</p>
        )}
      </div>
    </div>
  );
};

export default Faq;
