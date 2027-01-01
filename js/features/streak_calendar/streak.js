// TapMonika Pro v16: Daily Login Streak
window.TapMonikaStreak = {
  key: 'tm_streak_v16',
  checkIn() {
    const today = new Date().toISOString().slice(0, 10);
    const data = JSON.parse(localStorage.getItem(this.key) || '{"last":"","count":0}');
    if (data.last === today) return data;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    data.count = (data.last === yesterday) ? data.count + 1 : 1;
    data.last = today;
    localStorage.setItem(this.key, JSON.stringify(data));
    return data;
  }
};
