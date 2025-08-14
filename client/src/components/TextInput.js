import React from 'react';
import './TextInput.css';

const TextInput = ({ value, onChange, placeholder, disabled }) => {
  const characterCount = value.length;
  const maxCharacters = 10000;
  const isNearLimit = characterCount > maxCharacters * 0.8;
  const isOverLimit = characterCount > maxCharacters;

  return (
    <div className="text-input-container">
      <textarea
        className={`text-input ${isOverLimit ? 'error' : ''}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        rows={8}
        maxLength={maxCharacters}
      />
      <div className="input-footer">
        <div className="character-counter">
          <span className={isNearLimit ? 'warning' : ''}>
            {characterCount}
          </span>
          <span className="separator">/</span>
          <span>{maxCharacters.toLocaleString()}</span>
        </div>
        {isOverLimit && (
          <span className="error-message">
            Text is too long. Please shorten it.
          </span>
        )}
      </div>
    </div>
  );
};

export default TextInput;
