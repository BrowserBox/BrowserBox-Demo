/**
 * Windows 98½ Session Timer
 *
 * Displays countdown in system tray and handles session expiry.
 */

import { soundManager } from './sound-manager.js';

class SessionTimer {
  #timerElement = null;
  #timerIcon = null;
  #timerSeparator = null;
  #expiresAt = null;
  #intervalId = null;
  #warningShown = false;
  #onExpire = null;

  constructor() {
    this.#timerElement = document.getElementById('trayTimer');
    this.#timerIcon = document.getElementById('trayTimerIcon');
    this.#timerSeparator = document.getElementById('trayTimerSeparator');
  }

  /**
   * Show timer elements in system tray
   */
  show() {
    if (this.#timerElement) this.#timerElement.style.display = '';
    if (this.#timerIcon) this.#timerIcon.style.display = '';
    if (this.#timerSeparator) this.#timerSeparator.style.display = '';
  }

  /**
   * Hide timer elements from system tray
   */
  hide() {
    if (this.#timerElement) this.#timerElement.style.display = 'none';
    if (this.#timerIcon) this.#timerIcon.style.display = 'none';
    if (this.#timerSeparator) this.#timerSeparator.style.display = 'none';
  }

  /**
   * Start the countdown timer
   * @param {number} remainingMs - Milliseconds remaining in session
   * @param {Function} onExpire - Callback when session expires
   */
  start(remainingMs, onExpire) {
    this.#expiresAt = Date.now() + remainingMs;
    this.#onExpire = onExpire;
    this.#warningShown = false;

    // Clear any existing interval
    if (this.#intervalId) {
      clearInterval(this.#intervalId);
    }

    // Show timer when it starts
    this.show();

    // Update immediately and every second
    this.#update();
    this.#intervalId = setInterval(() => this.#update(), 1000);
  }

  /**
   * Update the timer display
   */
  #update() {
    if (!this.#expiresAt) return;

    const remaining = Math.max(0, this.#expiresAt - Date.now());
    const seconds = Math.floor(remaining / 1000);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    // Format as MM:SS
    const display = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    if (this.#timerElement) {
      this.#timerElement.textContent = display;
      this.#timerElement.title = `Session expires in ${mins} minutes and ${secs} seconds`;
    }

    // Warning at 2 minutes
    if (seconds <= 120 && seconds > 0 && !this.#warningShown) {
      this.#timerElement?.classList.add('warning');
      this.#timerIcon?.classList.add('warning');
      soundManager.play('ding');
      this.#warningShown = true;
    }

    // Session expired
    if (remaining <= 0) {
      this.stop();
      if (this.#onExpire) {
        this.#onExpire();
      }
    }
  }

  /**
   * Stop the timer
   */
  stop() {
    if (this.#intervalId) {
      clearInterval(this.#intervalId);
      this.#intervalId = null;
    }
  }

  /**
   * Get remaining time in milliseconds
   */
  getRemainingMs() {
    if (!this.#expiresAt) return 0;
    return Math.max(0, this.#expiresAt - Date.now());
  }
}

// Global instance
const sessionTimer = new SessionTimer();

export { sessionTimer };
