// TapMonika Pro v16: Stats Panel
window.TapMonikaStats = {
  key: 'tm_stats_v16',
  load() {
    try { return JSON.parse(localStorage.getItem(this.key) || '{"totalTaps":0,"bestCoins":0,"sessions":1}'); }
    catch { return { totalTaps: 0, bestCoins: 0, sessions: 1 }; }
  },
  save(data) {
    try { localStorage.setItem(this.key, JSON.stringify(data)); } catch {}
  },
  recordTap() {
    const s = this.load();
    s.totalTaps = (s.totalTaps || 0) + 1;
    this.save(s);
    return s;
  }
};
