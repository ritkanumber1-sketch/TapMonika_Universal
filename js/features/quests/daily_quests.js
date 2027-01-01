// TapMonika Pro v16: Daily Quests
window.TapMonikaQuests = {
  list: [
    { id: 'tap100', title: 'Сделай 100 тапов', target: 100, reward: 150, progress: 0, done: false },
    { id: 'switch_cat', title: 'Переключи котика', target: 1, reward: 50, progress: 0, done: false },
    { id: 'spin_wheel', title: 'Покрути колесо фортуны', target: 1, reward: 100, progress: 0, done: false }
  ],
  addProgress(id, amount = 1) {
    const q = this.list.find(x => x.id === id);
    if (!q || q.done) return;
    q.progress = Math.min(q.target, q.progress + amount);
    if (q.progress >= q.target) {
      q.done = true;
      if (window.TapMonikaPro?.toast) window.TapMonikaPro.toast(`Квест выполнен: ${q.title} (+${q.reward} монет)`);
    }
  }
};
