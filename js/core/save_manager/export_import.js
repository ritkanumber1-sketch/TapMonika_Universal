// TapMonika Pro v16: Export / Import JSON Save
window.TapMonikaSaveManager = {
  exportSave() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.startsWith('tm_') || k.includes('tapmonika'))) data[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'tapmonika_backup_v16.json';
    a.click();
  },
  importSave(jsonText) {
    const data = JSON.parse(jsonText);
    Object.entries(data).forEach(([k, v]) => localStorage.setItem(k, String(v)));
    return Object.keys(data).length;
  }
};
