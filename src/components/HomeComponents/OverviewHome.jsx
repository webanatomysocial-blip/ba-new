import React from "react";
import { FaSquare } from 'react-icons/fa';
import "@/css/HomeComponentsCss/OverviewHome.css";

export default function OverviewHome() {
  const cards = [
    {
      value: "18+",
      label: "Global Clients"
    },
    {
      value: "53+",
      label: "Projects Delivered"
    },
    {
      value: "6+",
      label: "Years of Team Experience"
    },
    {
      value: "25+",
      label: "Team Members"
    }
  ];

  return (
    <section className="overview-section">
      <div className="overview-home-header">
        <span className="clients-bullet">
          <FaSquare size={10} style={{ marginRight: '10px' }} />
          BUILD WITH STRUCTURE. SCALE WITH CONFIDENCE.
        </span>
        <div className="overview-title" style={{ textAlign: 'left' }}>
          <h2 className="head-text-white">OVERVIEW.</h2>
          <p className="sub-para-text-white">A Web Anatomy Partner Brand</p>
        </div>
      </div>

      <div className="overview-grid">
        {cards.map((card, index) => (
          <div key={index} className="overview-card">
            <h3 className="card-value head-text-white">{card.value}</h3>
            <p className="card-label sub-para-text-white">{card.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
