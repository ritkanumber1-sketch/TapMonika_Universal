// TapMonika Pro v16: Combo Meter
window.TapMonikaCombo = {
  count: 0,
  multiplier: 1,
  timer: null,
  registerTap() {
    this.count++;
    this.multiplier = this.count >= 30 ? 5 : this.count >= 15 ? 3 : this.count >= 5 ? 2 : 1;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => { this.count = 0; this.multiplier = 1; }, 1800);
    return this.multiplier;
  }
};
