import { useState, useEffect } from "react";
import images from "../assets/images";
import "./Slider.css";

function Slider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slides = images.slides;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="slider-container">
      <div className="slider">
        <img src={slides[currentIndex]} alt={`Slide ${currentIndex + 1}`} />
      </div>

      {/* Pagination Dots OUTSIDE the image */}
      <div className="pagination-dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </section>
  );
}

export default Slider;
