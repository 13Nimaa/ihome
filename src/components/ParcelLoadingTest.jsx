import React, { useState, useEffect } from 'react';
import MapWithLiveLoading from './MapWithLiveLoading';

/**
 * Simple test component to verify parcel loading functionality
 */
const ParcelLoadingTest = () => {
  const [selectedParcelId, setSelectedParcelId] = useState(null);
  const [selectedParcelData, setSelectedParcelData] = useState(null);
  const [testResults, setTestResults] = useState([]);

  const addTestResult = (test, result, details = '') => {
    setTestResults(prev => [...prev, {
      test,
      result,
      details,
      timestamp: new Date().toLocaleTimeString()
    }]);
  };

  const handleParcelSelect = (parcel) => {
    console.log('🎯 Parcel selected in test:', parcel);
    setSelectedParcelId(parcel.object_id);
    setSelectedParcelData(parcel);
    
    addTestResult(
      'Parcel Selection',
      'SUCCESS',
      `Selected parcel ${parcel.object_id} with ${parcel.nearestFacilities ? parcel.nearestFacilities.length : 0} facilities`
    );
  };

  const clearSelection = () => {
    setSelectedParcelId(null);
    setSelectedParcelData(null);
    addTestResult('Clear Selection', 'SUCCESS', 'Selection cleared');
  };

  const runBasicTests = () => {
    addTestResult('Component Mount', 'SUCCESS', 'ParcelLoadingTest component mounted');
    
    // Test CSS loading
    const hasCSS = document.querySelector('style, link[href*="ParcelLoadingIndicator"]');
    addTestResult(
      'CSS Loading',
      hasCSS ? 'SUCCESS' : 'WARNING',
      hasCSS ? 'CSS appears to be loaded' : 'CSS may not be loaded'
    );
    
    // Test Leaflet availability
    addTestResult(
      'Leaflet Availability',
      typeof window.L !== 'undefined' ? 'SUCCESS' : 'ERROR',
      typeof window.L !== 'undefined' ? 'Leaflet is available' : 'Leaflet not found'
    );
  };

  useEffect(() => {
    runBasicTests();
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      {/* Map Component */}
      <MapWithLiveLoading
        selectedParcelId={selectedParcelId}
        onParcelSelect={handleParcelSelect}
        showFeedback={false} // Disable feedback for testing
        showProgress={true}
        useCompactOverlay={false}
        customLoadingMessage="Loading test data..."
      />

      {/* Test Control Panel */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderRadius: '12px',
        padding: '16px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        minWidth: '300px',
        maxWidth: '400px',
        maxHeight: '80vh',
        overflow: 'auto',
        zIndex: 1000
      }}>
        <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: '600' }}>
          🧪 Parcel Loading Test
        </h3>
        
        {/* Current Selection */}
        {selectedParcelData && (
          <div style={{
            background: 'rgba(34, 197, 94, 0.1)',
            border: '1px solid rgba(34, 197, 94, 0.2)',
            borderRadius: '8px',
            padding: '12px',
            marginBottom: '12px'
          }}>
            <div style={{ fontWeight: '600', marginBottom: '4px' }}>
              ✅ Selected Parcel
            </div>
            <div style={{ fontSize: '12px', color: '#555' }}>
              <div><strong>ID:</strong> {selectedParcelData.object_id}</div>
              <div><strong>Coords:</strong> {selectedParcelData.latitude?.toFixed(6)}, {selectedParcelData.longitude?.toFixed(6)}</div>
              {selectedParcelData.area && (
                <div><strong>Area:</strong> {selectedParcelData.area.toFixed(2)} m²</div>
              )}
              {selectedParcelData.nearestFacilities && (
                <div><strong>Facilities:</strong> {selectedParcelData.nearestFacilities.length}</div>
              )}
              {selectedParcelData.loadedAt && (
                <div><strong>Loaded:</strong> {new Date(selectedParcelData.loadedAt).toLocaleTimeString()}</div>
              )}
            </div>
          </div>
        )}

        {/* Test Controls */}
        <div style={{ marginBottom: '16px' }}>
          <button
            onClick={clearSelection}
            disabled={!selectedParcelId}
            style={{
              background: selectedParcelId ? '#ef4444' : '#ccc',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 12px',
              fontSize: '12px',
              cursor: selectedParcelId ? 'pointer' : 'not-allowed',
              marginRight: '8px'
            }}
          >
            Clear Selection
          </button>
          
          <button
            onClick={runBasicTests}
            style={{
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 12px',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            Run Tests
          </button>
        </div>

        {/* Test Results */}
        <div style={{
          maxHeight: '200px',
          overflow: 'auto',
          border: '1px solid #e5e7eb',
          borderRadius: '6px',
          padding: '8px'
        }}>
          <div style={{ fontWeight: '600', marginBottom: '8px', fontSize: '14px' }}>
            Test Results:
          </div>
          {testResults.length === 0 ? (
            <div style={{ fontSize: '12px', color: '#666', fontStyle: 'italic' }}>
              No tests run yet
            </div>
          ) : (
            testResults.slice(-10).reverse().map((result, index) => (
              <div key={index} style={{
                fontSize: '11px',
                marginBottom: '4px',
                padding: '4px 6px',
                borderRadius: '4px',
                background: result.result === 'SUCCESS' ? 'rgba(34, 197, 94, 0.1)' :
                           result.result === 'WARNING' ? 'rgba(251, 191, 36, 0.1)' :
                           'rgba(239, 68, 68, 0.1)'
              }}>
                <div style={{ fontWeight: '600' }}>
                  {result.result === 'SUCCESS' ? '✅' : 
                   result.result === 'WARNING' ? '⚠️' : '❌'} {result.test}
                </div>
                <div style={{ color: '#666' }}>
                  {result.details} ({result.timestamp})
                </div>
              </div>
            ))
          )}
        </div>

        {/* Instructions */}
        <div style={{
          fontSize: '11px',
          color: '#666',
          marginTop: '12px',
          paddingTop: '12px',
          borderTop: '1px solid rgba(0,0,0,0.1)'
        }}>
          <div><strong>Test Instructions:</strong></div>
          <div>1. Click any parcel on the map</div>
          <div>2. Watch for loading indicator</div>
          <div>3. Check test results above</div>
          <div>4. Verify parcel data loads</div>
        </div>
      </div>

      {/* Instructions Banner */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        background: 'rgba(59, 130, 246, 0.95)',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '500',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
        zIndex: 1000
      }}>
        🧪 Testing Mode: Click parcels to test loading indicators
      </div>
    </div>
  );
};

export default ParcelLoadingTest;