// TapMonika Pro v16: localStorage Usage Meter
window.TapMonikaStorageMeter = {
  getUsageKB() {
    let bytes = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) || '';
      const v = localStorage.getItem(k) || '';
      bytes += (k.length + v.length) * 2;
    }
    return (bytes / 1024).toFixed(2);
  }
};
