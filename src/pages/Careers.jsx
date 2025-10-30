// src/pages/Careers.jsx
import React from "react";
import "./Careers.css";

const Careers = () => {
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      location: "Remote / Udupi, India",
      type: "Full-Time",
      description:
        "Build engaging user interfaces for Foodies Hub using React and modern web technologies.",
    },
    {
      id: 2,
      title: "Marketing Specialist",
      location: "Bangalore, India",
      type: "Full-Time",
      description:
        "Plan and execute campaigns to grow Foodies Hub’s reach and customer base.",
    },
    {
      id: 3,
      title: "Delivery Partner",
      location: "Multiple Cities",
      type: "Flexible",
      description:
        "Join our growing network of delivery heroes bringing food to people’s doors.",
    },
  ];

  return (
    <div className="careers-container">
      <h1>Careers at Foodies Hub</h1>
      <p className="careers-subtitle">
        Be part of our journey to deliver happiness through food!
      </p>

      <div className="jobs-list">
        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            <h2>{job.title}</h2>
            <p className="job-meta">
              📍 {job.location} | 🕒 {job.type}
            </p>
            <p>{job.description}</p>
            <a href="#" className="apply-btn">
              Apply Now →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Careers;
