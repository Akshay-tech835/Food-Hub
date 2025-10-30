import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";

const SignUp = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleCheckbox = () => {
    setAgreed(!agreed);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!agreed) {
      alert("You must agree to the terms to sign up.");
      return;
    }

    if (!name || !email) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Signup successful!");
        localStorage.setItem("token", data.token);
        navigate("/"); // redirect to home
      } else {
        alert(data.message || "Signup failed.");
      }
    } catch (err) {
      console.error("Signup error:", err);
      alert("Error signing up. Please try again.");
    }
  };

  const handleGoogleSignIn = () => {
    console.log("Google Sign In clicked");
    // TODO: integrate Firebase / OAuth here
  };

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        {/* Name */}
        <div className="input-group">
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder=" "
          />
          <label htmlFor="name">Full Name</label>
        </div>

        {/* Email */}
        <div className="input-group">
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder=" "
          />
          <label htmlFor="email">Email</label>
        </div>

        {/* Sign Up Button */}
        <button type="submit" className="btn-primary">
          Sign Up
        </button>

        {/* Terms Checkbox */}
        <div className="terms-checkbox">
          <input
            type="checkbox"
            id="agree"
            checked={agreed}
            onChange={handleCheckbox}
          />
          <label htmlFor="agree">
            I agree to <span className="link">Food Hub Terms of Service</span>,{" "}
            <span className="link">Privacy Policy</span> and{" "}
            <span className="link">Content Policies</span>
          </label>
        </div>

        {/* Divider with OR */}
        <div className="divider-sp">
          <span>or</span>
        </div>

        {/* Google Sign In */}
        <button
          type="button"
          className="btn-google"
          onClick={handleGoogleSignIn}
        >
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="Google"
            className="google-icon"
          />
          Sign in with Google
        </button>

        {/* Separator line */}
        <div className="separator">
          <hr />
        </div>
      </form>

      <p className="food-sp">
        Already have an account?{" "}
        <Link to="/signin" className="switch-link">
          Sign In
        </Link>
      </p>
    </div>
  );
};

export default SignUp;
