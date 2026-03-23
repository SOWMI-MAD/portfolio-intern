/**
 * toast.js — Toast Notification System
 * 
 * Provides a simple, reusable toast notification system.
 * Usage:
 *   showToast('Message here', 'success');  // 'success' | 'error' | 'info'
 */

(function () {
  // Create the toast container and append to body
  const container = document.createElement('div');
  container.className = 'toast-container';
  container.id = 'toast-container';
  document.body.appendChild(container);

  /**
   * Show a toast notification.
   * @param {string} message - The text to display.
   * @param {'success'|'error'|'info'} type - Toast type (default: 'info').
   * @param {number} duration - Time in ms before auto-dismiss (default: 3500).
   */
  window.showToast = function (message, type = 'info', duration = 3500) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    // Pick an icon based on type
    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${message}</span>`;

    container.appendChild(toast);

    // Auto-dismiss after duration
    setTimeout(() => {
      toast.classList.add('removing');
      toast.addEventListener('animationend', () => toast.remove());
    }, duration);
  };
})();
