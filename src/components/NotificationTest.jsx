import React from 'react';
import { showNotification, showSuccess, showError, showWarning, showInfo, clearAllNotifications } from './NotificationSystem';

const NotificationTest = () => {
  const handleTestNotifications = () => {
    // Test different notification types
    showSuccess('Success notification!', 5000, 'This is a success message with description.');
    
    setTimeout(() => {
      showError('Error notification!', 6000, 'This is an error message.');
    }, 1000);
    
    setTimeout(() => {
      showWarning('Warning notification!', 5000, 'This is a warning message.');
    }, 2000);
    
    setTimeout(() => {
      showInfo('Info notification!', 4000, 'This is an info message.');
    }, 3000);
  };

  const handleDashboardLoadedNotification = () => {
    showNotification('Dashboard loaded successfully! Click on any stat card to explore. 📊', 'info', 6000);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Notification System Test</h2>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button onClick={handleTestNotifications}>
          Test All Notifications
        </button>
        <button onClick={handleDashboardLoadedNotification}>
          Test Dashboard Notification
        </button>
        <button onClick={() => showSuccess('Quick success!')}>
          Quick Success
        </button>
        <button onClick={() => showError('Quick error!')}>
          Quick Error
        </button>
        <button onClick={clearAllNotifications}>
          Clear All
        </button>
      </div>
    </div>
  );
};

export default NotificationTest;