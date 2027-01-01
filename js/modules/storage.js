// Сохранение прогресса в localStorage
export const StorageManager = {
  key: "tapmonika_save_v3",
  save(data) { localStorage.setItem(this.key, JSON.stringify(data)); },
  load() { return JSON.parse(localStorage.getItem(this.key) || "{}"); }
};
