// TapMonika Pro v16: Promo Codes
window.TapMonikaPromo = {
  codes: {
    'MONIKA2027': { reward: 500, label: '+500 монет!' },
    'CATLOVE': { reward: 250, label: '+250 монет!' },
    'FLAGSHIP': { reward: 1000, label: '+1000 монет!' }
  },
  redeem(code) {
    const key = String(code || '').trim().toUpperCase();
    const entry = this.codes[key];
    if (!entry) return { ok: false, message: 'Промокод не найден' };
    const used = JSON.parse(localStorage.getItem('tm_used_promos_v16') || '[]');
    if (used.includes(key)) return { ok: false, message: 'Этот промокод уже использован' };
    used.push(key);
    localStorage.setItem('tm_used_promos_v16', JSON.stringify(used));
    return { ok: true, ...entry };
  }
};
