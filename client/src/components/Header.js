import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">✨</div>
            <h1 className="logo-text">Text Transformer</h1>
          </div>
          <p className="tagline">Transform your text with AI-powered tools</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
