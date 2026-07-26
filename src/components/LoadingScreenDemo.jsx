import React, { useState } from 'react';
import MapWithLiveLoading from './MapWithLiveLoading';
import MapLoadingScreen from './MapLoadingScreen';

/**
 * Demo component to showcase different loading screen themes
 */
const LoadingScreenDemo = () => {
  const [selectedTheme, setSelectedTheme] = useState('modern');
  const [showDemo, setShowDemo] = useState(false);
  const [demoProgress, setDemoProgress] = useState(0);
  const [selectedParcelId, setSelectedParcelId] = useState(null);

  const themes = [
    { 
      value: 'modern', 
      label: 'Modern', 
      description: 'Glassmorphism with floating animations',
      preview: '🎨'
    },
    { 
      value: 'minimal', 
      label: 'Minimal', 
      description: 'Clean and simple design',
      preview: '⚪'
    },
    { 
      value: 'gradient', 
      label: 'Gradient', 
      description: 'Colorful animated gradients',
      preview: '🌈'
    },
    { 
      value: 'particles', 
      label: 'Particles', 
      description: 'Floating particles with circular progress',
      preview: '✨'
    }
  ];

  const handleParcelSelect = (parcel) => {
    setSelectedParcelId(parcel.object_id);
  };

  const startDemo = () => {
    setShowDemo(true);
    setDemoProgress(0);
    
    // Simulate progress
    const interval = setInterval(() => {
      setDemoProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowDemo(false), 1000);
          return 100;
        }
        return prev + 2;
      });
    }, 100);
  };

  const resetDemo = () => {
    setShowDemo(false);
    setDemoProgress(0);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      {/* Demo Loading Screen */}
      {showDemo && (
        <MapLoadingScreen
          isLoading={showDemo}
          progress={demoProgress}
          message="Demonstrating loading screen..."
          subMessage="Watch the beautiful animations"
          theme={selectedTheme}
          showProgress={true}
          onComplete={() => setShowDemo(false)}
        />
      )}

      {/* Main Map */}
      <MapWithLiveLoading
        selectedParcelId={selectedParcelId}
        onParcelSelect={handleParcelSelect}
        showLoadingScreen={false} // Disable auto loading for demo
        showFeedback={false}
        showProgress={true}
      />

      {/* Demo Control Panel */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        minWidth: '320px',
        maxWidth: '400px',
        zIndex: 1000
      }}>
        <h3 style={{ 
          margin: '0 0 16px 0', 
          fontSize: '18px', 
          fontWeight: '600',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          🎭 Loading Screen Demo
        </h3>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: '#333',
            marginBottom: '12px'
          }}>
            Choose Theme:
          </label>
          
          <div style={{ display: 'grid', gap: '8px' }}>
            {themes.map(theme => (
              <div
                key={theme.value}
                onClick={() => setSelectedTheme(theme.value)}
                style={{
                  padding: '12px 16px',
                  border: `2px solid ${selectedTheme === theme.value ? '#667eea' : '#e5e7eb'}`,
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  background: selectedTheme === theme.value ? 'rgba(102, 126, 234, 0.1)' : 'white',
                  transform: selectedTheme === theme.value ? 'scale(1.02)' : 'scale(1)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '20px' }}>{theme.preview}</span>
                  <div>
                    <div style={{ 
                      fontWeight: '600', 
                      fontSize: '14px',
                      color: selectedTheme === theme.value ? '#667eea' : '#333'
                    }}>
                      {theme.label}
                    </div>
                    <div style={{ 
                      fontSize: '12px', 
                      color: '#666',
                      marginTop: '2px'
                    }}>
                      {theme.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Demo Controls */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <button
            onClick={startDemo}
            disabled={showDemo}
            style={{
              flex: 1,
              background: showDemo ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: showDemo ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              transform: showDemo ? 'scale(1)' : 'scale(1)',
            }}
            onMouseEnter={(e) => {
              if (!showDemo) {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (!showDemo) {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = 'none';
              }
            }}
          >
            {showDemo ? 'Loading...' : 'Start Demo'}
          </button>
          
          <button
            onClick={resetDemo}
            disabled={!showDemo}
            style={{
              background: showDemo ? '#ef4444' : '#ccc',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: showDemo ? 'pointer' : 'not-allowed',
              transition: 'all 0.3s ease'
            }}
          >
            Stop
          </button>
        </div>

        {/* Progress Display */}
        {showDemo && (
          <div style={{
            background: 'rgba(102, 126, 234, 0.1)',
            border: '1px solid rgba(102, 126, 234, 0.2)',
            borderRadius: '8px',
            padding: '12px',
            marginBottom: '16px'
          }}>
            <div style={{ 
              fontSize: '12px', 
              fontWeight: '600', 
              color: '#667eea',
              marginBottom: '8px'
            }}>
              Demo Progress: {Math.round(demoProgress)}%
            </div>
            <div style={{
              width: '100%',
              height: '4px',
              background: 'rgba(102, 126, 234, 0.2)',
              borderRadius: '2px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${demoProgress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #667eea, #764ba2)',
                borderRadius: '2px',
                transition: 'width 0.1s ease'
              }} />
            </div>
          </div>
        )}

        {/* Theme Features */}
        <div style={{
          fontSize: '11px',
          color: '#666',
          paddingTop: '16px',
          borderTop: '1px solid rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontWeight: '600', marginBottom: '8px' }}>
            ✨ Features:
          </div>
          <div>• 4 beautiful themes</div>
          <div>• Smooth progress animations</div>
          <div>• Responsive design</div>
          <div>• Accessibility support</div>
          <div>• Customizable messages</div>
        </div>
      </div>

      {/* Instructions */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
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
        🎨 Select a theme and click "Start Demo" to see the loading screen
      </div>
    </div>
  );
};

export default LoadingScreenDemo;