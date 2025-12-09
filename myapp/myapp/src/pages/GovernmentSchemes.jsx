import React, { useState } from 'react';
import './GovernmentSchemes.css'; // Add CSS for better UI

function GovernmentSchemes() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedScheme, setSelectedScheme] = useState(null);

  // Sample data for government schemes
  const schemes = [
    {
      id: 1,
      name: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)',
      category: 'Financial Inclusion',
      objectives: 'Provide banking services to the unbanked.',
      beneficiaries: 'Low-income households, rural population',
      examples: 'Opening zero-balance bank accounts.',
    },
    {
      id: 2,
      name: 'Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)',
      category: 'Employment',
      objectives: 'Guarantee 100 days of wage employment to rural households.',
      beneficiaries: 'Rural households',
      examples: 'Public works like road construction, irrigation projects.',
    },
    {
      id: 3,
      name: 'Pradhan Mantri Ujjwala Yojana (PMUY)',
      category: 'Social Welfare',
      objectives: 'Provide free LPG connections to women from BPL households.',
      beneficiaries: 'Women from Below Poverty Line (BPL) households',
      examples: 'Free LPG connections and subsidies.',
    },
    {
      id: 4,
      name: 'National Health Mission (NHM)',
      category: 'Healthcare',
      objectives: 'Improve healthcare infrastructure and services.',
      beneficiaries: 'General public, especially rural and marginalized groups',
      examples: 'Free vaccinations, maternal health programs.',
    },
    {
      id: 5,
      name: 'Digital India',
      category: 'Technology',
      objectives: 'Promote digital infrastructure and literacy.',
      beneficiaries: 'General public, businesses, and government agencies',
      examples: 'Digital payment systems, e-governance services.',
    },
  ];

  // Filter schemes by category
  const filteredSchemes =
    selectedCategory === 'all'
      ? schemes
      : schemes.filter((scheme) => scheme.category === selectedCategory);

  // Handle category selection
  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
    setSelectedScheme(null); // Clear selected scheme when category changes
  };

  // Handle scheme selection
  const handleSchemeClick = (scheme) => {
    setSelectedScheme(scheme);
  };

  return (
    <div className="government-schemes">
      <h1>Government Schemes</h1>
      <div className="filter-section">
        <label htmlFor="category">Filter by Category:</label>
        <select id="category" value={selectedCategory} onChange={handleCategoryChange}>
          <option value="all">All Categories</option>
          <option value="Financial Inclusion">Financial Inclusion</option>
          <option value="Employment">Employment</option>
          <option value="Social Welfare">Social Welfare</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Technology">Technology</option>
        </select>
      </div>
      <div className="scheme-list">
        {filteredSchemes.map((scheme) => (
          <div
            key={scheme.id}
            className="scheme-item"
            onClick={() => handleSchemeClick(scheme)}
          >
            <h3>{scheme.name}</h3>
            <p><strong>Category:</strong> {scheme.category}</p>
          </div>
        ))}
      </div>
      {selectedScheme && (
        <div className="scheme-details">
          <h2>{selectedScheme.name}</h2>
          <p><strong>Objectives:</strong> {selectedScheme.objectives}</p>
          <p><strong>Target Beneficiaries:</strong> {selectedScheme.beneficiaries}</p>
          <p><strong>Examples:</strong> {selectedScheme.examples}</p>
        </div>
      )}
    </div>
  );
}

export default GovernmentSchemes;