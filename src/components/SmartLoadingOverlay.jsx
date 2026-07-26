import React, { useState, useEffect, useRef, useCallback } from 'react';
import { dataSourceDetector, DATA_SOURCE_TYPES, SOURCE_SPEED } from '../utils/DataSourceDetector';
import '../style/SmartLoadingOverlay.css';

/**
 * Smart Loading Overlay Component
 * Automatically adapts loading behavior based on data source detection
 */
const SmartLoadingOverlay = ({
  // Core props
  isLoading = false,
  loadingIdentifier = null,
  dataSourceOptions = {},
  
  // Display options
  message = null,
  language = 'en',
  position = 'center', // 'center', 'top-right', 'top-center', 'top-left'
  
  // Behavior options
  minDisplayTime = 300, // Minimum time to show overlay (prevents flashing)
  maxDisplayTime = 30000, // Maximum time before auto-hide
  fastSourceThreshold = 200, // Time threshold for "fast" sources
  skipThreshold = 50, // Skip overlay if estimated time is below this
  
  // Animation options
  fadeInDuration = 150,
  fadeOutDuration = 300,
  
  // Callbacks
  onShow = null,
  onHide = null,
  onSourceDetected = null,
  
  // Advanced options
  showProgress = true,
  showSourceInfo = false, // Debug: show detected source info
  preventInteraction = false,
  customStyles = {}
}) => {
  // State management
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [detectedSource, setDetectedSource] = useState(null);
  const [displayMessage, setDisplayMessage] = useState('');
  const [progress, setProgress] = useState(0);
  const [actualStartTime, setActualStartTime] = useState(null);
  
  // Refs for cleanup and timing
  const showTimeoutRef = useRef(null);
  const hideTimeoutRef = useRef(null);
  const progressIntervalRef = useRef(null);
  const minDisplayTimeoutRef = useRef(null);
  
  // Default messages
  const defaultMessages = {
    en: {
      loading: 'Loading...',
      loadingFromCache: 'Loading from cache...',
      loadingFromMemory: 'Loading from memory...',
      loadingFromServer: 'Fetching data from server...',
      loadingFromAPI: 'Loading data...',
      processingData: 'Processing data...',
      almostReady: 'Almost ready...'
    },
    fa: {
      loading: 'در حال بارگذاری...',
      loadingFromCache: 'بارگذاری از حافظه موقت...',
      loadingFromMemory: 'بارگذاری از حافظه...',
      loadingFromServer: 'دریافت اطلاعات از سرور...',
      loadingFromAPI: 'بارگذاری اطلاعات...',
      processingData: 'پردازش اطلاعات...',
      almostReady: 'تقریباً آماده...'
    }
  };

  // Get appropriate message based on source type
  const getMessageForSource = useCallback((sourceType, customMessage) => {
    if (customMessage) return customMessage;
    
    const messages = defaultMessages[language];
    
    switch (sourceType) {
      case DATA_SOURCE_TYPES.MEMORY:
        return messages.loadingFromMemory;
      case DATA_SOURCE_TYPES.CACHE:
      case DATA_SOURCE_TYPES.LOCAL_STORAGE:
      case DATA_SOURCE_TYPES.SESSION_STORAGE:
        return messages.loadingFromCache;
      case DATA_SOURCE_TYPES.API:
        return messages.loadingFromAPI;
      case DATA_SOURCE_TYPES.REMOTE:
        return messages.loadingFromServer;
      case DATA_SOURCE_TYPES.INDEXED_DB:
      case DATA_SOURCE_TYPES.LOCAL_FILE:
        return messages.processingData;
      default:
        return messages.loading;
    }
  }, [language]);

  // Handle loading start
  useEffect(() => {
    if (isLoading && loadingIdentifier) {
      // Detect data source
      const detection = dataSourceDetector.detectSource(loadingIdentifier, dataSourceOptions);
      setDetectedSource(detection);
      setActualStartTime(performance.now());
      
      // Notify parent about source detection
      if (onSourceDetected) {
        onSourceDetected(detection);
      }
      
      console.log('🔍 Smart Loading: Detected source', {
        identifier: loadingIdentifier,
        sourceType: detection.sourceType,
        isLocal: detection.isLocal,
        isFast: detection.isFast,
        estimatedTime: detection.estimatedTime,
        shouldShowLoading: detection.shouldShowLoading
      });
      
      // Determine if we should show the overlay
      const shouldShow = detection.shouldShowLoading && 
                        detection.estimatedTime > skipThreshold;
      
      if (!shouldShow) {
        console.log('⚡ Smart Loading: Skipping overlay for fast source');
        return;
      }
      
      // Set appropriate message
      const sourceMessage = getMessageForSource(detection.sourceType, message);
      setDisplayMessage(sourceMessage);
      
      // Handle different source types
      if (detection.isFast) {
        // For fast sources, show briefly or skip
        if (detection.estimatedTime < fastSourceThreshold) {
          // Very fast - show for minimum time only
          setShouldRender(true);
          showTimeoutRef.current = setTimeout(() => {
            setIsVisible(true);
            if (onShow) onShow(detection);
            
            // Auto-hide after minimum display time
            minDisplayTimeoutRef.current = setTimeout(() => {
              handleHide();
            }, minDisplayTime);
          }, 10);
        } else {
          // Fast but not instant - show normally but with shorter duration
          showNormally(detection, Math.min(detection.estimatedTime * 1.5, 2000));
        }
      } else {
        // Slow sources - show normally
        showNormally(detection, Math.min(detection.estimatedTime, maxDisplayTime));
      }
      
      // Start progress simulation if enabled
      if (showProgress && detection.estimatedTime > 500) {
        startProgressSimulation(detection.estimatedTime);
      }
    }
  }, [isLoading, loadingIdentifier, dataSourceOptions, message, onSourceDetected, getMessageForSource, showProgress, skipThreshold, fastSourceThreshold, minDisplayTime, maxDisplayTime, onShow]);

  // Show overlay normally
  const showNormally = useCallback((detection, maxDuration) => {
    setShouldRender(true);
    showTimeoutRef.current = setTimeout(() => {
      setIsVisible(true);
      if (onShow) onShow(detection);
    }, 10);
    
    // Auto-hide after estimated time or max duration
    hideTimeoutRef.current = setTimeout(() => {
      handleHide();
    }, maxDuration);
  }, [onShow]);

  // Handle hiding the overlay
  const handleHide = useCallback(() => {
    setIsVisible(false);
    
    setTimeout(() => {
      setShouldRender(false);
      setProgress(0);
      if (onHide) onHide(detectedSource);
    }, fadeOutDuration);
  }, [fadeOutDuration, onHide, detectedSource]);

  // Handle loading completion
  useEffect(() => {
    if (!isLoading && loadingIdentifier && actualStartTime) {
      // Record completion metrics
      const actualTime = performance.now() - actualStartTime;
      dataSourceDetector.recordCompletion(loadingIdentifier, {
        success: true,
        actualTime,
        actualSource: detectedSource?.sourceType
      });
      
      console.log('✅ Smart Loading: Completed', {
        identifier: loadingIdentifier,
        actualTime: Math.round(actualTime),
        estimatedTime: detectedSource?.estimatedTime,
        accuracy: detectedSource?.estimatedTime ? 
          Math.round((1 - Math.abs(actualTime - detectedSource.estimatedTime) / detectedSource.estimatedTime) * 100) : 
          'N/A'
      });
      
      // Clear timeouts
      clearAllTimeouts();
      
      // Hide overlay
      if (shouldRender) {
        handleHide();
      }
      
      // Reset state
      setActualStartTime(null);
      setDetectedSource(null);
    }
  }, [isLoading, loadingIdentifier, actualStartTime, detectedSource, shouldRender, handleHide]);

  // Progress simulation
  const startProgressSimulation = useCallback((estimatedTime) => {
    setProgress(0);
    const startTime = performance.now();
    
    progressIntervalRef.current = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const progressPercent = Math.min((elapsed / estimatedTime) * 100, 95);
      setProgress(progressPercent);
      
      // Update message based on progress
      if (progressPercent > 80) {
        setDisplayMessage(defaultMessages[language].almostReady);
      }
      
      if (progressPercent >= 95) {
        clearInterval(progressIntervalRef.current);
      }
    }, 100);
  }, [language]);

  // Clear all timeouts
  const clearAllTimeouts = useCallback(() => {
    if (showTimeoutRef.current) {
      clearTimeout(showTimeoutRef.current);
      showTimeoutRef.current = null;
    }
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    if (minDisplayTimeoutRef.current) {
      clearTimeout(minDisplayTimeoutRef.current);
      minDisplayTimeoutRef.current = null;
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearAllTimeouts();
    };
  }, [clearAllTimeouts]);

  // Don't render if not needed
  if (!shouldRender) return null;

  // Get overlay classes
  const overlayClasses = [
    'smart-loading-overlay',
    position,
    isVisible ? 'visible' : 'hidden',
    language === 'fa' ? 'rtl' : 'ltr',
    preventInteraction ? 'no-interaction' : '',
    detectedSource?.isFast ? 'fast-source' : 'slow-source'
  ].filter(Boolean).join(' ');

  // Get spinner type based on source
  const getSpinnerType = () => {
    if (!detectedSource) return 'default';
    
    if (detectedSource.isLocal) {
      return detectedSource.isFast ? 'pulse' : 'dots';
    }
    return 'spinner';
  };

  return (
    <div 
      className={overlayClasses}
      style={{
        '--fade-in-duration': `${fadeInDuration}ms`,
        '--fade-out-duration': `${fadeOutDuration}ms`,
        ...customStyles
      }}
    >
      {position === 'center' && <div className="loading-backdrop" />}
      
      <div className="loading-content">
        {/* Spinner */}
        <div className={`loading-spinner ${getSpinnerType()}`}>
          {getSpinnerType() === 'pulse' && (
            <div className="pulse-ring"></div>
          )}
          {getSpinnerType() === 'dots' && (
            <div className="dots-container">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
          )}
          {getSpinnerType() === 'spinner' && (
            <>
              <div className="spinner-ring"></div>
              <div className="spinner-ring"></div>
              <div className="spinner-ring"></div>
            </>
          )}
        </div>
        
        {/* Message */}
        <div className="loading-message">
          <span className="message-text">{displayMessage}</span>
        </div>
        
        {/* Progress bar */}
        {showProgress && progress > 0 && (
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="progress-text">{Math.round(progress)}%</span>
          </div>
        )}
        
        {/* Source info (debug) */}
        {showSourceInfo && detectedSource && (
          <div className="source-info">
            <div className="source-type">
              Source: {detectedSource.sourceType}
            </div>
            <div className="source-speed">
              Speed: {detectedSource.speedCategory}
            </div>
            <div className="source-estimated">
              Est: {detectedSource.estimatedTime}ms
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Hook for easy integration
export const useSmartLoading = () => {
  const [loadingStates, setLoadingStates] = useState(new Map());
  
  const startLoading = useCallback((identifier, options = {}) => {
    setLoadingStates(prev => new Map(prev.set(identifier, {
      isLoading: true,
      startTime: performance.now(),
      options
    })));
  }, []);
  
  const stopLoading = useCallback((identifier) => {
    setLoadingStates(prev => {
      const newMap = new Map(prev);
      newMap.delete(identifier);
      return newMap;
    });
  }, []);
  
  const isLoading = useCallback((identifier) => {
    return loadingStates.has(identifier);
  }, [loadingStates]);
  
  const getLoadingState = useCallback((identifier) => {
    return loadingStates.get(identifier) || null;
  }, [loadingStates]);
  
  return {
    loadingStates,
    startLoading,
    stopLoading,
    isLoading,
    getLoadingState
  };
};

export default SmartLoadingOverlay;