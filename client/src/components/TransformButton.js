import React from 'react';
import './TransformButton.css';

const TransformButton = ({ onClick, disabled, loading }) => {
  return (
    <button
      className={`btn btn-primary transform-btn ${loading ? 'loading' : ''}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <>
          <div className="spinner"></div>
          <span>Transforming...</span>
        </>
      ) : (
        <>
          <span className="btn-icon">🚀</span>
          <span>Transform Text</span>
        </>
      )}
    </button>
  );
};

export default TransformButton;
