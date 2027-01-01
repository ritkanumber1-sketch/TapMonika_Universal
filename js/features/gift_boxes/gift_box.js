// TapMonika Pro v16: Hourly Gift Box
window.TapMonikaGiftBox = {
  key: 'tm_gift_last_v16',
  cooldownMs: 60 * 60 * 1000,
  canOpen() {
    const last = Number(localStorage.getItem(this.key) || 0);
    return Date.now() - last >= this.cooldownMs;
  },
  open() {
    if (!this.canOpen()) return null;
    localStorage.setItem(this.key, String(Date.now()));
    const prizes = [50, 100, 150, 250, 400];
    return prizes[Math.floor(Math.random() * prizes.length)];
  }
};
