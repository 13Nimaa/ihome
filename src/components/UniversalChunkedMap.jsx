import React, { useState, useEffect, useCallback, useMemo } from 'react';
import ChunkedMapLoader from './ChunkedMapLoader';
import ArcGISChunkedMapLoader from './ArcGISChunkedMapLoader';
import HighPerformanceMap from './HighPerformanceMap';
import '../style/UniversalChunkedMap.css';

// Map provider detection and configuration
const MAP_PROVIDERS = {
  LEAFLET: 'leaflet',
  ARCGIS: 'arcgis',
  AUTO: 'auto'
};

const PROVIDER_CONFIGS = {
  [MAP_PROVIDERS.LEAFLET]: {
    name: 'Leaflet',
    description: 'Lightweight, fast rendering with Canvas optimization',
    icon: 'ri-map-2-line',
    pros: ['Fast rendering', 'Lightweight', 'Good for large datasets'],
    cons: ['Limited 3D support', 'Basic styling options']
  },
  [MAP_PROVIDERS.ARCGIS]: {
    name: 'ArcGIS JS API',
    description: 'Enterprise-grade with advanced GIS capabilities',
    icon: 'ri-global-line',
    pros: ['Advanced GIS features', 'Professional styling', '3D support'],
    cons: ['Larger bundle size', 'More complex']
  }
};

// Provider detection utility
const detectOptimalProvider = () => {
  // Check for mobile devices
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  
  // Check for low-end devices
  const isLowEnd = navigator.hardwareConcurrency <= 2 || navigator.deviceMemory <= 2;
  
  // Check for slow connection
  const isSlowConnection = navigator.connection && 
    (navigator.connection.effectiveType === 'slow-2g' || 
     navigator.connection.effectiveType === '2g' ||
     navigator.connection.effectiveType === '3g');
  
  // Prefer Leaflet for mobile, low-end devices, or slow connections
  if (isMobile || isLowEnd || isSlowConnection) {
    return MAP_PROVIDERS.LEAFLET;
  }
  
  // Default to ArcGIS for desktop with good specs
  return MAP_PROVIDERS.ARCGIS;
};

