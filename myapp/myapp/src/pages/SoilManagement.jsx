import React, { useState } from "react";

const SoilManagement = () => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [expandedTopics, setExpandedTopics] = useState({});

  const topics = [
    {
      id: 1,
      title: "Soil Fertility Management",
      content: [
        "Maintaining proper levels of essential nutrients (Nitrogen, Phosphorus, Potassium, etc.).",
        "Using organic and inorganic fertilizers appropriately.",
        "Rotating crops to prevent nutrient depletion.",
        "Using cover crops to enhance soil nutrients.",
      ],
    },
    {
      id: 2,
      title: "Soil pH Management",
      content: [
        "Monitoring soil pH to ensure optimal crop growth.",
        "Applying lime to raise pH (reduce acidity).",
        "Adding sulfur or organic matter to lower pH (reduce alkalinity).",
      ],
    },
    {
      id: 3,
      title: "Soil Moisture Management",
      content: [
        "Ensuring proper irrigation practices (drip, sprinkler, flood irrigation).",
        "Implementing drainage systems to prevent waterlogging.",
        "Using mulch to reduce water evaporation and maintain moisture levels.",
      ],
    },
    {
      id: 4,
      title: "Soil Structure and Texture Improvement",
      content: [
        "Preventing soil compaction to maintain aeration and root penetration.",
        "Adding organic matter (compost, manure) to improve soil texture.",
        "Avoiding excessive tillage to maintain soil structure.",
      ],
    },
    {
      id: 5,
      title: "Soil Erosion Control",
      content: [
        "Using terracing and contour farming to reduce runoff.",
        "Planting cover crops and maintaining vegetation to prevent soil loss.",
        "Building windbreaks to protect against wind erosion.",
      ],
    },
    {
      id: 6,
      title: "Organic Matter Management",
      content: [
        "Incorporating crop residues and compost to improve soil health.",
        "Using biofertilizers and green manure for sustainable nutrient cycling.",
        "Promoting microbial activity to enhance soil fertility.",
      ],
    },
    {
      id: 7,
      title: "Soil Biodiversity Conservation",
      content: [
        "Encouraging beneficial microbes, earthworms, and fungi.",
        "Reducing excessive use of pesticides and chemicals.",
        "Practicing crop diversity to support soil ecosystems.",
      ],
    },
    {
      id: 8,
      title: "Sustainable Land Use Practices",
      content: [
        "Implementing agroforestry and conservation agriculture.",
        "Practicing no-till or minimum-till farming.",
        "Integrating livestock farming with crop cultivation for balanced soil use.",
      ],
    },
    {
      id: 9,
      title: "Soil Contaminant Management",
      content: [
        "Preventing soil pollution from industrial waste and chemical spills.",
        "Using bioremediation techniques to restore contaminated soils.",
        "Monitoring soil for heavy metals and toxins.",
      ],
    },
    {
      id: 10,
      title: "Climate Adaptation Strategies",
      content: [
        "Selecting climate-resilient crops based on soil conditions.",
        "Using soil moisture conservation techniques during drought.",
        "Implementing carbon sequestration practices to combat climate change.",
      ],
    },
  ];

  const handleReadMore = (id) => {
    setExpandedTopics((prev) => ({
      ...prev,
      [id]: !prev[id], // Toggle expanded state
    }));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#4CAF50", margin:"55px" }}>
        Soil Management Decision Support System
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
          marginTop: "70px",
        }}
      >
        {topics.map((topic) => (
          <div
            key={topic.id}
            style={{
              backgroundColor: "#f9f9f9",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              padding: "20px",
              border: "1px solid #ddd",
            }}
          >
            <h2 style={{ marginBottom: "10px", color: "#333" }}>{topic.title}</h2>
            <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
              {topic.content
                .slice(0, expandedTopics[topic.id] ? topic.content.length : 2) // Show only 2 items initially
                .map((item, index) => (
                  <li key={index} style={{ marginBottom: "10px", color: "#555" }}>
                    {item}
                  </li>
                ))}
            </ul>
            {topic.content.length > 2 && (
              <button
                onClick={() => handleReadMore(topic.id)}
                style={{
                  marginTop: "10px",
                  padding: "8px 16px",
                  backgroundColor: "#4CAF50",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                {expandedTopics[topic.id] ? "Read Less" : "Read More"}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SoilManagement;