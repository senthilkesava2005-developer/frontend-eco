// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { products } from "./data/products";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

function App() {
  const [selected, setSelected] = useState(null);
  const [scanned, setScanned] = useState([]);

  const handleSelect = (id) => {
    const product = products.find(p => p.id === id);
    setSelected(product);
    setScanned(prev => [...prev, product]);
  };

  return (
    <Router>
      <div className="bg-gray-100 min-h-screen p-6">
        {/* Navigation */}
        <nav className="mb-6 flex gap-4">
          <Link to="/" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Home</Link>
          <Link to="/dashboard" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Dashboard</Link>
        </nav>

        {/* Routes with props */}
        <Routes>
          <Route
            path="/"
            element={
              <Home
                selected={selected}
                scanned={scanned}
                handleSelect={handleSelect}
              />
            }
          />
          <Route
            path="/dashboard"
            element={<Dashboard scanned={scanned} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
