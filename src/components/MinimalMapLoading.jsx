import React from 'react';
import '../style/MinimalMapLoading.css';

const MinimalMapLoading = ({ 
  isLoading = true,
  progress = 0,
  message = "Loading...",
  position = "center", // "center", "top-right", "top-left", "bottom-right", "bottom-left"
  size = "medium", // "small", "medium", "large"
  theme = "light" // "light", "dark", "transparent"
}) => {
  if (!isLoading) return null;

  const getPositionClass = () => {
    switch (position) {
      case 'top-right': return 'minimal-loading-top-right';
      case 'top-left': return 'minimal-loading-top-left';
      case 'bottom-right': return 'minimal-loading-bottom-right';
      case 'bottom-left': return 'minimal-loading-bottom-left';
      case 'center':
      default: return 'minimal-loading-center';
    }
  };

  const getSizeClass = () => {
    switch (size) {
      case 'small': return 'minimal-loading-small';
      case 'large': return 'minimal-loading-large';
      case 'medium':
      default: return 'minimal-loading-medium';
    }
  };

  const getThemeClass = () => {
    switch (theme) {
      case 'dark': return 'minimal-loading-dark';
      case 'transparent': return 'minimal-loading-transparent';
      case 'light':
      default: return 'minimal-loading-light';
    }
  };

  return (
    <div className={`minimal-map-loading ${getPositionClass()} ${getSizeClass()} ${getThemeClass()}`}>
      <div className="minimal-loading-content">
        {/* Spinner */}
        <div className="minimal-spinner">
          <div className="spinner-circle"></div>
        </div>
        
        {/* Message */}
        <div className="minimal-message">{message}</div>
        
        {/* Progress Bar (if progress > 0) */}
        {progress > 0 && (
          <div className="minimal-progress">
            <div className="minimal-progress-track">
              <div 
                className="minimal-progress-fill"
                style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
              />
            </div>
            <div className="minimal-progress-text">{Math.round(progress)}%</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MinimalMapLoading;