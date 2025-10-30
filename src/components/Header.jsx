import images from "../assets/images";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faUser,
  faHeart,
  faShoppingCart,
  faMicrophone,
} from "@fortawesome/free-solid-svg-icons";
import "./Header.css";
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function Header() {
  const [showAccount, setShowAccount] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [mobileSearchActive, setMobileSearchActive] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { wishlist } = useWishlist();
  const { cart } = useCart();

  const [showLocation, setShowLocation] = useState(false);
  const [city, setCity] = useState("Udupi, Karnataka");

  const [isScrolled, setIsScrolled] = useState(false);
  const accountRef = useRef(null);
  const menuRef = useRef(null);
  const locationRef = useRef(null);
  const headerRef = useRef(null);

  // Search related
  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchInputRef = useRef(null);

  // A sample static list of autocomplete suggestions (you can fetch from server)
  const allSuggestions = [
    "Pizza",
    "Burger",
    "Sushi",
    "Pasta",
    "Biryani",
    "Ice Cream",
    "Salad",
    "Tacos",
    "Sandwich",
    "Dosa",
    "Paneer",
    "Chaat",
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setShowAccount(false);
      }
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setShowLocation(false);
      }
      // Also close suggestions if clicking outside search input or suggestions box
      if (
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle scroll for sticky header
  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update suggestions as user types
  useEffect(() => {
    if (searchText.trim() === "") {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    const filtered = allSuggestions.filter((item) =>
      item.toLowerCase().startsWith(searchText.toLowerCase())
    );
    setSuggestions(filtered);
    setShowSuggestions(filtered.length > 0);
  }, [searchText]);

  // Voice search handler
  const handleVoiceSearch = () => {
    if (
      !("webkitSpeechRecognition" in window) &&
      !("SpeechRecognition" in window)
    ) {
      alert("Sorry, your browser doesn't support speech recognition.");
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearchText(transcript);
      setShowSuggestions(false);
      // Optionally, focus input or trigger search here
      searchInputRef.current.focus();
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      alert("Voice search failed. Please try again.");
    };
  };

  // Handle clicking on a suggestion
  const handleSuggestionClick = (suggestion) => {
    setSearchText(suggestion);
    setShowSuggestions(false);
    // You can trigger search logic here if needed
  };

  return (
    <header
      ref={headerRef}
      className={`header ${mobileSearchActive ? "mobile-search-active" : ""} ${
        isScrolled ? "scrolled" : ""
      }`}
    >
      {/* Logo */}
      <div className="header-left">
        <Link to="/">
          <img src={images.logo} alt="Foodies Hub Logo" />
        </Link>
      </div>

      {/* Zomato-style Search bar */}
      <div className="header-center" ref={searchInputRef}>
        {/* Location Selector */}
        <div className="location-wrapper" ref={locationRef}>
          <div
            className={`location-box ${showLocation ? "active" : ""}`}
            onClick={() => setShowLocation(!showLocation)}
          >
            <span className="location-icon">📍</span>
            <span className="location-text">{city}</span>
            <span className="dropdown-arrow">▼</span>
          </div>

          {showLocation && (
            <div className="location-dropdown">
              {[
                "Udupi, Karnataka",
                "Mangalore, Karnataka",
                "Bangalore, Karnataka",
                "Chennai, Tamil Nadu",
                "Mumbai, Maharashtra",
              ].map((c) => (
                <div
                  key={c}
                  className="location-option"
                  onClick={() => {
                    setCity(c);
                    setShowLocation(false);
                  }}
                >
                  {c}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="divider"></div>

        <div className="search-box">
          <FontAwesomeIcon icon={faSearch} className="search-icon" />
          <input
            type="text"
            placeholder="Search for restaurant, cuisine or a dish"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onFocus={() => {
              if (suggestions.length > 0) setShowSuggestions(true);
              setMobileSearchActive(true);
            }}
            onBlur={() => {
              // Delay hiding suggestions to allow click on suggestions
              setTimeout(() => setShowSuggestions(false), 150);
              setMobileSearchActive(false);
            }}
          />

          {/* Divider and Clear Button 
{searchText && (
  <div className="clear-wrapper">
    <div className="divider"></div>
    <button
      className="clear-btn"
      onClick={() => {
        setSearchText("");
        setShowSuggestions(false);
      }}
      type="button"
      aria-label="Clear Search"
    >
      ×
    </button>
  </div>
)} */}

          <button
            className="voice-search-btn"
            onClick={handleVoiceSearch}
            aria-label="Voice Search"
            type="button"
          >
            <FontAwesomeIcon icon={faMicrophone} />
          </button>

          {showSuggestions && (
            <div className="autocomplete-dropdown">
              {suggestions.map((suggestion) => (
                <div
                  key={suggestion}
                  className="autocomplete-item"
                  onMouseDown={() => handleSuggestionClick(suggestion)} // use onMouseDown to prevent blur before click
                >
                  {suggestion}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right section: Nav + Icons */}
      <div className="header-right">
        <nav className="nav">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            {/* Menu dropdown */}
            <li
              className={`menu-icon ${showMenu ? "active" : ""}`}
              onClick={() => setShowMenu(!showMenu)}
              ref={menuRef}
            >
              Categories
              {showMenu && (
                <div className="menu-popup">
                  <Link to="/foods/indian" onClick={() => setShowMenu(false)}>
                    Indian
                  </Link>
                  <Link to="/foods/chinese" onClick={() => setShowMenu(false)}>
                    Chinese
                  </Link>
                  <Link to="/foods/italian" onClick={() => setShowMenu(false)}>
                    Italian
                  </Link>
                  <Link to="/foods/dessert" onClick={() => setShowMenu(false)}>
                    Dessert
                  </Link>
                  <Link to="/foods/mexican" onClick={() => setShowMenu(false)}>
                    Mexican
                  </Link>
                  <Link to="/foods/beverages" onClick={() => setShowMenu(false)}>
                    Beverages
                  </Link>
                  <Link to="/foods/seafood" onClick={() => setShowMenu(false)}>
                    Seafood
                  </Link>
                </div>
              )}
            </li>

            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>

        {/* Icons */}
        <div className="header-icons">
          <div className="icon-container">
            <Link to="/wishlist" className="wishlist-link">
              <FontAwesomeIcon
                icon={faHeart}
                className="icon"
                title="Wishlist"
              />
              {wishlist.length > 0 && (
                <span className="wishlist-badge">{wishlist.length}</span>
              )}
            </Link>
          </div>

          <div className="icon-container">
            <Link to="/checkout">
              <FontAwesomeIcon
                icon={faShoppingCart}
                className="icon"
                title="Cart"
              />
              {cart.length > 0 && (
                <span className="cart-badge">
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </span>
              )}
            </Link>
          </div>

          {/* Account dropdown */}
          <div
            className={`account-icon ${showAccount ? "active" : ""}`}
            onClick={() => setShowAccount(!showAccount)}
            ref={accountRef}
          >
            <FontAwesomeIcon icon={faUser} className="icon" title="Account" />
            {showAccount && (
              <div className="account-dropdown">
                {isLoggedIn ? (
                  <>
                    <button>Profile</button>
                    <button>Orders</button>
                    <button
                      onClick={() => {
                        setIsLoggedIn(false);
                        setShowAccount(false);
                      }}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/signin" onClick={() => setShowAccount(false)}>
                      Sign In
                    </Link>
                    <Link to="/signup" onClick={() => setShowAccount(false)}>
                      Sign Up
                    </Link>
                    <Link to="/logout" onClick={() => setShowAccount(false)}>
                      Logout
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
