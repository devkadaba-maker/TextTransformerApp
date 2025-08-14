import React, { useState } from 'react';
import './OutputDisplay.css';

const OutputDisplay = ({ text, onCopy, transformation }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await onCopy();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const getTransformationIcon = (transformation) => {
    const icons = {
      'summarize': '📝',
      'professional tone': '💼',
      'casual tone': '😊',
      'improve grammar': '✏️',
      'bullet points': '📋',
      'translate to spanish': '🇪🇸',
      'translate to french': '🇫🇷',
      'translate to german': '🇩🇪',
      'expand': '📈',
      'simplify': '🔍'
    };
    return icons[transformation] || '✨';
  };

  return (
    <div className="output-container">
      <div className="output-header">
        <div className="transformation-info">
          <span className="transformation-icon">
            {getTransformationIcon(transformation)}
          </span>
          <span className="transformation-name">
            {transformation.charAt(0).toUpperCase() + transformation.slice(1)}
          </span>
        </div>
        <button
          className={`copy-btn ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
          title="Copy to clipboard"
        >
          {copied ? (
            <>
              <span className="copy-icon">✅</span>
              <span>Copied!</span>
            </>
          ) : (
            <>
              <span className="copy-icon">📋</span>
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      
      <div className="output-text">
        {text.split('\n').map((line, index) => (
          <p key={index} className="output-line">
            {line || '\u00A0'}
          </p>
        ))}
      </div>
    </div>
  );
};

export default OutputDisplay;
