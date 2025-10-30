import React from "react";
import './Navbar.css';

function Navbar() {
  return (
    <nav>
      <h1>FoodiesHub</h1>
      <ul>
        <li><a href="#hero">Home</a></li>
        <li><a href="#categories">Categories</a></li>
        <li><a href="#recipes">Recipes</a></li>
        <li><a href="#testimonials">Testimonials</a></li>
        <li><a href="#newsletter">Newsletter</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
