// src/components/Dashboard/Badges.jsx

import React from "react";

const Badges = ({ scanned }) => {
  const plasticFreeCount = scanned.filter(p => p.packaging !== "Plastic").length;
  const veganCount = scanned.filter(p => !p.ingredients.includes("Milk")).length;
  const harmfulCount = scanned.filter(p => p.ecoScore === "D" || p.ecoScore === "E").length;

  return (
    <div className="mt-6 p-4 bg-yellow-50 rounded">
      <h3 className="font-bold text-lg mb-2">🏅 Badges Earned</h3>
      <ul className="list-disc ml-4 text-sm">
        {plasticFreeCount >= 10 && <li>Plastic-Free Hero</li>}
        {veganCount >= 5 && <li>Vegan Explorer</li>}
        {harmfulCount >= 3 && <li>Eco Detective</li>}
      </ul>
    </div>
  );
};

export default Badges;
