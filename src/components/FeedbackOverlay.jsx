import React, { useState, useCallback } from 'react';
import axios from 'axios';

const FeedbackOverlay = ({ 
  position = "top-right", 
  onClose,
  selectedParcel = null,
  apiBaseUrl = 'http://127.0.0.1:8000/api'
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [feedbackType, setFeedbackType] = useState('general');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null

  const feedbackTypes = [
    { value: 'general', label: '💬 General Feedback', icon: '💬' },
    { value: 'bug', label: '🐛 Bug Report', icon: '🐛' },
    { value: 'feature', label: '✨ Feature Request', icon: '✨' },
    { value: 'data', label: '📊 Data Issue', icon: '📊' },
    { value: 'performance', label: '⚡ Performance Issue', icon: '⚡' }
  ];

  const getPositionStyles = () => {
    const baseStyles = {
      position: 'absolute',
      zIndex: 10001,
      transition: 'all 0.3s ease-in-out',
    };

    switch (position) {
      case 'top-left':
        return { ...baseStyles, top: '20px', left: '20px' };
      case 'top-center':
        return { ...baseStyles, top: '20px', left: '50%', transform: 'translateX(-50%)' };
      case 'top-right':
      default:
        return { ...baseStyles, top: '20px', right: '20px' };
    }
  };

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    if (!message.trim()) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const feedbackData = {
        type: feedbackType,
        message: message.trim(),
        email: email.trim() || null,
        parcel_id: selectedParcel?.object_id || null,
        parcel_info: selectedParcel ? {
          coordinates: selectedParcel.geometry?.coordinates,
          latitude: selectedParcel.latitude,
          longitude: selectedParcel.longitude
        } : null,
        timestamp: new Date().toISOString(),
        user_agent: navigator.userAgent,
        url: window.location.href
      };

      await axios.post(`${apiBaseUrl}/feedback/`, feedbackData, {
        headers: { 'Content-Type': 'application/json' },
        timeout: 10000
      });

      setSubmitStatus('success');
      setMessage('');
      setEmail('');
      
      // Auto-close after success
      setTimeout(() => {
        setIsExpanded(false);
        if (onClose) onClose();
      }, 2000);

    } catch (error) {
      console.error('Feedback submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  }, [feedbackType, message, email, selectedParcel, apiBaseUrl, onClose]);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const selectedTypeInfo = feedbackTypes.find(type => type.value === feedbackType);

  return (
    <div style={getPositionStyles()}>
      {/* Collapsed State - Floating Button */}
      {!isExpanded && (
        <button
          onClick={handleToggle}
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '50px',
            color: 'white',
            padding: '12px 20px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.3s ease',
            transform: 'scale(1)',
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
          }}
        >
          <span>💬</span>
          <span>Feedback</span>
        </button>
      )}

      {/* Expanded State - Feedback Form */}
      {isExpanded && (
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          borderRadius: '16px',
          padding: '24px',
          minWidth: '320px',
          maxWidth: '400px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          border: '1px solid rgba(255,255,255,0.2)',
        }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <h3 style={{
              margin: 0,
              fontSize: '18px',
              fontWeight: '600',
              color: '#333',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span>💬</span>
              Send Feedback
            </h3>
            <button
              onClick={handleToggle}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer',
                color: '#666',
                padding: '4px',
                borderRadius: '4px',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f0f0f0'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              ✕
            </button>
          </div>

          {/* Selected Parcel Info */}
          {selectedParcel && (
            <div style={{
              background: 'rgba(102, 126, 234, 0.1)',
              border: '1px solid rgba(102, 126, 234, 0.2)',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '16px',
              fontSize: '12px',
              color: '#555'
            }}>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>
                📍 Selected Parcel: {selectedParcel.object_id}
              </div>
              <div>
                Coordinates: {selectedParcel.latitude?.toFixed(6)}, {selectedParcel.longitude?.toFixed(6)}
              </div>
            </div>
          )}

          {/* Success/Error Messages */}
          {submitStatus === 'success' && (
            <div style={{
              background: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '16px',
              color: '#059669',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span>✅</span>
              <span>Thank you! Your feedback has been submitted.</span>
            </div>
          )}

          {submitStatus === 'error' && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '16px',
              color: '#dc2626',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span>❌</span>
              <span>Failed to submit feedback. Please try again.</span>
            </div>
          )}

          {/* Feedback Form */}
          <form onSubmit={handleSubmit}>
            {/* Feedback Type Selector */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#333',
                marginBottom: '8px'
              }}>
                Feedback Type
              </label>
              <select
                value={feedbackType}
                onChange={(e) => setFeedbackType(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px',
                  backgroundColor: 'white',
                  cursor: 'pointer'
                }}
              >
                {feedbackTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#333',
                marginBottom: '8px'
              }}>
                Message *
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Tell us about your ${selectedTypeInfo?.label.toLowerCase().replace(/[^\w\s]/gi, '')} ...`}
                required
                rows={4}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px',
                  resize: 'vertical',
                  minHeight: '80px',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            {/* Email (Optional) */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#333',
                marginBottom: '8px'
              }}>
                Email (optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px'
                }}
              />
              <div style={{
                fontSize: '12px',
                color: '#666',
                marginTop: '4px'
              }}>
                Leave your email if you'd like a response
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !message.trim()}
              style={{
                width: '100%',
                background: isSubmitting || !message.trim() 
                  ? '#ccc' 
                  : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                padding: '12px 16px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: isSubmitting || !message.trim() ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              {isSubmitting ? (
                <>
                  <div style={{
                    width: '16px',
                    height: '16px',
                    border: '2px solid transparent',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }} />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>{selectedTypeInfo?.icon}</span>
                  <span>Send Feedback</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}

      {/* CSS Animation for spinner */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default FeedbackOverlay;