// Provider selector component
const ProviderSelector = ({ currentProvider, onProviderChange, autoDetected }) => {
  const [showDetails, setShowDetails] = useState(false);
  
  return (
    <div className="provider-selector">
      <div className="selector-header">
        <h3>
          <i className="ri-settings-3-line"></i>
          Map Provider
        </h3>
        <button 
          className="details-toggle"
          onClick={() => setShowDetails(!showDetails)}
        >
          <i className={`ri-${showDetails ? 'eye-off' : 'eye'}-line`}></i>
          {showDetails ? 'Hide' : 'Show'} Details
        </button>
      </div>
      
      <div className="provider-options">
        <div className="provider-option">
          <label className="provider-label">
            <input
              type="radio"
              name="provider"
              value={MAP_PROVIDERS.AUTO}
              checked={currentProvider === MAP_PROVIDERS.AUTO}
              onChange={(e) => onProviderChange(e.target.value)}
            />
            <div className="provider-info">
              <div className="provider-name">
                <i className="ri-cpu-line"></i>
                Auto-Detect
                {autoDetected && (
                  <span className="auto-badge">Recommended: {PROVIDER_CONFIGS[autoDetected].name}</span>
                )}
              </div>
              <div className="provider-description">
                Automatically choose the best provider based on device capabilities
              </div>
            </div>
          </label>
        </div>
        
        {Object.entries(PROVIDER_CONFIGS).map(([key, config]) => (
          <div key={key} className="provider-option">
            <label className="provider-label">
              <input
                type="radio"
                name="provider"
                value={key}
                checked={currentProvider === key}
                onChange={(e) => onProviderChange(e.target.value)}
              />
              <div className="provider-info">
                <div className="provider-name">
                  <i className={config.icon}></i>
                  {config.name}
                </div>
                <div className="provider-description">
                  {config.description}
                </div>
                
                {showDetails && (
                  <div className="provider-details">
                    <div className="pros-cons">
                      <div className="pros">
                        <strong>Pros:</strong>
                        <ul>
                          {config.pros.map((pro, index) => (
                            <li key={index}>{pro}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="cons">
                        <strong>Cons:</strong>
                        <ul>
                          {config.cons.map((con, index) => (
                            <li key={index}>{con}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

// Performance monitor component
const PerformanceMonitor = ({ provider, stats }) => {
  const [metrics, setMetrics] = useState({
    fps: 0,
    memoryUsage: 0,
    loadTime: 0,
    renderTime: 0
  });
  
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    
    const measureFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        setMetrics(prev => ({
          ...prev,
          fps: Math.round(frameCount * 1000 / (currentTime - lastTime))
        }));
        
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(measureFPS);
    };
    
    measureFPS();
    
    // Memory usage monitoring
    const memoryInterval = setInterval(() => {
      if (performance.memory) {
        setMetrics(prev => ({
          ...prev,
          memoryUsage: Math.round(performance.memory.usedJSHeapSize / 1024 / 1024)
        }));
      }
    }, 2000);
    
    return () => {
      clearInterval(memoryInterval);
    };
  }, []);
  
  return (
    <div className="performance-monitor">
      <h4>
        <i className="ri-dashboard-line"></i>
        Performance Monitor
      </h4>
      
      <div className="metrics-grid">
        <div className="metric">
          <div className="metric-value">{metrics.fps}</div>
          <div className="metric-label">FPS</div>
        </div>
        
        <div className="metric">
          <div className="metric-value">{metrics.memoryUsage}</div>
          <div className="metric-label">Memory (MB)</div>
        </div>
        
        <div className="metric">
          <div className="metric-value">{stats?.loadedChunks || 0}</div>
          <div className="metric-label">Chunks</div>
        </div>
        
        <div className="metric">
          <div className="metric-value">{stats?.totalGraphics || stats?.loaded || 0}</div>
          <div className="metric-label">Features</div>
        </div>
      </div>
      
      <div className="provider-status">
        <span className="status-label">Provider:</span>
        <span className="status-value">{PROVIDER_CONFIGS[provider]?.name || provider}</span>
      </div>
    </div>
  );
};

// Main universal chunked map component
const UniversalChunkedMap = ({
  selectedParcelId,
  onParcelSelect,
  showProviderSelector = true,
  showPerformanceMonitor = false,
  showProgress = true,
  showDebugInfo = false,
  initialProvider = MAP_PROVIDERS.AUTO,
  mapConfig = {}
}) => {
  // State management
  const [currentProvider, setCurrentProvider] = useState(initialProvider);
  const [actualProvider, setActualProvider] = useState(null);
  const [mapStats, setMapStats] = useState(null);
  const [error, setError] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);
  
  // Auto-detected optimal provider
  const autoDetectedProvider = useMemo(() => {
    return detectOptimalProvider();
  }, []);
  
  // Resolve actual provider to use
  const resolvedProvider = useMemo(() => {
    if (currentProvider === MAP_PROVIDERS.AUTO) {
      return autoDetectedProvider;
    }
    return currentProvider;
  }, [currentProvider, autoDetectedProvider]);
  
  // Update actual provider when resolved provider changes
  useEffect(() => {
    setActualProvider(resolvedProvider);
    setIsInitializing(false);
  }, [resolvedProvider]);
  
  // Handle provider change
  const handleProviderChange = useCallback((newProvider) => {
    setCurrentProvider(newProvider);
    setError(null);
    setIsInitializing(true);
  }, []);
  
  // Handle map stats update (for performance monitoring)
  const handleStatsUpdate = useCallback((stats) => {
    setMapStats(stats);
  }, []);
  
  // Render the appropriate map component
  const renderMapComponent = () => {
    if (isInitializing) {
      return (
        <div className="map-initializing">
          <div className="initializing-content">
            <div className="loading-spinner"></div>
            <h3>Initializing Map</h3>
            <p>Setting up {PROVIDER_CONFIGS[resolvedProvider]?.name}...</p>
          </div>
        </div>
      );
    }
    
    if (error) {
      return (
        <div className="map-error">
          <div className="error-content">
            <i className="ri-error-warning-line"></i>
            <h3>Map Initialization Failed</h3>
            <p>{error}</p>
            <button 
              className="retry-button"
              onClick={() => {
                setError(null);
                setIsInitializing(true);
              }}
            >
              <i className="ri-refresh-line"></i>
              Retry
            </button>
          </div>
        </div>
      );
    }
    
    const commonProps = {
      selectedParcelId,
      onParcelSelect,
      showProgress,
      showDebugInfo,
      onStatsUpdate: handleStatsUpdate,
      ...mapConfig
    };
    
    try {
      switch (actualProvider) {
        case MAP_PROVIDERS.LEAFLET:
          return (
            <ChunkedMapLoader
              {...commonProps}
              key="leaflet-map" // Force remount on provider change
            />
          );
          
        case MAP_PROVIDERS.ARCGIS:
          return (
            <ArcGISChunkedMapLoader
              {...commonProps}
              key="arcgis-map" // Force remount on provider change
            />
          );
          
        default:
          throw new Error(`Unknown map provider: ${actualProvider}`);
      }
    } catch (err) {
      console.error('Error rendering map component:', err);
      setError(err.message);
      return null;
    }
  };
  
  return (
    <div className="universal-chunked-map">
      {showProviderSelector && (
        <div className="map-controls">
          <ProviderSelector
            currentProvider={currentProvider}
            onProviderChange={handleProviderChange}
            autoDetected={autoDetectedProvider}
          />
        </div>
      )}
      
      <div className="map-content">
        {renderMapComponent()}
      </div>
      
      {showPerformanceMonitor && actualProvider && (
        <div className="performance-panel">
          <PerformanceMonitor
            provider={actualProvider}
            stats={mapStats}
          />
        </div>
      )}
      
      {/* Device info for debugging */}
      {showDebugInfo && (
        <div className="device-info">
          <h4>Device Information</h4>
          <div className="device-stats">
            <div>Hardware Concurrency: {navigator.hardwareConcurrency || 'Unknown'}</div>
            <div>Device Memory: {navigator.deviceMemory || 'Unknown'} GB</div>
            <div>Connection: {navigator.connection?.effectiveType || 'Unknown'}</div>
            <div>User Agent: {navigator.userAgent.substring(0, 50)}...</div>
            <div>Auto-Detected Provider: {PROVIDER_CONFIGS[autoDetectedProvider]?.name}</div>
            <div>Current Provider: {PROVIDER_CONFIGS[actualProvider]?.name}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UniversalChunkedMap;
export { MAP_PROVIDERS, PROVIDER_CONFIGS };