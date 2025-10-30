// src/components/Categories.jsx
import { useNavigate } from "react-router-dom";
import images from "../assets/images";
import "./Categories.css";

function Categories() {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Indian",
      img: images.categories.indian,
      description: "Spicy & flavorful Indian dishes",
    },
    {
      name: "Chinese",
      img: images.categories.chinese,
      description: "Noodles, Manchurian & more",
    },
    {
      name: "Italian",
      img: images.categories.italian,
      description: "Pasta, Pizza & risotto delights",
    },
    {
      name: "Dessert",
      img: images.categories.dessert,
      description: "Cakes, pastries, ice cream",
    },
    {
      name: "Seafood",
      img: images.categories.seafood,
      description: "Fresh from the ocean",
    },
    {
      name: "Beverages",
      img: images.categories.beverages,
      description: "Drinks to quench your thirst",
    },
    {
      name: "Mexican",
      img: images.categories.Mexican,
      description: "Tacos, burritos & more",
    },
  ];

  return (
    <section  className="categories">
      <h2>Food Categories</h2>
      <div className="category-list">
        {categories.map((cat, index) => (
          <div
            className="category"
            key={index}
            onClick={() => navigate(`/foods/${cat.name.toLowerCase()}`)}
            style={{ cursor: "pointer" }}
          >
            <img src={cat.img} alt={cat.name} />
            <p>{cat.name}</p>
            <div className="category-description">{cat.description}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
