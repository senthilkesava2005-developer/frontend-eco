// src/components/Homepage/ScoreTable.jsx

import React from "react";

const ScoreTable = ({ product }) => (
  <table className="w-full mt-4 border text-sm">
    <thead>
      <tr className="bg-gray-100">
        <th className="p-2">Category</th>
        <th className="p-2">Rating</th>
        <th className="p-2">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="p-2">Ingredients</td>
        <td className="p-2">{product.ingredients.includes("Palm Oil") || product.ingredients.includes("Artificial Flavor") ? "❌ Harmful" : "✅ Good"}</td>
        <td className="p-2">{product.ingredients.join(", ")}</td>
      </tr>
      <tr>
        <td className="p-2">Packaging</td>
        <td className="p-2">{product.packaging === "Plastic" ? "❌ Plastic" : "✅ Compostable"}</td>
        <td className="p-2">{product.packaging}</td>
      </tr>
      <tr>
        <td className="p-2">Brand Ethics</td>
        <td className="p-2">{product.brandEthics === "Fair Trade" ? "✅ Good" : "⚠️ Moderate"}</td>
        <td className="p-2">{product.brandEthics}</td>
      </tr>
    </tbody>
  </table>
);

export default ScoreTable;
