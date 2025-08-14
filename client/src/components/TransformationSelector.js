import React from 'react';
import './TransformationSelector.css';

const TransformationSelector = ({ value, onChange, disabled }) => {
  const transformations = [
    { value: 'summarize', label: '📝 Summarize', description: 'Create a concise summary' },
    { value: 'professional tone', label: '💼 Professional Tone', description: 'Make it business-ready' },
    { value: 'casual tone', label: '😊 Casual Tone', description: 'Make it friendly and informal' },
    { value: 'improve grammar', label: '✏️ Improve Grammar', description: 'Fix grammar and style' },
    { value: 'bullet points', label: '📋 Bullet Points', description: 'Convert to organized list' },
    { value: 'translate to spanish', label: '🇪🇸 Translate to Spanish', description: 'Convert to Spanish' },
    { value: 'translate to french', label: '🇫🇷 Translate to French', description: 'Convert to French' },
    { value: 'translate to german', label: '🇩🇪 Translate to German', description: 'Convert to German' },
    { value: 'expand', label: '📈 Expand', description: 'Add more detail and context' },
    { value: 'simplify', label: '🔍 Simplify', description: 'Make it easier to understand' }
  ];

  return (
    <div className="transformation-selector">
      <label htmlFor="transformation-select" className="selector-label">
        Choose Transformation:
      </label>
      <div className="select-wrapper">
        <select
          id="transformation-select"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="transformation-select"
        >
          {transformations.map((transformation) => (
            <option key={transformation.value} value={transformation.value}>
              {transformation.label}
            </option>
          ))}
        </select>
        <div className="select-arrow">▼</div>
      </div>
      <div className="transformation-description">
        {transformations.find(t => t.value === value)?.description}
      </div>
    </div>
  );
};

export default TransformationSelector;
