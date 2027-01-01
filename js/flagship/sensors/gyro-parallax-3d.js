// 3D-параллакс от гироскопа
export function initGyroParallax(selector = '.avatar-ring') {
  const el = document.querySelector(selector);
  if (!el) return;
  window.addEventListener('deviceorientation', (e) => {
    const rx = Math.max(-8, Math.min(8, (e.beta || 0) / 8));
    const ry = Math.max(-8, Math.min(8, (e.gamma || 0) / 8));
    el.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
}
