import React, { useState, useEffect } from 'react';
import '../style/MapLoadingScreen.css';

const MapLoadingScreen = ({ 
  isLoading = true,
  progress = 0,
  message = "Loading map data...",
  subMessage = "Please wait while we prepare your experience",
  showProgress = true,
  theme = "modern", // "modern", "minimal", "gradient", "particles"
  onComplete = null,
  minDisplayTime = 2000 // Minimum time to show loading screen
}) => {
  const [displayProgress, setDisplayProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(message);
  const [isVisible, setIsVisible] = useState(isLoading);
  const [startTime] = useState(Date.now());

  // Smooth progress animation
  useEffect(() => {
    const targetProgress = Math.min(Math.max(progress, 0), 100);
    const interval = setInterval(() => {
      setDisplayProgress(prev => {
        const diff = targetProgress - prev;
        if (Math.abs(diff) < 0.1) {
          clearInterval(interval);
          return targetProgress;
        }
        return prev + diff * 0.1;
      });
    }, 16);

    return () => clearInterval(interval);
  }, [progress]);

  // Handle loading completion with minimum display time
  useEffect(() => {
    if (!isLoading && displayProgress >= 100) {
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, minDisplayTime - elapsedTime);
      
      setTimeout(() => {
        setIsVisible(false);
        if (onComplete) {
          setTimeout(onComplete, 500); // Wait for fade out animation
        }
      }, remainingTime);
    }
  }, [isLoading, displayProgress, startTime, minDisplayTime, onComplete]);

  // Dynamic loading messages
  useEffect(() => {
    const messages = [
      "Loading map data...",
      "Preparing parcels...",
      "Fetching facilities...",
      "Optimizing display...",
      "Almost ready..."
    ];
    
    if (isLoading) {
      const messageIndex = Math.floor((displayProgress / 100) * (messages.length - 1));
      setCurrentMessage(messages[messageIndex] || message);
    }
  }, [displayProgress, isLoading, message]);

  if (!isVisible) return null;

  const renderModernTheme = () => (
    <div className="loading-screen modern-theme">
      <div className="loading-container">
        {/* Animated Logo/Icon */}
        <div className="loading-logo">
          <div className="logo-circle">
            <div className="logo-inner">
              <svg width="60" height="60" viewBox="0 0 60 60" className="map-icon">
                <path
                  d="M10 20 L25 10 L40 15 L50 10 L50 45 L35 50 L20 45 L10 50 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="map-path"
                />
                <circle cx="20" cy="25" r="3" fill="currentColor" className="map-marker" />
                <circle cx="35" cy="30" r="3" fill="currentColor" className="map-marker" />
                <circle cx="42" cy="20" r="3" fill="currentColor" className="map-marker" />
              </svg>
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="loading-text">
          <h2 className="loading-title">{currentMessage}</h2>
          <p className="loading-subtitle">{subMessage}</p>
        </div>

        {/* Progress Bar */}
        {showProgress && (
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${displayProgress}%` }}
              />
              <div className="progress-glow" />
            </div>
            <div className="progress-text">
              {Math.round(displayProgress)}%
            </div>
          </div>
        )}

        {/* Animated Dots */}
        <div className="loading-dots">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </div>

      {/* Background Animation */}
      <div className="background-animation">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>
    </div>
  );

  const renderMinimalTheme = () => (
    <div className="loading-screen minimal-theme">
      <div className="loading-container">
        <div className="minimal-spinner">
          <div className="spinner-ring"></div>
        </div>
        <h2 className="minimal-title">{currentMessage}</h2>
        {showProgress && (
          <div className="minimal-progress">
            <div className="minimal-progress-bar">
              <div 
                className="minimal-progress-fill"
                style={{ width: `${displayProgress}%` }}
              />
            </div>
            <span className="minimal-percentage">{Math.round(displayProgress)}%</span>
          </div>
        )}
      </div>
    </div>
  );

  const renderGradientTheme = () => (
    <div className="loading-screen gradient-theme">
      <div className="gradient-background">
        <div className="gradient-overlay"></div>
      </div>
      <div className="loading-container">
        <div className="gradient-logo">
          <div className="gradient-circle">
            <div className="gradient-inner">🗺️</div>
          </div>
        </div>
        <h2 className="gradient-title">{currentMessage}</h2>
        <p className="gradient-subtitle">{subMessage}</p>
        {showProgress && (
          <div className="gradient-progress">
            <div className="gradient-progress-track">
              <div 
                className="gradient-progress-bar"
                style={{ width: `${displayProgress}%` }}
              />
            </div>
            <div className="gradient-percentage">{Math.round(displayProgress)}%</div>
          </div>
        )}
      </div>
    </div>
  );

  const renderParticlesTheme = () => (
    <div className="loading-screen particles-theme">
      <div className="particles-container">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      <div className="loading-container">
        <div className="particles-logo">
          <div className="particles-icon">📍</div>
        </div>
        <h2 className="particles-title">{currentMessage}</h2>
        <p className="particles-subtitle">{subMessage}</p>
        {showProgress && (
          <div className="particles-progress">
            <svg className="progress-circle" width="120" height="120">
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="4"
              />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="url(#progressGradient)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 50}`}
                strokeDashoffset={`${2 * Math.PI * 50 * (1 - displayProgress / 100)}`}
                className="progress-stroke"
              />
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#667eea" />
                  <stop offset="100%" stopColor="#764ba2" />
                </linearGradient>
              </defs>
            </svg>
            <div className="progress-percentage">{Math.round(displayProgress)}%</div>
          </div>
        )}
      </div>
    </div>
  );

  const themeRenderers = {
    modern: renderModernTheme,
    minimal: renderMinimalTheme,
    gradient: renderGradientTheme,
    particles: renderParticlesTheme
  };

  return themeRenderers[theme] ? themeRenderers[theme]() : renderModernTheme();
};

export default MapLoadingScreen;