import React, { useEffect, useRef } from "react";
import './Hero.css';
import heroFood1 from '../assets/images/hero-food1.png';
import heroFood2 from '../assets/images/hero-food2.png';
import heroFood3 from '../assets/images/hero-food3.png';

function Hero() {
  const foodContainerRef = useRef(null);

  // Optional: Add subtle parallax effect on mouse move
  useEffect(() => {
    const handleMouseMove = (e) => {
      const items = foodContainerRef.current.querySelectorAll('.hero-food-item img');
      items.forEach((img, idx) => {
        const speed = (idx + 1) * 10; // different speed for depth
        const x = (window.innerWidth / 2 - e.clientX) / speed;
        const y = (window.innerHeight / 2 - e.clientY) / speed;
        img.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="hero" id="hero">
      <h2 className="hero-text">Delicious Food at Your Fingertips</h2>

      <div className="hero-food-items" ref={foodContainerRef}>
        <div className="hero-food-item" style={{ "--delay": "0.4s" }}>
          <img src={heroFood1} alt="Burger" />
        </div>
        <div className="hero-food-item" style={{ "--delay": "0.6s" }}>
          <img src={heroFood2} alt="Pizza" />
        </div>
        <div className="hero-food-item" style={{ "--delay": "0.8s" }}>
          <img src={heroFood3} alt="Sushi" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
