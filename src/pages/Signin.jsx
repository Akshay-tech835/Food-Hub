import React, { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";


//import "./Auth.css";
import "./Signin.css";

const SignIn = () => {
  const otpLength = 6;
  const otpRefs = useRef([]);
  const [otpSent, setOtpSent] = useState(false);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(Array(otpLength).fill(""));
  const navigate = useNavigate();

  // Normalize mobile number to include +91 if missing
  const normalizeMobile = (mobile) => {
    mobile = mobile.trim();
    return mobile.startsWith("+") ? mobile : `+91${mobile}`;
  };

  useEffect(() => {
    console.log("📱 Mobile:", mobile);
    console.log("🔢 OTP entered:", otp.join(""));
    console.log("📤 OTP Sent:", otpSent);
  }, [mobile, otp, otpSent]);

  const handleOtpChange = (e, index) => {
    const val = e.target.value;
    if (/^\d?$/.test(val)) {
      const newOtp = [...otp];
      newOtp[index] = val;
      setOtp(newOtp);
      if (val && index < otpLength - 1) {
        otpRefs.current[index + 1].focus();
      }
    }
  };

  const handleGetOtp = async () => {
    if (!mobile) {
      alert("Please enter your mobile number.");
      return;
    }

    const normalizedMobile = normalizeMobile(mobile);
    console.log("📨 Requesting OTP for:", normalizedMobile);

    try {
      const response = await fetch("http://localhost:5000/api/users/request-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "Test User",
          mobile: normalizedMobile,
        }),
      });

      const data = await response.json();
      console.log("✅ OTP request response:", data);

      if (response.ok) {
        setOtpSent(true);
        alert(data.message);
      } else {
        alert(data.message || "Failed to send OTP.");
      }
    } catch (error) {
      console.error("❌ Error sending OTP:", error);
      alert("Error sending OTP. Check your network or server.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const enteredOtp = otp.join("");
    if (enteredOtp.length !== otpLength || otp.some((digit) => digit === "")) {
      alert(`Please enter the complete ${otpLength}-digit OTP.`);
      return;
    }

    const normalizedMobile = normalizeMobile(mobile);
    console.log("🔐 Verifying OTP:", enteredOtp, "for:", normalizedMobile);

    try {
      const response = await fetch("http://localhost:5000/api/users/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: normalizedMobile, otp: enteredOtp }),
      });

      const data = await response.json();
      console.log("✅ OTP verification response:", data);

      if (response.ok) {
        alert("OTP Verified! You are signed in.");
        console.log("👤 User:", data.user);
        console.log("🔑 JWT Token:", data.token);

        // Optional: save token locally for auth state management
        localStorage.setItem("token", data.token);

        // Redirect to home page
        navigate("/");
      } else {
        alert(data.message || "Invalid OTP");
      }
    } catch (error) {
      console.error("❌ OTP verification failed:", error);
      alert("Error verifying OTP. Try again.");
    }
  };
  const handleGoogleSignIn = () => {
    console.log("Google Sign In clicked");
    // TODO: integrate Firebase / OAuth here
  };

  return (
    <div className="auth-container">
      <h2>Sign In</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          Mobile No<span className="required">*</span>
        </label>
        <div className="mobile-otp">
          <div className="mobile-input">
            <span className="country-code">+91</span>
            <input
              type="tel"
              placeholder="Phone"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>
          <button type="button" onClick={handleGetOtp}>
            Get OTP
          </button>
        </div>

        {otpSent && (
          <>
            <label>
              OTP <span className="required">*</span>
            </label>
            <div className="otp-inputs">
              {Array(otpLength)
                .fill("")
                .map((_, i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength="1"
                    value={otp[i]}
                    ref={(el) => (otpRefs.current[i] = el)}
                    onChange={(e) => handleOtpChange(e, i)}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="one-time-code"
                  />
                ))}
            </div>
          </>
        )}

        <button type="submit" disabled={!otpSent}>
          Sign In
        </button>
        {/* Divider with OR */}
        <div className="divider-sp">
          <span>or</span>
        </div>
        {/* Google Sign In */}
        {/* Continue with Email/OTP */}
    <button type="submit" className="btn-primary">
      Continue with Email
    </button>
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
        New to Food hub?{" "}
        <Link to="/signup" className="switch-link">
          Sign Up
        </Link>
      </p>
    </div>
  );
};

export default SignIn;
