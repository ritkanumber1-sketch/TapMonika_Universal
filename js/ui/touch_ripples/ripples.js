// TapMonika Pro v16: Touch Ripples
document.addEventListener('pointerdown', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  btn.classList.add('tm-ripple-active');
  setTimeout(() => btn.classList.remove('tm-ripple-active'), 220);
});
