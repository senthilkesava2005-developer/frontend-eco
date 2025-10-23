// src / pages / Dashboard.jsx

import React from "react";
import EcoGoals from "../components/Dashboard/EcoGoals";
import Badges from "../components/Dashboard/Badges";
import Chatbot from "../components/Chatbot";

const Dashboard = ({ scanned }) => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">📊 Your Eco Dashboard</h1>
      <EcoGoals scanned={scanned} />
      <Badges scanned={scanned} />
      <Chatbot scanned={scanned} />
    </div>
  );
};

export default Dashboard;
