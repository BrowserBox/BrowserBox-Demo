/**
 * Windows 98½ Sound Manager
 *
 * Handles system sounds with mute toggle.
 * Sounds: startup, ding (alert), chord (error), dialup, tada (success)
 *
 * Robust design: sounds load on-demand if not cached, play() always works.
 */

const SOUNDS = {
  startup: './sounds/startup.wav',
  ding: './sounds/ding.wav',
  chord: './sounds/chord.wav',
  dialup: './sounds/dialup.wav',
  tada: './sounds/tada.wav',
  start: './sounds/start.wav',
};

class SoundManager {
  #muted = false;
  #audioCache = new Map();
  #loadPromises = new Map();
  #preloadPromise = Promise.resolve();
  #volumeIcon = null;
  #activeClones = new Set();

  constructor() {
    // Load mute state from localStorage
    this.#muted = localStorage.getItem('win98_muted') === 'true';

    // Start preloading all sounds (non-blocking)
    this.#preloadPromise = this.#preloadAllSounds();

    // Initialize DOM elements when ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.#initDOM());
    } else {
      this.#initDOM();
    }
  }

  /**
   * Load a single sound, returns promise that resolves to Audio element
   */
  #loadSound(name) {
    // Already have a promise for this sound? Return it
    if (this.#loadPromises.has(name)) {
      return this.#loadPromises.get(name);
    }

    const src = SOUNDS[name];
    if (!src) {
      return Promise.reject(new Error(`Unknown sound: ${name}`));
    }

    const promise = new Promise((resolve, reject) => {
      const audio = new Audio();
      audio.preload = 'auto';

      audio.addEventListener('canplay', () => {
        this.#audioCache.set(name, audio);
        resolve(audio);
      }, { once: true });

      audio.addEventListener('error', (e) => {
        const error = audio.error;
        const code = error ? error.code : 'unknown';
        const msg = error ? error.message : 'no details';
        console.error(`[SoundManager] Load error for ${name}: code=${code}, msg=${msg}, src=${audio.src}`);
        reject(new Error(`Failed to load sound: ${name} (code=${code})`));
      }, { once: true });

      audio.src = src;
      audio.load();
    });

    this.#loadPromises.set(name, promise);
    return promise;
  }

  /**
   * Preload all sounds in background (best effort)
   */
  #preloadAllSounds() {
    const names = Object.keys(SOUNDS);
    return Promise.all(names.map(name => this.#loadSound(name).catch(() => null)))
      .then(() => console.log('[SoundManager] Preloaded', this.#audioCache.size, 'sounds'));
  }

  whenPreloaded() {
    return this.#preloadPromise;
  }

  #initDOM() {
    this.#volumeIcon = document.getElementById('trayVolumeIcon');
    if (this.#volumeIcon) {
      this.#updateVolumeIcon();
      this.#volumeIcon.addEventListener('click', () => this.toggleMute());
      console.log('[SoundManager] Volume icon initialized, muted:', this.#muted);
    }
  }

  get muted() {
    return this.#muted;
  }

  toggleMute() {
    this.#muted = !this.#muted;
    localStorage.setItem('win98_muted', this.#muted);
    this.#updateVolumeIcon();
    this.#syncBbxAudio();
    this.#applyMuteToActiveClones();
    console.log('[SoundManager] Mute toggled:', this.#muted);

    // Play a short sound to confirm unmute
    if (!this.#muted) {
      this.play('ding');
    }
  }

  #trackClone(audio) {
    this.#activeClones.add(audio);
    const cleanup = () => {
      this.#activeClones.delete(audio);
    };
    audio.addEventListener('ended', cleanup, { once: true });
    audio.addEventListener('pause', cleanup, { once: true });
    audio.addEventListener('error', cleanup, { once: true });
  }

  #applyMuteToActiveClones() {
    const volume = this.#muted ? 0 : 0.5;
    for (const audio of this.#activeClones) {
      try {
        audio.volume = volume;
      } catch (err) {
        console.warn('[SoundManager] Failed to update active sound volume:', err.message);
      }
    }
  }

  #syncBbxAudio() {
    const webview = document.querySelector('browserbox-webview');
    if (!webview?.iframe?.contentWindow) return;
    try {
      const gain = this.#muted ? 0 : 1.0;
      webview.iframe.contentWindow.postMessage(
        { type: 'setAudioGain', data: { gain } },
        '*'
      );
      console.log('[SoundManager] Sent setAudioGain:', gain);
    } catch (err) {
      console.warn('[SoundManager] Could not sync BBX audio:', err.message);
    }
  }

  #updateVolumeIcon() {
    if (!this.#volumeIcon) return;
    this.#volumeIcon.src = this.#muted
      ? './loudspeaker_muted-1.png'
      : './loudspeaker_rays-1.png';
    this.#volumeIcon.title = this.#muted
      ? 'Sound is muted. Click to unmute.'
      : 'Click to mute sound';
  }

  /**
   * Play a sound by name. Waits for load if not cached yet.
   * @param {'startup'|'ding'|'chord'|'dialup'|'tada'|'start'} name
   */
  async play(name) {
    let player;
    try {
      // Get from cache or wait for load
      let audio = this.#audioCache.get(name);
      if (!audio) {
        console.log('[SoundManager] Waiting for', name, 'to load...');
        audio = await this.#loadSound(name);
      }

      // Prefer the preloaded element for instant playback.
      // Only clone when overlapping playback is needed.
      player = audio;
      if (!audio.paused && !audio.ended && audio.currentTime > 0) {
        player = audio.cloneNode();
      }

      player.volume = this.#muted ? 0 : 0.5;
      if (player === audio) {
        player.currentTime = 0;
      }

      this.#trackClone(player);
      await player.play();
      console.log('[SoundManager] Playing:', name);
    } catch (err) {
      if (player) {
        this.#activeClones.delete(player);
      }
      if (err.name === 'NotAllowedError') {
        console.warn('[SoundManager] Autoplay blocked for', name, '- waiting for user interaction');
      } else {
        console.warn('[SoundManager] Error playing', name, '-', err.message);
      }
    }
  }
}

// Global instance
const soundManager = new SoundManager();

export { soundManager, SOUNDS };
