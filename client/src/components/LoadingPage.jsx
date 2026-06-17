// src/components/LoadingPage.js
import React from 'react';
import './LoadingPage.css'; // Import styles for the loading page

const LoadingPage = () => {
  return (
    <div className="loading-container">
      <div className="loading-content">
        <img src="/logo.png" alt="PaperPulse Logo" className="loading-logo" />
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading...</p>
      </div>
    </div>
  );
};

export default LoadingPage;
