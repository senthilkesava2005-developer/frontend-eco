// src/pages/Home.jsx

import React, { useState, useEffect } from "react";
import { products } from "../data/products";
import ProductCard from "../components/Homepage/ProductCard";
import ScoreTable from "../components/Homepage/ScoreTable";
import Alternatives from "../components/Homepage/Alternatives";
import Chatbot from "../components/Chatbot";
import { FiCamera } from "react-icons/fi";

const Home = ({ selected, scanned, handleSelect }) => {

  useEffect(() => {
    // placeholder to acknowledge scanned is used
    console.log("Scanned products:", scanned);
  }, [scanned]);

  const [query, setQuery] = useState("");

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && filteredProducts.length > 0) {
      handleSelect(filteredProducts[0].id); // ✅ Select first match on Enter
      setQuery(""); // Optional: clear input after selection
    }
  };

  const handleSuggestionClick = (id) => {
    handleSelect(id); // ✅ Select product on click
    setQuery(""); // Optional: clear input after selection
  };

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">🌱 Sustainable Shopping Assistant</h1>

      {/* ✅ Search Input + Barcode Icon */}
      <div className="flex items-center gap-2 mb-4">
        <input
          type="text"
          placeholder="Search product..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full max-w-md p-2 border rounded"
        />
        <button className="p-2 bg-gray-200 rounded hover:bg-gray-300">
          <FiCamera size={24} />
        </button>
      </div>

      {/* ✅ Suggestions */}
      {query && (
        <div className="flex gap-2 flex-wrap mb-4">
          {filteredProducts.map(p => (
            <button
              key={p.id}
              onClick={() => handleSuggestionClick(p.id)}
              className="bg-gray-100 px-3 py-1 rounded text-sm hover:bg-gray-200"
            >
              {p.name}
            </button>
          ))}
        </div>
      )}

      {/* ✅ Product Details */}
      {selected && (
        <>
          <ProductCard product={selected} />
          <ScoreTable product={selected} />
          <Alternatives product={selected} />
          <Chatbot scanned={scanned} />
        </>
      )}
    </>
  );
};

export default Home;

