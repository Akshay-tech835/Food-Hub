// src/pages/Home.jsx
import React from "react";

const Home = () => {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/signin";
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome to the Home Page</h1>
      <p>You are successfully logged in.</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Home;
