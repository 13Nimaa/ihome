import React, { useState } from 'react';
import MapWithLiveLoading from './MapWithLiveLoading';

/**
 * Demo component to showcase the parcel loading indicator functionality
 */
const ParcelLoadingDemo = () => {
  const [selectedParcelId, setSelectedParcelId] = useState(null);
  const [selectedParcelData, setSelectedParcelData] = useState(null);

  const handleParcelSelect = (parcel) => {
    console.log('Parcel selected:', parcel);
    setSelectedParcelId(parcel.object_id);
    setSelectedParcelData(parcel);
  };

  const clearSelection = () => {
    setSelectedParcelId(null);
    setSelectedParcelData(null);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      {/* Map with parcel loading */}
      <MapWithLiveLoading
        selectedParcelId={selectedParcelId}
        onParcelSelect={handleParcelSelect}
        showFeedback={true}
        feedbackPosition="top-left"
        overlayPosition="top-right"
        showProgress={true}
        useCompactOverlay={false}
        customLoadingMessage="Loading map data..."
      />

      {/* Demo Controls */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        right: '20px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderRadius: '12px',
        padding: '16px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        minWidth: '250px',
        zIndex: 1000
      }}>
        <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: '600' }}>
          🗺️ Parcel Loading Demo
        </h3>
        
        <div style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
          Click on any parcel to see the loading indicator in action!
        </div>

        {selectedParcelData && (
          <div style={{
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '8px',
            padding: '12px',
            marginBottom: '12px'
          }}>
            <div style={{ fontWeight: '600', marginBottom: '4px' }}>
              📍 Selected Parcel
            </div>
            <div style={{ fontSize: '12px', color: '#555' }}>
              <div><strong>ID:</strong> {selectedParcelData.object_id}</div>
              <div><strong>Coordinates:</strong> {selectedParcelData.latitude?.toFixed(6)}, {selectedParcelData.longitude?.toFixed(6)}</div>
              {selectedParcelData.area && (
                <div><strong>Area:</strong> {selectedParcelData.area.toFixed(2)} m²</div>
              )}
              {selectedParcelData.nearestFacilities && (
                <div><strong>Facilities:</strong> {selectedParcelData.nearestFacilities.length} nearby</div>
              )}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '8px' }}>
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
              transition: 'background-color 0.2s'
            }}
          >
            Clear Selection
          </button>
        </div>

        <div style={{
          fontSize: '11px',
          color: '#888',
          marginTop: '12px',
          paddingTop: '12px',
          borderTop: '1px solid rgba(0,0,0,0.1)'
        }}>
          <div><strong>Features:</strong></div>
          <div>• Loading indicator on parcel click</div>
          <div>• Blur effect during loading</div>
          <div>• Automatic error handling</div>
          <div>• Progress tracking</div>
        </div>
      </div>

      {/* Instructions Overlay */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(34, 197, 94, 0.95)',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '500',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
        zIndex: 1000,
        textAlign: 'center'
      }}>
        🎯 Click on any parcel to see the loading indicator!
      </div>
    </div>
  );
};

export default ParcelLoadingDemo;