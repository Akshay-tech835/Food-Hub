import React from "react";
import images from "../images";
import './Recipes.css';

function Recipes() {
  const recipeNames = ["Spicy Curry", "Pasta Carbonara", "Vegan Salad"];

  return (
    <section id="recipes">
      <h2>Popular Recipes</h2>
      <div className="grid">
        {images.recipes.map((img, index) => (
          <div className="card" key={index}>
            <img src={img} alt={recipeNames[index]} />
            <h3>{recipeNames[index]}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Recipes;
