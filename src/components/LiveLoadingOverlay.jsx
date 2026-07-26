import React, { useState, useEffect, useRef } from 'react';
import '../style/LiveLoadingOverlay.css';

// Live Loading Overlay Component
const LiveLoadingOverlay = ({ 
  isLoading = false,
  featuresLoaded = 0,
  totalFeatures = null,
  chunksLoaded = 0,
  totalChunks = null,
  loadingMessage = "Loading data",
  position = "top-right", // "top-right", "top-center", "top-left"
  showProgress = true,
  autoHide = true,
  hideDelay = 2000,
  onHide = null
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const hideTimeoutRef = useRef(null);
  const prevFeaturesLoadedRef = useRef(0);
  const [recentlyAdded, setRecentlyAdded] = useState(0);

  // Handle visibility and auto-hide logic
  useEffect(() => {
    if (isLoading) {
      // Show overlay when loading starts
      setShouldRender(true);
      setTimeout(() => setIsVisible(true), 10);
      
      // Clear any existing hide timeout
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }
    } else if (autoHide) {
      // Auto-hide after loading completes
      hideTimeoutRef.current = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          setShouldRender(false);
          if (onHide) onHide();
        }, 300); // Wait for fade-out animation
      }, hideDelay);
    } else {
      // Hide immediately if autoHide is false
      setIsVisible(false);
      setTimeout(() => setShouldRender(false), 300);
    }

    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, [isLoading, autoHide, hideDelay, onHide]);

  // Track recently added features for animation
  useEffect(() => {
    const diff = featuresLoaded - prevFeaturesLoadedRef.current;
    if (diff > 0) {
      setRecentlyAdded(diff);
      // Reset the animation after a short delay
      setTimeout(() => setRecentlyAdded(0), 500);
    }
    prevFeaturesLoadedRef.current = featuresLoaded;
  }, [featuresLoaded]);

  // Don't render if not needed
  if (!shouldRender) return null;

  // Calculate progress percentage
  const progressPercentage = totalFeatures && totalFeatures > 0 
    ? Math.round((featuresLoaded / totalFeatures) * 100)
    : totalChunks && totalChunks > 0 
      ? Math.round((chunksLoaded / totalChunks) * 100)
      : null;

  // Format the loading message
  const formatMessage = () => {
    if (totalFeatures && totalFeatures > 0) {
      return `${loadingMessage}: ${featuresLoaded.toLocaleString()} / ${totalFeatures.toLocaleString()} features`;
    } else if (totalChunks && totalChunks > 0) {
      return `${loadingMessage}: ${chunksLoaded} / ${totalChunks} chunks (${featuresLoaded.toLocaleString()} features)`;
    } else {
      return `${loadingMessage}: ${featuresLoaded.toLocaleString()} features loaded`;
    }
  };

  return (
    <div 
      className={`live-loading-overlay ${position} ${isVisible ? 'visible' : 'hidden'}`}
    >
      <div className="loading-content">
        {/* Loading spinner */}
        <div className="loading-spinner">
          <div className="spinner-ring"></div>
        </div>

        {/* Loading message */}
        <div className="loading-text">
          <span className="loading-message">{formatMessage()}</span>
          {recentlyAdded > 0 && (
            <span className="recently-added">+{recentlyAdded}</span>
          )}
        </div>

        {/* Progress bar (if enabled and we have total) */}
        {showProgress && progressPercentage !== null && (
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <span className="progress-text">{progressPercentage}%</span>
          </div>
        )}

        {/* Loading dots animation */}
        <div className="loading-dots">
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
      </div>
    </div>
  );
};

// Hook for easy integration with existing components
const useLiveLoading = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [featuresLoaded, setFeaturesLoaded] = useState(0);
  const [totalFeatures, setTotalFeatures] = useState(null);
  const [chunksLoaded, setChunksLoaded] = useState(0);
  const [totalChunks, setTotalChunks] = useState(null);
  const [loadingMessage, setLoadingMessage] = useState("Loading data");

  const startLoading = (message = "Loading data", total = null) => {
    setIsLoading(true);
    setFeaturesLoaded(0);
    setTotalFeatures(total);
    setChunksLoaded(0);
    setTotalChunks(null);
    setLoadingMessage(message);
  };

  const updateFeatures = (loaded, total = null) => {
    setFeaturesLoaded(loaded);
    if (total !== null) setTotalFeatures(total);
  };

  const addFeatures = (count) => {
    setFeaturesLoaded(prev => prev + count);
  };

  const updateChunks = (loaded, total = null) => {
    setChunksLoaded(loaded);
    if (total !== null) setTotalChunks(total);
  };

  const stopLoading = () => {
    setIsLoading(false);
  };

  const reset = () => {
    setIsLoading(false);
    setFeaturesLoaded(0);
    setTotalFeatures(null);
    setChunksLoaded(0);
    setTotalChunks(null);
    setLoadingMessage("Loading data");
  };

  return {
    isLoading,
    featuresLoaded,
    totalFeatures,
    chunksLoaded,
    totalChunks,
    loadingMessage,
    startLoading,
    updateFeatures,
    addFeatures,
    updateChunks,
    stopLoading,
    reset,
    setLoadingMessage
  };
};

// Compact version for minimal UI
const CompactLiveLoadingOverlay = ({ 
  isLoading = false,
  featuresLoaded = 0,
  position = "top-right"
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(isLoading);
  }, [isLoading]);

  if (!isVisible) return null;

  return (
    <div className={`compact-loading-overlay ${position}`}>
      <div className="compact-spinner"></div>
      <span className="compact-text">{featuresLoaded.toLocaleString()}</span>
    </div>
  );
};

export default LiveLoadingOverlay;
export { useLiveLoading, CompactLiveLoadingOverlay };