import React from 'react';
import './ErrorMessage.css';

const ErrorMessage = ({ message, onRetry, disabled }) => {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <div className="error-content">
        <h3 className="error-title">Transformation Failed</h3>
        <p className="error-message">{message}</p>
        <button
          className="btn btn-primary retry-btn"
          onClick={onRetry}
          disabled={disabled}
        >
          <span className="retry-icon">🔄</span>
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;
