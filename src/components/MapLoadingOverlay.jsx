import React, { useState, useEffect } from 'react';
import '../style/MapLoadingOverlay.css';

const MapLoadingOverlay = ({ 
  isLoading, 
  message, 
  language = 'en', // 'en' or 'fa'
  showSpinner = true,
  preventInteraction = false,
  fadeAnimation = true,
  customStyle = {}
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  // Default messages in both languages
  const defaultMessages = {
    en: "Loading data, please wait...",
    fa: "در حال بارگذاری لطفاً صبر کنید…"
  };

  // Handle visibility with smooth transitions
  useEffect(() => {
    if (isLoading) {
      setShouldRender(true);
      // Small delay to ensure smooth fade-in
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
      // Wait for fade-out animation to complete before unmounting
      if (fadeAnimation) {
        setTimeout(() => setShouldRender(false), 300);
      } else {
        setShouldRender(false);
      }
    }
  }, [isLoading, fadeAnimation]);

  // Don't render if not needed
  if (!shouldRender) return null;

  const displayMessage = message || defaultMessages[language];
  const isRTL = language === 'fa';

  return (
    <div 
      className={`map-loading-overlay ${isVisible ? 'visible' : 'hidden'} ${isRTL ? 'rtl' : 'ltr'} ${preventInteraction ? 'no-interaction' : ''}`}
      style={customStyle}
    >
      <div className="loading-backdrop" />
      
      <div className="loading-content">
        {showSpinner && (
          <div className="loading-spinner-container">
            <div className="loading-spinner">
              <div className="spinner-ring"></div>
              <div className="spinner-ring"></div>
              <div className="spinner-ring"></div>
            </div>
          </div>
        )}
        
        <div className="loading-message">
          <span className="message-text">{displayMessage}</span>
          <div className="loading-dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced version with progress and additional features
const EnhancedMapLoadingOverlay = ({ 
  isLoading, 
  message, 
  language = 'en',
  progress = null, // 0-100 or null
  showProgress = false,
  showSpinner = true,
  preventInteraction = false,
  fadeAnimation = true,
  customStyle = {},
  onCancel = null, // Optional cancel function
  showCancel = false,
  loadingSteps = [], // Array of loading steps
  currentStep = 0
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Default messages and steps
  const defaultMessages = {
    fa: "در حال بارگذاری لطفاً صبر کنید…"
  };

  const defaultSteps = {
   
    fa: [
      "راه‌اندازی نقشه...",
      "بارگذاری تایل‌های نقشه...",
      "دریافت اطلاعات قطعات...",
      "پردازش هندسه...",
      "رندر کردن عناصر..."
    ]
  };

  // Handle visibility
  useEffect(() => {
    if (isLoading) {
      setShouldRender(true);
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
      if (fadeAnimation) {
        setTimeout(() => setShouldRender(false), 300);
      } else {
        setShouldRender(false);
      }
    }
  }, [isLoading, fadeAnimation]);

  // Handle step progression
  useEffect(() => {
    if (loadingSteps.length > 0 && currentStep >= 0) {
      setCurrentStepIndex(Math.min(currentStep, loadingSteps.length - 1));
    }
  }, [currentStep, loadingSteps]);

  if (!shouldRender) return null;

  const displayMessage = message || 
    (loadingSteps.length > 0 ? loadingSteps[currentStepIndex] : null) ||
    (defaultSteps[language] && defaultSteps[language][currentStepIndex]) ||
    defaultMessages[language];
  
  const isRTL = language === 'fa';

  return (
    <div 
      className={`enhanced-map-loading-overlay ${isVisible ? 'visible' : 'hidden'} ${isRTL ? 'rtl' : 'ltr'} ${preventInteraction ? 'no-interaction' : ''}`}
      style={customStyle}
    >
      <div className="loading-backdrop" />
      
      <div className="enhanced-loading-content">
        {showSpinner && (
          <div className="enhanced-spinner-container">
            <div className="enhanced-loading-spinner">
              <div className="spinner-outer-ring"></div>
              <div className="spinner-middle-ring"></div>
              <div className="spinner-inner-ring"></div>
              <div className="spinner-center-dot"></div>
            </div>
          </div>
        )}
        
        <div className="enhanced-loading-message">
          <span className="enhanced-message-text">{displayMessage}</span>
          
          {showProgress && progress !== null && (
            <div className="progress-container">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
                >
                  <div className="progress-shimmer"></div>
                </div>
              </div>
              <span className="progress-text">{Math.round(progress)}%</span>
            </div>
          )}
          
          {loadingSteps.length > 0 && (
            <div className="steps-container">
              <div className="steps-progress">
                {loadingSteps.map((_, index) => (
                  <div 
                    key={index}
                    className={`step-indicator ${index <= currentStepIndex ? 'completed' : ''} ${index === currentStepIndex ? 'active' : ''}`}
                  />
                ))}
              </div>
              <span className="step-counter">
                {language === 'fa' 
                  ? `${currentStepIndex + 1} از ${loadingSteps.length}`
                  : `${currentStepIndex + 1} of ${loadingSteps.length}`
                }
              </span>
            </div>
          )}
          
          <div className="enhanced-loading-dots">
            <span className="enhanced-dot"></span>
            <span className="enhanced-dot"></span>
            <span className="enhanced-dot"></span>
          </div>
        </div>
        
        {showCancel && onCancel && (
          <button className="cancel-button" onClick={onCancel}>
            {language === 'fa' ? 'لغو' : 'Cancel'}
          </button>
        )}
      </div>
    </div>
  );
};

// Hook for easy integration with existing components
const useMapLoading = (initialState = false) => {
  const [isLoading, setIsLoading] = useState(initialState);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [progress, setProgress] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);

  const startLoading = (message = '', initialProgress = null) => {
    setIsLoading(true);
    setLoadingMessage(message);
    setProgress(initialProgress);
    setCurrentStep(0);
  };

  const updateProgress = (newProgress, message = '') => {
    setProgress(newProgress);
    if (message) setLoadingMessage(message);
  };

  const nextStep = (message = '') => {
    setCurrentStep(prev => prev + 1);
    if (message) setLoadingMessage(message);
  };

  const stopLoading = () => {
    setIsLoading(false);
    setLoadingMessage('');
    setProgress(null);
    setCurrentStep(0);
  };

  return {
    isLoading,
    loadingMessage,
    progress,
    currentStep,
    startLoading,
    updateProgress,
    nextStep,
    stopLoading,
    setLoadingMessage,
    setProgress,
    setCurrentStep
  };
};

export default MapLoadingOverlay;
export { EnhancedMapLoadingOverlay, useMapLoading };