// src/pages/Logout.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Just redirect to signin page without clearing tokens for now
    navigate("/signin");
  }, [navigate]);

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>Logging out...</h2>
      <p>Redirecting to Sign In page...</p>
    </div>
  );
};

export default Logout;
