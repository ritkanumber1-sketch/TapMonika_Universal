// TapMonika Pro v16: Nickname Colors
window.TapMonikaNickColors = {
  presets: ['#ffffff', '#ff7eb6', '#a78bfa', '#38bdf8', '#fbbf24', '#34d399'],
  apply(color) {
    const el = document.querySelector('.top-profile-row label, .profile-name');
    if (el) el.style.color = color;
    localStorage.setItem('tm_nick_color_v16', color);
  }
};
