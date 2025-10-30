// src/pages/Blog.jsx
import React from "react";
import "./Blog.css";

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "10 Best Street Foods in India",
      excerpt:
        "From pani puri to vada pav, explore India’s favorite street food culture.",
      date: "August 28, 2025",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 2,
      title: "Healthy Meals in 15 Minutes",
      excerpt:
        "Quick and tasty recipes you can prepare in no time, perfect for busy schedules.",
      date: "September 1, 2025",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 3,
      title: "Top 5 Desserts You Must Try",
      excerpt:
        "Indulge in heavenly sweets – from gulab jamun to cheesecakes.",
      date: "September 3, 2025",
      image:
        "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=900&q=80",
    },
  ];

  return (
    <div className="blog-container">
      <h1>Foodies Hub Blog</h1>
      <p className="blog-subtitle">
        Fresh stories, recipes, and foodie tips – updated regularly!
      </p>

      <div className="blog-grid">
        {posts.map((post) => (
          <div key={post.id} className="blog-card">
            <img src={post.image} alt={post.title} className="blog-img" />
            <div className="blog-content">
              <h2>{post.title}</h2>
              <p className="blog-date">{post.date}</p>
              <p>{post.excerpt}</p>
              <a href="#" className="read-more">
                Read More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
