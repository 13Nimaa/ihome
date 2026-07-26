import React, { useState, useCallback } from 'react';
import SmartMapWithLoading from './SmartMapWithLoading';
import SmartLoadingOverlay from './SmartLoadingOverlay';
import { useSmartMapLoading } from '../hooks/useSmartMapLoading';
import { dataSourceDetector, DATA_SOURCE_TYPES } from '../utils/DataSourceDetector';
import '../style/SmartLoadingDemo.css';

/**
 * Demo component showcasing the Smart Loading Overlay system
 */
const SmartLoadingDemo = () => {
  // State for demo controls
  const [selectedParcelId, setSelectedParcelId] = useState(null);
  const [language, setLanguage] = useState('en');
  const [overlayPosition, setOverlayPosition] = useState('top-right');
  const [showSourceInfo, setShowSourceInfo] = useState(false);
  const [preventInteraction, setPreventInteraction] = useState(false);
  const [demoMode, setDemoMode] = useState('map'); // 'map', 'overlay', 'comparison'
  
  // Demo loading states
  const [demoLoadingStates, setDemoLoadingStates] = useState({
    memory: false,
    cache: false,
    indexedDB: false,
    api: false,
    remote: false
  });

  // Smart loading hook for demos
  const smartLoading = useSmartMapLoading();

  // Simulate different data source loading scenarios
  const simulateLoading = useCallback(async (sourceType, duration = null) => {
    const identifier = `demo_${sourceType}_${Date.now()}`;
    
    setDemoLoadingStates(prev => ({ ...prev, [sourceType]: true }));
    
    try {
      // Configure different source scenarios
      const sourceConfigs = {
        memory: {
          fromMemory: true,
          dataSize: 1024,
          customMessage: 'Loading from memory...'
        },
        cache: {
          fromCache: true,
          cacheKey: `cache_${identifier}`,
          dataSize: 5120,
          customMessage: 'Loading from cache...'
        },
        indexedDB: {
          fromIndexedDB: true,
          dataSize: 10240,
          customMessage: 'Loading from IndexedDB...'
        },
        api: {
          url: 'http://localhost:8000/api/parcels/',
          dataSize: 51200,
          customMessage: 'Loading from API...'
        },
        remote: {
          url: 'https://api.example.com/data',
          dataSize: 102400,
          customMessage: 'Fetching from remote server...'
        }
      };

      const config = sourceConfigs[sourceType];
      
      // Start smart loading
      await smartLoading.startLoading(identifier, config);
      
      // Simulate actual loading time
      const loadingTime = duration || getSimulatedLoadingTime(sourceType);
      await new Promise(resolve => setTimeout(resolve, loadingTime));
      
      console.log(`✅ Demo loading completed for ${sourceType}`);
      
    } catch (error) {
      console.error(`❌ Demo loading failed for ${sourceType}:`, error);
    } finally {
      setDemoLoadingStates(prev => ({ ...prev, [sourceType]: false }));
    }
  }, [smartLoading]);

  // Get simulated loading times for different sources
  const getSimulatedLoadingTime = (sourceType) => {
    const times = {
      memory: 50,
      cache: 150,
      indexedDB: 400,
      api: 1500,
      remote: 3000
    };
    return times[sourceType] || 1000;
  };

  // Handle parcel selection
  const handleParcelSelect = useCallback((parcel) => {
    setSelectedParcelId(parcel.object_id);
    console.log('Selected parcel:', parcel);
  }, []);

  // Render demo controls
  const renderDemoControls = () => (
    <div className="demo-controls">
      <h3>Smart Loading Demo Controls</h3>
      
      {/* Demo Mode Selection */}
      <div className="control-group">
        <label>Demo Mode:</label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              value="map"
              checked={demoMode === 'map'}
              onChange={(e) => setDemoMode(e.target.value)}
            />
            Interactive Map
          </label>
          <label>
            <input
              type="radio"
              value="overlay"
              checked={demoMode === 'overlay'}
              onChange={(e) => setDemoMode(e.target.value)}
            />
            Overlay Demo
          </label>
          <label>
            <input
              type="radio"
              value="comparison"
              checked={demoMode === 'comparison'}
              onChange={(e) => setDemoMode(e.target.value)}
            />
            Source Comparison
          </label>
        </div>
      </div>

      {/* Language Selection */}
      <div className="control-group">
        <label>Language:</label>
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="en">English</option>
          <option value="fa">فارسی (Persian)</option>
        </select>
      </div>

      {/* Overlay Position */}
      <div className="control-group">
        <label>Overlay Position:</label>
        <select value={overlayPosition} onChange={(e) => setOverlayPosition(e.target.value)}>
          <option value="center">Center</option>
          <option value="top-right">Top Right</option>
          <option value="top-center">Top Center</option>
          <option value="top-left">Top Left</option>
        </select>
      </div>

      {/* Options */}
      <div className="control-group">
        <label>Options:</label>
        <div className="checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={showSourceInfo}
              onChange={(e) => setShowSourceInfo(e.target.checked)}
            />
            Show Source Info (Debug)
          </label>
          <label>
            <input
              type="checkbox"
              checked={preventInteraction}
              onChange={(e) => setPreventInteraction(e.target.checked)}
            />
            Prevent Interaction While Loading
          </label>
        </div>
      </div>

      {/* Performance Stats */}
      <div className="control-group">
        <label>Performance Stats:</label>
        <div className="stats-display">
          <div>Cache Hit Rate: {smartLoading.getCacheStats().hitRate}%</div>
          <div>Active Operations: {smartLoading.isGlobalLoading ? 'Loading...' : 'Idle'}</div>
          <div>Memory Usage: {smartLoading.getCacheStats().size} items</div>
        </div>
      </div>
    </div>
  );

  // Render overlay demo
  const renderOverlayDemo = () => (
    <div className="overlay-demo">
      <h3>Loading Overlay Demonstrations</h3>
      <p>Click the buttons below to simulate loading from different data sources:</p>
      
      <div className="demo-buttons">
        {Object.entries(demoLoadingStates).map(([sourceType, isLoading]) => (
          <button
            key={sourceType}
            className={`demo-button ${isLoading ? 'loading' : ''}`}
            onClick={() => simulateLoading(sourceType)}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : `Load from ${sourceType.charAt(0).toUpperCase() + sourceType.slice(1)}`}
          </button>
        ))}
      </div>

      {/* Show overlay for each loading state */}
      {Object.entries(demoLoadingStates).map(([sourceType, isLoading]) => (
        isLoading && (
          <SmartLoadingOverlay
            key={sourceType}
            isLoading={isLoading}
            loadingIdentifier={`demo_${sourceType}`}
            dataSourceOptions={{
              fromMemory: sourceType === 'memory',
              fromCache: sourceType === 'cache',
              fromIndexedDB: sourceType === 'indexedDB',
              url: sourceType === 'api' ? 'http://localhost:8000/api/parcels/' : 
                   sourceType === 'remote' ? 'https://api.example.com/data' : null
            }}
            language={language}
            position={overlayPosition}
            showProgress={true}
            showSourceInfo={showSourceInfo}
            preventInteraction={preventInteraction}
          />
        )
      ))}
    </div>
  );

  // Render source comparison
  const renderSourceComparison = () => {
    const sources = [
      {
        type: DATA_SOURCE_TYPES.MEMORY,
        name: 'Memory',
        description: 'Data already in JavaScript memory',
        speed: '< 50ms',
        showOverlay: 'Never',
        color: '#2ecc71'
      },
      {
        type: DATA_SOURCE_TYPES.CACHE,
        name: 'Cache',
        description: 'Browser cache or application cache',
        speed: '50-200ms',
        showOverlay: 'Briefly',
        color: '#3498db'
      },
      {
        type: DATA_SOURCE_TYPES.INDEXED_DB,
        name: 'IndexedDB',
        description: 'Browser database storage',
        speed: '200-500ms',
        showOverlay: 'Short duration',
        color: '#9b59b6'
      },
      {
        type: DATA_SOURCE_TYPES.API,
        name: 'API',
        description: 'Local or fast API endpoints',
        speed: '500-2000ms',
        showOverlay: 'Normal duration',
        color: '#f39c12'
      },
      {
        type: DATA_SOURCE_TYPES.REMOTE,
        name: 'Remote Server',
        description: 'External server or slow connection',
        speed: '2000ms+',
        showOverlay: 'Full duration',
        color: '#e74c3c'
      }
    ];

    return (
      <div className="source-comparison">
        <h3>Data Source Comparison</h3>
        <p>The smart loading system automatically detects data sources and adapts the loading overlay behavior:</p>
        
        <div className="comparison-table">
          <div className="table-header">
            <div>Source Type</div>
            <div>Description</div>
            <div>Typical Speed</div>
            <div>Overlay Behavior</div>
            <div>Demo</div>
          </div>
          
          {sources.map((source) => (
            <div key={source.type} className="table-row">
              <div className="source-name" style={{ borderLeft: `4px solid ${source.color}` }}>
                {source.name}
              </div>
              <div className="source-description">
                {source.description}
              </div>
              <div className="source-speed">
                {source.speed}
              </div>
              <div className="overlay-behavior">
                {source.showOverlay}
              </div>
              <div className="demo-action">
                <button
                  className="small-demo-button"
                  onClick={() => simulateLoading(source.type.toLowerCase())}
                  disabled={demoLoadingStates[source.type.toLowerCase()]}
                  style={{ backgroundColor: source.color }}
                >
                  {demoLoadingStates[source.type.toLowerCase()] ? 'Loading...' : 'Test'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="smart-loading-demo">
      <div className="demo-header">
        <h1>Smart Loading Overlay System</h1>
        <p>
          This system automatically detects whether data is coming from local sources (memory, cache, IndexedDB) 
          or remote sources (API, server) and adapts the loading overlay behavior accordingly.
        </p>
      </div>

      <div className="demo-layout">
        {/* Controls Sidebar */}
        <div className="demo-sidebar">
          {renderDemoControls()}
        </div>

        {/* Main Demo Area */}
        <div className="demo-main">
          {demoMode === 'map' && (
            <div className="map-demo">
              <h3>Interactive Map with Smart Loading</h3>
              <div className="map-container">
                <SmartMapWithLoading
                  selectedParcelId={selectedParcelId}
                  onParcelSelect={handleParcelSelect}
                  language={language}
                  showLoadingOverlay={true}
                  overlayPosition={overlayPosition}
                  showSourceInfo={showSourceInfo}
                  preventInteractionWhileLoading={preventInteraction}
                />
              </div>
            </div>
          )}

          {demoMode === 'overlay' && renderOverlayDemo()}
          {demoMode === 'comparison' && renderSourceComparison()}
        </div>
      </div>

      {/* Footer with technical details */}
      <div className="demo-footer">
        <h4>How It Works</h4>
        <div className="technical-details">
          <div className="detail-item">
            <h5>🔍 Source Detection</h5>
            <p>Analyzes URLs, cache keys, and request patterns to determine data source type</p>
          </div>
          <div className="detail-item">
            <h5>⚡ Smart Timing</h5>
            <p>Skips or minimizes overlay for fast local sources, shows full overlay for slow remote sources</p>
          </div>
          <div className="detail-item">
            <h5>📊 Performance Learning</h5>
            <p>Learns from historical performance to improve future predictions</p>
          </div>
          <div className="detail-item">
            <h5>🎨 Adaptive UI</h5>
            <p>Different animations and messages based on detected source type</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartLoadingDemo;