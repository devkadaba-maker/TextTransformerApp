import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import TextInput from './components/TextInput';
import TransformationSelector from './components/TransformationSelector';
import TransformButton from './components/TransformButton';
import OutputDisplay from './components/OutputDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [inputText, setInputText] = useState('');
  const [selectedTransformation, setSelectedTransformation] = useState('summarize');
  const [transformedText, setTransformedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleTransform = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to transform.');
      return;
    }

    setIsLoading(true);
    setError('');
    setIsSuccess(false);

    try {
      const response = await fetch('/api/transform', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: inputText,
          transformation: selectedTransformation,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to transform text');
      }

      setTransformedText(data.transformedText);
      setIsSuccess(true);
      setError('');
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
      setTransformedText('');
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setInputText('');
    setTransformedText('');
    setError('');
    setIsSuccess(false);
  };

  const handleCopyOutput = async () => {
    if (transformedText) {
      try {
        await navigator.clipboard.writeText(transformedText);
        // You could add a toast notification here
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
    }
  };

  return (
    <div className="App">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <div className="app-grid">
            {/* Input Section */}
            <div className="input-section">
              <h2 className="section-title">Input Text</h2>
              <TextInput
                value={inputText}
                onChange={setInputText}
                placeholder="Enter or paste your text here..."
                disabled={isLoading}
              />
              
              <div className="controls-row">
                <TransformationSelector
                  value={selectedTransformation}
                  onChange={setSelectedTransformation}
                  disabled={isLoading}
                />
                
                <div className="button-group">
                  <TransformButton
                    onClick={handleTransform}
                    disabled={isLoading || !inputText.trim()}
                    loading={isLoading}
                  />
                  <button
                    className="btn btn-secondary"
                    onClick={handleClear}
                    disabled={isLoading}
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>

            {/* Output Section */}
            <div className="output-section">
              <h2 className="section-title">Transformed Text</h2>
              
              {isLoading && <LoadingSpinner />}
              
              {error && (
                <ErrorMessage 
                  message={error} 
                  onRetry={handleTransform}
                  disabled={isLoading}
                />
              )}
              
              {!isLoading && !error && transformedText && (
                <OutputDisplay
                  text={transformedText}
                  onCopy={handleCopyOutput}
                  transformation={selectedTransformation}
                />
              )}
              
              {!isLoading && !error && !transformedText && (
                <div className="empty-state">
                  <div className="empty-icon">✨</div>
                  <p className="empty-text">
                    Your transformed text will appear here
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
