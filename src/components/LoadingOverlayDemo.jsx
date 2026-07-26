import React, { useState } from 'react';
import MapWithLoadingOverlay from './MapWithLoadingOverlay';
import MapLoadingOverlay, { EnhancedMapLoadingOverlay, useMapLoading } from './MapLoadingOverlay';
import '../style/LoadingOverlayDemo.css';

const LoadingOverlayDemo = () => {
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [language, setLanguage] = useState('en');
  const [showEnhancedOverlay, setShowEnhancedOverlay] = useState(true);
  const [preventInteraction, setPreventInteraction] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  // Demo loading state
  const {
    isLoading: demoLoading,
    loadingMessage: demoMessage,
    progress: demoProgress,
    currentStep: demoStep,
    startLoading: startDemo,
    updateProgress: updateDemoProgress,
    nextStep: nextDemoStep,
    stopLoading: stopDemo
  } = useMapLoading(false);

  const handleParcelSelect = (parcel) => {
    setSelectedParcel(parcel);
    console.log('Selected parcel:', parcel);
  };

  // Demo messages
  const demoMessages = {
    en: [
      "Initializing demo...",
      "Loading components...",
      "Preparing data...",
      "Setting up interface...",
      "Demo ready!"
    ],
    fa: [
      "راه‌اندازی نمایش...",
      "بارگذاری اجزا...",
      "آماده‌سازی داده‌ها...",
      "تنظیم رابط کاربری...",
      "نمایش آماده است!"
    ]
  };

  const runDemo = async () => {
    setShowDemo(true);
    startDemo(demoMessages[language][0]);
    
    for (let i = 0; i < demoMessages[language].length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      updateDemoProgress((i + 1) / demoMessages[language].length * 100, demoMessages[language][i]);
      if (i < demoMessages[language].length - 1) {
        nextDemoStep(demoMessages[language][i + 1]);
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    stopDemo();
    setShowDemo(false);
  };

  return (
    <div className="loading-overlay-demo">
      {/* Demo Header */}
      <header className="demo-header">
        <div className="header-content">
          <div className="title-section">
            <h1>
              <i className="ri-loader-4-line"></i>
              Map Loading Overlay Demo
            </h1>
            <p className="subtitle">
              Elegant loading feedback for map data fetching with Persian and English support
            </p>
          </div>
          
          <div className="header-controls">
            <div className="control-group">
              <label className="control-label">
                <span>Language:</span>
                <select 
                  value={language} 
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option value="en">English</option>
                  <option value="fa">فارسی (Persian)</option>
                </select>
              </label>
              
              <label className="control-label">
                <input
                  type="checkbox"
                  checked={showEnhancedOverlay}
                  onChange={(e) => setShowEnhancedOverlay(e.target.checked)}
                />
                <span>Enhanced Overlay</span>
              </label>
              
              <label className="control-label">
                <input
                  type="checkbox"
                  checked={preventInteraction}
                  onChange={(e) => setPreventInteraction(e.target.checked)}
                />
                <span>Prevent Interaction</span>
              </label>
              
              <button 
                className="demo-button"
                onClick={runDemo}
                disabled={demoLoading}
              >
                <i className="ri-play-line"></i>
                {language === 'fa' ? 'اجرای نمایش' : 'Run Demo'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Demo Overlay */}
      {showDemo && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10000 }}>
          {showEnhancedOverlay ? (
            <EnhancedMapLoadingOverlay
              isLoading={demoLoading}
              message={demoMessage}
              language={language}
              progress={demoProgress}
              showProgress={true}
              showSpinner={true}
              preventInteraction={true}
              fadeAnimation={true}
              loadingSteps={demoMessages[language]}
              currentStep={demoStep}
              showCancel={true}
              onCancel={() => {
                stopDemo();
                setShowDemo(false);
              }}
            />
          ) : (
            <MapLoadingOverlay
              isLoading={demoLoading}
              message={demoMessage}
              language={language}
              showSpinner={true}
              preventInteraction={true}
              fadeAnimation={true}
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
              {language === 'fa' ? 'قطعه انتخاب شده' : 'Selected Parcel'}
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
              <span className="label">
                {language === 'fa' ? 'شناسه:' : 'ID:'}
              </span>
              <span className="value">{selectedParcel.object_id}</span>
            </div>
            
            <div className="detail-row">
              <span className="label">
                {language === 'fa' ? 'مساحت:' : 'Area:'}
              </span>
              <span className="value">
                {selectedParcel.area ? `${selectedParcel.area.toFixed(2)} sq.m` : 'N/A'}
              </span>
            </div>
            
            <div className="detail-row">
              <span className="label">
                {language === 'fa' ? 'محیط:' : 'Perimeter:'}
              </span>
              <span className="value">
                {selectedParcel.perimeter ? `${selectedParcel.perimeter.toFixed(2)} m` : 'N/A'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Map Container */}
      <div className="map-container">
        <MapWithLoadingOverlay
          selectedParcelId={selectedParcel?.object_id}
          onParcelSelect={handleParcelSelect}
          language={language}
          showEnhancedOverlay={showEnhancedOverlay}
          preventInteractionWhileLoading={preventInteraction}
        />
      </div>

      {/* Feature Showcase */}
      <div className="feature-showcase">
        <div className="showcase-container">
          <h2>{language === 'fa' ? 'ویژگی‌های کلیدی' : 'Key Features'}</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-global-line"></i>
              </div>
              <h3>{language === 'fa' ? 'پشتیبانی چندزبانه' : 'Multi-language Support'}</h3>
              <p>
                {language === 'fa' 
                  ? 'پشتیبانی کامل از زبان‌های فارسی و انگلیسی با پیام‌های مناسب هر زبان'
                  : 'Full support for Persian and English languages with appropriate messages for each language'
                }
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-eye-line"></i>
              </div>
              <h3>{language === 'fa' ? 'بازخورد بصری شفاف' : 'Clear Visual Feedback'}</h3>
              <p>
                {language === 'fa'
                  ? 'نمایش واضح وضعیت بارگذاری با انیمیشن‌های زیبا و پیام‌های مفهوم'
                  : 'Clear loading status display with beautiful animations and understandable messages'
                }
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-settings-3-line"></i>
              </div>
              <h3>{language === 'fa' ? 'قابلیت تنظیم بالا' : 'Highly Customizable'}</h3>
              <p>
                {language === 'fa'
                  ? 'امکان تنظیم پیام‌ها، انیمیشن‌ها و رفتار بر اساس نیازهای پروژه'
                  : 'Ability to customize messages, animations, and behavior based on project needs'
                }
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-smartphone-line"></i>
              </div>
              <h3>{language === 'fa' ? 'طراحی ریسپانسیو' : 'Responsive Design'}</h3>
              <p>
                {language === 'fa'
                  ? 'سازگاری کامل با انواع دستگاه‌ها و اندازه‌های صفحه مختلف'
                  : 'Full compatibility with various devices and different screen sizes'
                }
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-speed-line"></i>
              </div>
              <h3>{language === 'fa' ? 'عملکرد بهینه' : 'Optimized Performance'}</h3>
              <p>
                {language === 'fa'
                  ? 'انیمیشن‌های روان و عملکرد بهینه حتی در دستگاه‌های ضعیف‌تر'
                  : 'Smooth animations and optimized performance even on weaker devices'
                }
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="ri-accessibility-line"></i>
              </div>
              <h3>{language === 'fa' ? 'دسترسی‌پذیری' : 'Accessibility'}</h3>
              <p>
                {language === 'fa'
                  ? 'پشتیبانی از استانداردهای دسترسی‌پذیری و حالت کنتراست بالا'
                  : 'Support for accessibility standards and high contrast mode'
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Usage Examples */}
      <div className="usage-examples">
        <div className="examples-container">
          <h2>{language === 'fa' ? 'نحوه استفاده' : 'Usage Examples'}</h2>
          
          <div className="examples-grid">
            <div className="example-card">
              <h3>{language === 'fa' ? 'استفاده ساده' : 'Basic Usage'}</h3>
              <pre><code>{`<MapLoadingOverlay
  isLoading={isLoading}
  message="${language === 'fa' ? 'در حال بارگذاری...' : 'Loading...'}"
  language="${language}"
  showSpinner={true}
/>`}</code></pre>
            </div>
            
            <div className="example-card">
              <h3>{language === 'fa' ? 'استفاده پیشرفته' : 'Enhanced Usage'}</h3>
              <pre><code>{`<EnhancedMapLoadingOverlay
  isLoading={isLoading}
  message={loadingMessage}
  language="${language}"
  progress={progress}
  showProgress={true}
  loadingSteps={steps}
  currentStep={currentStep}
/>`}</code></pre>
            </div>
            
            <div className="example-card">
              <h3>{language === 'fa' ? 'استفاده از Hook' : 'Using Hook'}</h3>
              <pre><code>{`const {
  isLoading,
  startLoading,
  updateProgress,
  stopLoading
} = useMapLoading();`}</code></pre>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="demo-footer">
        <div className="footer-content">
          <p>
            <i className="ri-code-line"></i>
            {language === 'fa' 
              ? 'ساخته شده با React و CSS مدرن برای تجربه کاربری بهتر'
              : 'Built with React and modern CSS for better user experience'
            }
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LoadingOverlayDemo;