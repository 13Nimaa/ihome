import React, { useState, useCallback, useEffect } from 'react';
import UniversalChunkedMap, { MAP_PROVIDERS } from './UniversalChunkedMap';
import '../style/ChunkedMapExample.css';

// Example component demonstrating the chunked map system
const ChunkedMapExample = () => {
  // State for selected parcel and UI controls
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [showProviderSelector, setShowProviderSelector] = useState(true);
  const [showPerformanceMonitor, setShowPerformanceMonitor] = useState(false);
  const [showProgress, setShowProgress] = useState(true);
  const [showDebugInfo, setShowDebugInfo] = useState(false);
  const [mapProvider, setMapProvider] = useState(MAP_PROVIDERS.AUTO);
  const [notifications, setNotifications] = useState([]);

  // Handle parcel selection
  const handleParcelSelect = useCallback((parcel) => {
    setSelectedParcel(parcel);
    
    // Add notification
    const notification = {
      id: Date.now(),
      type: 'info',
      title: 'Parcel Selected',
      message: `Selected parcel ${parcel.object_id} with area ${parcel.area?.toFixed(2) || 'N/A'} sq.m`,
      timestamp: new Date().toLocaleTimeString()
    };
    
    setNotifications(prev => [notification, ...prev.slice(0, 4)]); // Keep last 5 notifications
  }, []);

  // Clear selected parcel
  const clearSelection = useCallback(() => {
    setSelectedParcel(null);
  }, []);

  // Remove notification
  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  // Auto-remove notifications after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setNotifications(prev => prev.slice(0, -1));
    }, 5000);

    return () => clearTimeout(timer);
  }, [notifications]);

  return (
    <div className="chunked-map-example">
      {/* Header */}
      <header className="example-header">
        <div className="header-content">
          <div className="title-section">
            <h1>
              <i className="ri-map-2-line"></i>
              Optimized Chunked Map Loader
            </h1>
            <p className="subtitle">
              Advanced geospatial data loading with smart chunk management and UX optimization
            </p>
          </div>
          
          <div className="header-controls">
            <div className="control-group">
              <label className="control-label">
                <input
                  type="checkbox"
                  checked={showProviderSelector}
                  onChange={(e) => setShowProviderSelector(e.target.checked)}
                />
                <span>Provider Selector</span>
              </label>
              
              <label className="control-label">
                <input
                  type="checkbox"
                  checked={showPerformanceMonitor}
                  onChange={(e) => setShowPerformanceMonitor(e.target.checked)}
                />
                <span>Performance Monitor</span>
              </label>
              
              <label className="control-label">
                <input
                  type="checkbox"
                  checked={showProgress}
                  onChange={(e) => setShowProgress(e.target.checked)}
                />
                <span>Progress Indicator</span>
              </label>
              
              <label className="control-label">
                <input
                  type="checkbox"
                  checked={showDebugInfo}
                  onChange={(e) => setShowDebugInfo(e.target.checked)}
                />
                <span>Debug Info</span>
              </label>
            </div>
          </div>
        </div>
      </header>

      {/* Selected Parcel Info */}
      {selectedParcel && (
        <div className="selected-parcel-info">
          <div className="parcel-header">
            <h3>
              <i className="ri-building-line"></i>
              Selected Parcel
            </h3>
            <button className="close-button" onClick={clearSelection}>
              <i className="ri-close-line"></i>
            </button>
          </div>
          
          <div className="parcel-details">
            <div className="detail-row">
              <span className="label">ID:</span>
              <span className="value">{selectedParcel.object_id}</span>
            </div>
            
            <div className="detail-row">
              <span className="label">Area:</span>
              <span className="value">
                {selectedParcel.area ? `${selectedParcel.area.toFixed(2)} sq.m` : 'N/A'}
              </span>
            </div>
            
            <div className="detail-row">
              <span className="label">Perimeter:</span>
              <span className="value">
                {selectedParcel.perimeter ? `${selectedParcel.perimeter.toFixed(2)} m` : 'N/A'}
              </span>
            </div>
            
            <div className="detail-row">
              <span className="label">Floor Count:</span>
              <span className="value">{selectedParcel.floor_count || 'N/A'}</span>
            </div>
            
            <div className="detail-row">
              <span className="label">Land Use:</span>
              <span className="value">{selectedParcel.landuse_type_name || 'N/A'}</span>
            </div>
            
            <div className="detail-row">
              <span className="label">Coordinates:</span>
              <span className="value">
                {selectedParcel.latitude && selectedParcel.longitude
                  ? `${selectedParcel.latitude.toFixed(6)}, ${selectedParcel.longitude.toFixed(6)}`
                  : 'N/A'
                }
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="notifications-container">
          {notifications.map((notification) => (
            <div key={notification.id} className={`notification ${notification.type}`}>
              <div className="notification-content">
                <div className="notification-header">
                  <strong>{notification.title}</strong>
                  <span className="timestamp">{notification.timestamp}</span>
                </div>
                <div className="notification-message">{notification.message}</div>
              </div>
              <button 
                className="notification-close"
                onClick={() => removeNotification(notification.id)}
              >
                <i className="ri-close-line"></i>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Map Container */}
      <div className="map-container">
        <UniversalChunkedMap
          selectedParcelId={selectedParcel?.object_id}
          onParcelSelect={handleParcelSelect}
          showProviderSelector={showProviderSelector}
          showPerformanceMonitor={showPerformanceMonitor}
          showProgress={showProgress}
          showDebugInfo={showDebugInfo}
          initialProvider={mapProvider}
          mapConfig={{
            maxConcurrentChunks: 4,
            basemapType: 'dark-gray-vector' // For ArcGIS
          }}
        />
      </div>

      {/* Feature Highlights */}
      <div className="feature-highlights">
        <div className="highlight-container">
          <h2>Key Features</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-grid-line"></i>
              </div>
              <h3>Smart Chunking</h3>
              <p>
                Divides large datasets into spatial chunks based on viewport and zoom level.
                Only loads visible and nearby chunks for optimal performance.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-loader-4-line"></i>
              </div>
              <h3>Loading Indicators</h3>
              <p>
                Shows semi-transparent overlays with spinners for each chunk being loaded.
                Real-time progress tracking with detailed statistics.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-eye-line"></i>
              </div>
              <h3>Viewport Priority</h3>
              <p>
                Prioritizes loading chunks that intersect with the current viewport.
                Preloads adjacent chunks for smooth panning experience.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-database-2-line"></i>
              </div>
              <h3>Intelligent Caching</h3>
              <p>
                Caches loaded chunks with TTL expiration. Reduces API calls and
                improves performance for revisited areas.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-delete-bin-line"></i>
              </div>
              <h3>Memory Management</h3>
              <p>
                Automatically cleans up chunks that are far from the viewport.
                Prevents memory leaks and maintains smooth performance.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-settings-3-line"></i>
              </div>
              <h3>Multi-Provider</h3>
              <p>
                Supports both Leaflet and ArcGIS JS API with automatic provider
                detection based on device capabilities.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Usage Instructions */}
      <div className="usage-instructions">
        <div className="instructions-container">
          <h2>How to Use</h2>
          
          <div className="instructions-grid">
            <div className="instruction-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Choose Map Provider</h3>
                <p>
                  Select between Leaflet (lightweight) or ArcGIS (feature-rich) or let the system
                  auto-detect the best option based on your device capabilities.
                </p>
              </div>
            </div>
            
            <div className="instruction-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Navigate the Map</h3>
                <p>
                  Pan and zoom to explore different areas. The system will automatically load
                  chunks for visible areas and show loading indicators.
                </p>
              </div>
            </div>
            
            <div className="instruction-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Interact with Parcels</h3>
                <p>
                  Click on any parcel to select it and view detailed information.
                  Selected parcels are highlighted with a different color.
                </p>
              </div>
            </div>
            
            <div className="instruction-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Monitor Performance</h3>
                <p>
                  Enable the performance monitor to track FPS, memory usage, and
                  chunk loading statistics in real-time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="example-footer">
        <div className="footer-content">
          <p>
            <i className="ri-code-line"></i>
            Built with React, Leaflet, ArcGIS JS API, and optimized chunk loading strategies.
          </p>
          <p>
            <i className="ri-github-line"></i>
            Open source implementation for high-performance geospatial applications.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ChunkedMapExample;