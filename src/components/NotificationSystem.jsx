import React, { useState, useEffect, useCallback } from 'react';
import '../style/NotificationSystem.css';

// Notification types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

// Notification context for global access
let notificationManager = null;

// Individual notification component
const Notification = ({ notification, onRemove }) => {
  useEffect(() => {
    if (notification.duration > 0) {
      const timer = setTimeout(() => {
        onRemove(notification.id);
      }, notification.duration);

      return () => clearTimeout(timer);
    }
  }, [notification.id, notification.duration, onRemove]);

  const getIcon = () => {
    switch (notification.type) {
      case NOTIFICATION_TYPES.SUCCESS:
        return '✅';
      case NOTIFICATION_TYPES.ERROR:
        return '❌';
      case NOTIFICATION_TYPES.WARNING:
        return '⚠️';
      case NOTIFICATION_TYPES.INFO:
      default:
        return 'ℹ️';
    }
  };

  return (
    <div 
      className={`notification notification--${notification.type}`}
      onClick={() => onRemove(notification.id)}
    >
      <div className="notification__icon">
        {getIcon()}
      </div>
      <div className="notification__content">
        <div className="notification__message">
          {notification.message}
        </div>
        {notification.description && (
          <div className="notification__description">
            {notification.description}
          </div>
        )}
      </div>
      <button 
        className="notification__close"
        onClick={(e) => {
          e.stopPropagation();
          onRemove(notification.id);
        }}
      >
        ×
      </button>
    </div>
  );
};

// Main notification system component
const NotificationSystem = () => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((message, type = NOTIFICATION_TYPES.INFO, duration = 5000, description = null) => {
    const id = Date.now() + Math.random();
    const notification = {
      id,
      message,
      type,
      duration,
      description,
      timestamp: new Date()
    };

    setNotifications(prev => [...prev, notification]);
    return id;
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  // Set up global notification manager
  useEffect(() => {
    notificationManager = {
      addNotification,
      removeNotification,
      clearAll
    };

    // Clean up on unmount
    return () => {
      notificationManager = null;
    };
  }, [addNotification, removeNotification, clearAll]);

  return (
    <div className="notification-system">
      {notifications.map(notification => (
        <Notification
          key={notification.id}
          notification={notification}
          onRemove={removeNotification}
        />
      ))}
    </div>
  );
};

// Global notification functions
export const showNotification = (message, type = NOTIFICATION_TYPES.INFO, duration = 5000, description = null) => {
  if (notificationManager) {
    return notificationManager.addNotification(message, type, duration, description);
  } else {
    // Fallback to console if notification system is not initialized
    console.log(`[${type.toUpperCase()}] ${message}${description ? ` - ${description}` : ''}`);
    return null;
  }
};

export const showSuccess = (message, duration = 5000, description = null) => {
  return showNotification(message, NOTIFICATION_TYPES.SUCCESS, duration, description);
};

export const showError = (message, duration = 8000, description = null) => {
  return showNotification(message, NOTIFICATION_TYPES.ERROR, duration, description);
};

export const showWarning = (message, duration = 6000, description = null) => {
  return showNotification(message, NOTIFICATION_TYPES.WARNING, duration, description);
};

export const showInfo = (message, duration = 5000, description = null) => {
  return showNotification(message, NOTIFICATION_TYPES.INFO, duration, description);
};

export const clearAllNotifications = () => {
  if (notificationManager) {
    notificationManager.clearAll();
  }
};

export default NotificationSystem;