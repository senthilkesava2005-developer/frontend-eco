// src/components/Chatbot.jsx
import React, { useState } from "react";
import { FiMessageSquare } from "react-icons/fi";

const Chatbot = ({ scanned }) => {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleAsk = () => {
    const latest = scanned[scanned.length - 1];
    if (!latest) {
      setAnswer("Please scan a product first.");
      return;
    }

    const lowerQ = question.toLowerCase();

    if (lowerQ.includes("vegan")) {
      const isVegan = !latest.ingredients.includes("Milk");
      setAnswer(isVegan ? "✅ Yes, this product appears to be vegan." : "❌ No, this product contains animal-based ingredients.");
    } else if (lowerQ.includes("alternative") || lowerQ.includes("better")) {
      const isHarmful = latest.ecoScore === "D" || latest.ecoScore === "E";
      setAnswer(isHarmful
        ? "⚠️ This product has a low sustainability score. Try compostable-packaged vegan chips instead!"
        : "🌱 This product already supports your eco goals!");
    } else {
      setAnswer("🤖 I'm still learning! Try asking about vegan status or better alternatives.");
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Floating Icon */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700"
        >
          <FiMessageSquare size={24} />
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <div className="w-80 bg-white shadow-lg rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-lg">💬 Ask the Eco Chatbot</h3>
            <button onClick={() => setOpen(false)} className="text-gray-500 hover:text-gray-700">✖</button>
          </div>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g., Is this snack vegan?"
              className="flex-1 p-2 border rounded text-sm"
            />
            <button
              onClick={handleAsk}
              className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
            >
              Ask
            </button>
          </div>
          {answer && <p className="text-sm mt-2">{answer}</p>}
        </div>
      )}
    </div>
  );
};

export default Chatbot;
