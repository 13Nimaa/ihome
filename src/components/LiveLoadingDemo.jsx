import React, { useState } from 'react';
import MapWithLiveLoading from './MapWithLiveLoading';
import LiveLoadingOverlay, { useLiveLoading, CompactLiveLoadingOverlay } from './LiveLoadingOverlay';
import '../style/LiveLoadingDemo.css';

const LiveLoadingDemo = () => {
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [overlayPosition, setOverlayPosition] = useState('top-right');
  const [showProgress, setShowProgress] = useState(true);
  const [useCompactOverlay, setUseCompactOverlay] = useState(false);
  const [autoHideDelay, setAutoHideDelay] = useState(2000);
  const [customMessage, setCustomMessage] = useState('Loading data');
  const [showDemo, setShowDemo] = useState(false);

  // Demo loading state
  const {
    isLoading: demoLoading,
    featuresLoaded: demoFeatures,
    chunksLoaded: demoChunks,
    totalChunks: demoTotalChunks,
    startLoading: startDemo,
    updateFeatures: updateDemoFeatures,
    updateChunks: updateDemoChunks,
    stopLoading: stopDemo,
    addFeatures: addDemoFeatures
  } = useLiveLoading();

  const handleParcelSelect = (parcel) => {
    setSelectedParcel(parcel);
    console.log('Selected parcel:', parcel);
  };

  // Simulate loading process
  const runLoadingDemo = async () => {
    setShowDemo(true);
    startDemo("Simulating data load", 1000);
    updateDemoChunks(0, 5);
    
    // Simulate chunk loading
    for (let chunk = 1; chunk <= 5; chunk++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      updateDemoChunks(chunk, 5);
      
      // Simulate features loading within each chunk
      const featuresInChunk = Math.floor(Math.random() * 50) + 20;
      for (let i = 0; i < featuresInChunk; i += 5) {
        await new Promise(resolve => setTimeout(resolve, 100));
        addDemoFeatures(Math.min(5, featuresInChunk - i));
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    stopDemo();
    
    setTimeout(() => setShowDemo(false), 3000);
  };

  return (
    <div className="live-loading-demo">
      {/* Demo Header */}
      <header className="demo-header">
        <div className="header-content">
          <div className="title-section">
            <h1>
              <i className="ri-pulse-line"></i>
              Live Loading Overlay Demo
            </h1>
            <p className="subtitle">
              Real-time progress feedback for GeoJSON data loading with live feature counting
            </p>
          </div>
          
          <div className="header-controls">
            <div className="control-group">
              <label className="control-label">
                <span>Position:</span>
                <select 
                  value={overlayPosition} 
                  onChange={(e) => setOverlayPosition(e.target.value)}
                >
                  <option value="top-right">Top Right</option>
                  <option value="top-center">Top Center</option>
                  <option value="top-left">Top Left</option>
                </select>
              </label>
              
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
                  checked={useCompactOverlay}
                  onChange={(e) => setUseCompactOverlay(e.target.checked)}
                />
                <span>Compact Mode</span>
              </label>
              
              <label className="control-label">
                <span>Auto Hide (ms):</span>
                <input
                  type="number"
                  value={autoHideDelay}
                  onChange={(e) => setAutoHideDelay(Number(e.target.value))}
                  min="500"
                  max="10000"
                  step="500"
                  style={{ width: '80px' }}
                />
              </label>
              
              <label className="control-label">
                <span>Message:</span>
                <input
                  type="text"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  style={{ width: '120px' }}
                />
              </label>
              
              <button 
                className="demo-button"
                onClick={runLoadingDemo}
                disabled={demoLoading}
              >
                <i className="ri-play-line"></i>
                Run Demo
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Demo Overlay */}
      {showDemo && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10000, pointerEvents: 'none' }}>
          {useCompactOverlay ? (
            <CompactLiveLoadingOverlay
              isLoading={demoLoading}
              featuresLoaded={demoFeatures}
              position={overlayPosition}
            />
          ) : (
            <LiveLoadingOverlay
              isLoading={demoLoading}
              featuresLoaded={demoFeatures}
              totalFeatures={null}
              chunksLoaded={demoChunks}
              totalChunks={demoTotalChunks}
              loadingMessage={customMessage}
              position={overlayPosition}
              showProgress={showProgress}
              autoHide={true}
              hideDelay={autoHideDelay}
            />
          )}
        </div>
      )}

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
          </div>
        </div>
      )}

      {/* Map Container */}
      <div className="map-container">
        <MapWithLiveLoading
          selectedParcelId={selectedParcel?.object_id}
          onParcelSelect={handleParcelSelect}
          overlayPosition={overlayPosition}
          showProgress={showProgress}
          useCompactOverlay={useCompactOverlay}
          autoHideDelay={autoHideDelay}
          customLoadingMessage={customMessage}
        />
      </div>

      {/* Feature Showcase */}
      <div className="feature-showcase">
        <div className="showcase-container">
          <h2>Key Features</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-pulse-line"></i>
              </div>
              <h3>Real-time Updates</h3>
              <p>
                Live feature counting that updates as each GeoJSON feature is loaded and parsed,
                providing immediate feedback to users.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-dashboard-3-line"></i>
              </div>
              <h3>Progress Tracking</h3>
              <p>
                Optional progress bar showing completion percentage when total chunk count
                is known, with smooth animations and visual feedback.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-layout-grid-line"></i>
              </div>
              <h3>Flexible Positioning</h3>
              <p>
                Choose from multiple overlay positions (top-right, top-center, top-left)
                to fit your map layout and UI design.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-compasses-2-line"></i>
              </div>
              <h3>Lightweight Design</h3>
              <p>
                Minimal performance impact with optimized CSS animations and efficient
                React rendering for smooth user experience.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-settings-3-line"></i>
              </div>
              <h3>Highly Customizable</h3>
              <p>
                Customize messages, auto-hide delays, progress display, and choose between
                full and compact overlay modes.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-smartphone-line"></i>
              </div>
              <h3>Responsive</h3>
              <p>
                Fully responsive design that adapts to different screen sizes and
                orientations, with mobile-optimized layouts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Usage Examples */}
      <div className="usage-examples">
        <div className="examples-container">
          <h2>Usage Examples</h2>
          
          <div className="examples-grid">
            <div className="example-card">
              <h3>Basic Integration</h3>
              <pre><code>{`<LiveLoadingOverlay
  isLoading={isLoading}
  featuresLoaded={featuresCount}
  loadingMessage="Loading parcels"
  position="top-right"
  showProgress={true}
/>`}</code></pre>
            </div>
            
            <div className="example-card">
              <h3>With Progress Tracking</h3>
              <pre><code>{`<LiveLoadingOverlay
  isLoading={isLoading}
  featuresLoaded={featuresLoaded}
  chunksLoaded={chunksLoaded}
  totalChunks={totalChunks}
  showProgress={true}
  autoHide={true}
  hideDelay={3000}
/>`}</code></pre>
            </div>
            
            <div className="example-card">
              <h3>Using the Hook</h3>
              <pre><code>{`const {
  isLoading,
  featuresLoaded,
  startLoading,
  addFeatures,
  stopLoading
} = useLiveLoading();

// Start loading
startLoading("Loading data");

// Add features as they load
addFeatures(newFeatureCount);

// Stop when done
stopLoading();`}</code></pre>
            </div>
            
            <div className="example-card">
              <h3>Compact Mode</h3>
              <pre><code>{`<CompactLiveLoadingOverlay
  isLoading={isLoading}
  featuresLoaded={featuresLoaded}
  position="top-center"
/>`}</code></pre>
            </div>
          </div>
        </div>
      </div>

      {/* Integration Guide */}
      <div className="integration-guide">
        <div className="guide-container">
          <h2>Integration Guide</h2>
          
          <div className="guide-steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Import Components</h3>
                <p>Import the LiveLoadingOverlay component and optional hook:</p>
                <pre><code>{`import LiveLoadingOverlay, { useLiveLoading } from './components/LiveLoadingOverlay';`}</code></pre>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Add to Your Map</h3>
                <p>Place the overlay component over your map container:</p>
                <pre><code>{`<div style={{ position: 'relative' }}>
  <LiveLoadingOverlay
    isLoading={isLoading}
    featuresLoaded={featuresLoaded}
    position="top-right"
  />
  <YourMapComponent />
</div>`}</code></pre>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Update Progress</h3>
                <p>Update the feature count as data loads:</p>
                <pre><code>{`// When starting to load
setIsLoading(true);

// As features are loaded
setFeaturesLoaded(prev => prev + newFeatures.length);

// When loading completes
setIsLoading(false);`}</code></pre>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Customize Appearance</h3>
                <p>Adjust position, messages, and behavior:</p>
                <pre><code>{`<LiveLoadingOverlay
  position="top-center"
  loadingMessage="Loading map data"
  showProgress={true}
  autoHide={true}
  hideDelay={2000}
/>`}</code></pre>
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
            Lightweight, real-time loading feedback for better user experience
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LiveLoadingDemo;