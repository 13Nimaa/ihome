import React, { useState, useCallback } from 'react';
import EnhancedChunkedMapLoader from './EnhancedChunkedMapLoader';
import '../style/EnhancedMapDemo.css';

const EnhancedMapDemo = () => {
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [mapStats, setMapStats] = useState(null);
  const [showDebugInfo, setShowDebugInfo] = useState(false);
  const [showProgress, setShowProgress] = useState(true);
  const [maxConcurrentChunks, setMaxConcurrentChunks] = useState(6);

  const handleParcelSelect = useCallback((parcel) => {
    setSelectedParcel(parcel);
    console.log('Selected parcel:', parcel);
  }, []);

  const handleStatsUpdate = useCallback((stats) => {
    setMapStats(stats);
  }, []);

  return (
    <div className="enhanced-map-demo">
      {/* Demo Header */}
      <header className="demo-header">
        <div className="header-content">
          <div className="title-section">
            <h1>
              <i className="ri-map-2-line"></i>
              Enhanced Chunked Map Loader
            </h1>
            <p className="subtitle">
              High-performance map with smart chunking, visual loading feedback, and optimized UX
            </p>
          </div>
          
          <div className="header-controls">
            <div className="control-group">
              <label className="control-label">
                <input
                  type="checkbox"
                  checked={showProgress}
                  onChange={(e) => setShowProgress(e.target.checked)}
                />
                <span>Show Progress</span>
              </label>
              
              <label className="control-label">
                <input
                  type="checkbox"
                  checked={showDebugInfo}
                  onChange={(e) => setShowDebugInfo(e.target.checked)}
                />
                <span>Debug Info</span>
              </label>
              
              <div className="control-label">
                <span>Concurrent Chunks:</span>
                <select 
                  value={maxConcurrentChunks} 
                  onChange={(e) => setMaxConcurrentChunks(Number(e.target.value))}
                >
                  <option value={2}>2</option>
                  <option value={4}>4</option>
                  <option value={6}>6</option>
                  <option value={8}>8</option>
                </select>
              </div>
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
            <button 
              className="close-button" 
              onClick={() => setSelectedParcel(null)}
            >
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

      {/* Performance Stats */}
      {mapStats && (
        <div className="performance-stats-panel">
          <h4>
            <i className="ri-dashboard-line"></i>
            Performance Metrics
          </h4>
          
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{mapStats.loadedChunks}</div>
              <div className="stat-label">Loaded Chunks</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{mapStats.loadingChunks}</div>
              <div className="stat-label">Loading</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{mapStats.cachedChunks}</div>
              <div className="stat-label">Cached</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-value">{mapStats.avgLoadingTime}ms</div>
              <div className="stat-label">Avg Load Time</div>
            </div>
          </div>
        </div>
      )}

      {/* Map Container */}
      <div className="map-container">
        <EnhancedChunkedMapLoader
          selectedParcelId={selectedParcel?.object_id}
          onParcelSelect={handleParcelSelect}
          showProgress={showProgress}
          showDebugInfo={showDebugInfo}
          maxConcurrentChunks={maxConcurrentChunks}
          onStatsUpdate={handleStatsUpdate}
        />
      </div>

      {/* Feature Highlights */}
      <div className="feature-highlights">
        <div className="highlight-container">
          <h2>Enhanced Features</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-eye-line"></i>
              </div>
              <h3>Visual Loading Feedback</h3>
              <p>
                Each chunk shows a clear loading indicator with animated overlays, 
                progress tracking, and duration-based visual cues.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-speed-line"></i>
              </div>
              <h3>Smart Performance</h3>
              <p>
                Optimized chunk sizing, intelligent preloading, retry logic, 
                and Web Worker support for smooth performance.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-refresh-line"></i>
              </div>
              <h3>Robust Error Handling</h3>
              <p>
                Automatic retry with exponential backoff, graceful error recovery, 
                and clear user feedback for any issues.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-dashboard-line"></i>
              </div>
              <h3>Real-time Monitoring</h3>
              <p>
                Live performance metrics, loading statistics, and debug information 
                to track map performance in real-time.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-database-2-line"></i>
              </div>
              <h3>Intelligent Caching</h3>
              <p>
                Advanced caching with TTL, memory management, and cache invalidation 
                for optimal data reuse and performance.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-smartphone-line"></i>
              </div>
              <h3>Responsive Design</h3>
              <p>
                Fully responsive interface with mobile-optimized controls, 
                touch-friendly interactions, and adaptive layouts.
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
                <h3>Navigate the Map</h3>
                <p>
                  Pan and zoom to explore different areas. Watch as chunks load 
                  with visual indicators showing exactly which areas are being loaded.
                </p>
              </div>
            </div>
            
            <div className="instruction-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Monitor Performance</h3>
                <p>
                  Enable debug info to see real-time performance metrics, 
                  loading statistics, and cache efficiency.
                </p>
              </div>
            </div>
            
            <div className="instruction-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Interact with Parcels</h3>
                <p>
                  Click on any parcel to select it and view detailed information. 
                  Selected parcels are highlighted with enhanced visual feedback.
                </p>
              </div>
            </div>
            
            <div className="instruction-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Customize Settings</h3>
                <p>
                  Adjust concurrent chunk loading, toggle progress indicators, 
                  and experiment with different performance settings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="demo-footer">
        <div className="footer-content">
          <p>
            <i className="ri-code-line"></i>
            Enhanced with smart chunking, visual feedback, and performance optimizations.
          </p>
          <p>
            <i className="ri-heart-line"></i>
            Built for smooth, reliable, and responsive map experiences.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default EnhancedMapDemo;