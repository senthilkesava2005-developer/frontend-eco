// src/components/Homepage/Alternatives.jsx

import React from "react";

const Alternatives = ({ product }) => {
  const isHarmful = product.ecoScore === "D" || product.ecoScore === "E";

  return (
    <div className="mt-4 p-4 bg-gray-50 rounded">
      {isHarmful ? (
        <p className="text-red-600 font-semibold">
          ⚠️ This product has a low sustainability score. Try compostable-packaged vegan chips instead!
        </p>
      ) : (
        <p className="text-green-600 font-semibold">
          🌱 Great choice! This product supports your eco goals.
        </p>
      )}
    </div>
  );
};

export default Alternatives;
