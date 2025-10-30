// src/components/Testomonials.jsx
import React from "react";
import images from "../assets/images";
import "./Testomonials.css";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const testimonialData = [
  {
    name: "Akshay",
    quote: "Best food delivery service ever!",
    img: images.users.akshay,
    rating: 5,
    description: `Akshay has been using our service for over a year. He loves how quick and reliable 
the delivery is, and enjoys experimenting with different cuisines every week. 
He especially appreciates the freshness of ingredients and the care taken in packaging. 
For him, food delivery is not just about speed, but also about quality, and he feels 
our service gives him both. He often recommends it to friends when they are looking 
for consistent taste and punctual delivery.`,
  },
  {
    name: "Ravi",
    quote: "Super fast and delicious meals.",
    img: images.users.ravi,
    rating: 4,
    description: `Ravi is a working professional who often has tight schedules. He finds our 
super fast service a lifesaver during hectic workdays. 
What impresses him most is the consistency in taste and the fact that his 
favorite dishes are always delivered piping hot. He often recommends our 
platform to colleagues and friends because of its reliability, 
and he even orders for office lunches to treat his teammates.`,
  },
  {
    name: "Priya",
     quote: "Affordable and great taste.",
    img: images.users.priya,
    rating: 5,
    description: `Priya is a homemaker who loves ordering meals for her family. She values our 
budget-friendly pricing without compromising on authentic flavors. 
For her, the biggest advantage is the variety of cuisines available — from 
Indian thalis to Italian pastas. She often orders during weekends, making 
family dinners more enjoyable and stress-free. Priya believes our platform 
adds convenience to her life and brings her family together over food.`,
  },
  {
    name: "Angela",
    quote: "Affordable and great taste.",
    img: images.users.angela,
    rating: 5,
    description: `Priya is a homemaker who loves ordering meals for her family. She values our 
budget-friendly pricing without compromising on authentic flavors. 
For her, the biggest advantage is the variety of cuisines available — from 
Indian thalis to Italian pastas. She often orders during weekends, making 
family dinners more enjoyable and stress-free. Priya believes our platform 
adds convenience to her life and brings her family together over food.`,
  },
  {
    name: "Katrina",
    quote: "Affordable and great taste.",
    img: images.users.katrina,
    rating: 5,
    description: `Priya is a homemaker who loves ordering meals for her family. She values our 
budget-friendly pricing without compromising on authentic flavors. 
For her, the biggest advantage is the variety of cuisines available — from 
Indian thalis to Italian pastas. She often orders during weekends, making 
family dinners more enjoyable and stress-free. Priya believes our platform 
adds convenience to her life and brings her family together over food.`,
  },
  {
    name: "Roman",
    quote: "Affordable and great taste.",
    img: images.users.roman,
    rating: 5,
    description: `Priya is a homemaker who loves ordering meals for her family. She values our 
budget-friendly pricing without compromising on authentic flavors. 
For her, the biggest advantage is the variety of cuisines available — from 
Indian thalis to Italian pastas. She often orders during weekends, making 
family dinners more enjoyable and stress-free. Priya believes our platform 
adds convenience to her life and brings her family together over food.`,
  },
];

const Testomonials = () => {
  return (
    <section className="testomonials">
      <h2 className="testomonial-heading">What Our Customers Say</h2>

      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        
      >
        {testimonialData.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="testomonial-card">
              <p className="quote">"{item.quote}"</p>
              <img src={item.img} alt={item.name} className="testomonial-img" />
              <h4>- {item.name}</h4>

              {/* Star Rating */}
              <div className="stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`star ${i < item.rating ? "filled" : ""}`}
                  >
                    ★
                  </span>
                ))}
              </div>

              <p className="testomonial-description">{item.description}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testomonials;
