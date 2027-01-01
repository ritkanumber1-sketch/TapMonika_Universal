// Бонус при встряхивании телефона (акселерометр)
export function initShakeBonus(onShake) {
  let last = 0;
  window.addEventListener('devicemotion', (e) => {
    const a = e.accelerationIncludingGravity;
    if (!a) return;
    const total = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0);
    if (total > 28 && Date.now() - last > 5000) {
      last = Date.now();
      onShake?.();
    }
  });
}
