// src/components/Banner.jsx
import images from "../assets/images";
import "./Banner.css";

function Banner() {
  return (
    <section className="banner">
      <img src={images.banner} alt="Food Banner" />
      <div className="banner-text">
        <h1>Delicious Food at Your Doorstep</h1>
        <p>Fresh · Tasty · Quick</p>
        <a href="/categories" className="banner-btn">Order Now</a>
      </div>
    </section>
  );
}

export default Banner;
