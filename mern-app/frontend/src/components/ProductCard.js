import React from "react";
import "./ProductCard.css";

function ProductCard({ name, price, description, image }) {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>{description}</p>
      <h3>₹ {price}</h3>
    </div>
  );
}

export default ProductCard;