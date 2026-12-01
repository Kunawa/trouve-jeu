// Syncs the in-game iPhone battery indicator with the user's real device battery via Battery Status API
export class BatteryMonitor {
  constructor() {
    this.level = 0.74; // Realistic fallback if browser blocks Battery API (e.g. Safari desktop)
    this.charging = false;
    this.isReal = false;
    this.listeners = new Set();
  }

  async init() {
    if (typeof navigator !== 'undefined' && typeof navigator.getBattery === 'function') {
      try {
        const battery = await navigator.getBattery();
        this.isReal = true;
        this.updateFromBattery(battery);
        battery.addEventListener('levelchange', () => this.updateFromBattery(battery));
        battery.addEventListener('chargingchange', () => this.updateFromBattery(battery));
        return;
      } catch (_) {
        this.isReal = false;
      }
    }
    this.emit();
  }

  updateFromBattery(battery) {
    this.level = Math.max(0.01, Math.min(1, battery.level));
    this.charging = !!battery.charging;
    this.emit();
  }

  getPercent() {
    return Math.round(this.level * 100);
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => this.listeners.delete(fn);
  }

  getSnapshot() {
    return {
      level: this.level,
      percent: this.getPercent(),
      charging: this.charging,
      isReal: this.isReal,
    };
  }

  emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }
}

export const batteryMonitor = new BatteryMonitor();
