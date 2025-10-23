// src/components/Dashboard/EcoGoals.jsx

import React from "react";

const EcoGoals = ({ scanned }) => {
  const plasticFreeCount = scanned.filter(p => p.packaging !== "Plastic").length;
  const harmfulAvoided = scanned.filter(p => p.ecoScore === "D" || p.ecoScore === "E").length;
  const veganCount = scanned.filter(p => !p.ingredients.includes("Milk")).length;

  return (
    <div className="mt-6 p-4 bg-white shadow rounded">
      <h3 className="font-bold text-lg mb-2">🌿 Eco Goals Progress</h3>
      <ul className="list-disc ml-4 text-sm">
        <li>Plastic-free choices: {plasticFreeCount}</li>
        <li>Vegan products: {veganCount}</li>
        <li>Harmful products identified: {harmfulAvoided}</li>
      </ul>
    </div>
  );
};

export default EcoGoals;
