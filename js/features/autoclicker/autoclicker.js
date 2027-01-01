// TapMonika Pro v16: Autoclicker ("Автолапка")
window.TapMonikaAutoClicker = {
  level: 0,
  intervalId: null,
  start(onTick) {
    this.stop();
    if (this.level <= 0) return;
    this.intervalId = setInterval(() => {
      if (typeof onTick === 'function') onTick(this.level);
    }, 1000);
  },
  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
};
