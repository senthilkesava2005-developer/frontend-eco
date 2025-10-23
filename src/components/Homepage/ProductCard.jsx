// src/components/Homepage/ProductCard.jsx
import React from "react";

const ProductCard = ({ product }) => (
  <div className="bg-white shadow-md rounded p-4 flex flex-col items-center">
    <img src={product.image} alt={product.name} className="w-32 h-32 mb-2" />
    <h2 className="text-lg font-bold">{product.name}</h2>
    <p className="text-sm">Eco Score: {product.ecoScore}</p>
  </div>
);

export default ProductCard;
