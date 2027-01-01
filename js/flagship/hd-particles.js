// HD-частицы для флагманских устройств
export function spawnHdParticles(x, y, count = 16) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.textContent = ['✨', '🐾', '💖', '⭐'][i % 4];
    p.style.cssText = `position:fixed;left:${x}px;top:${y}px;pointer-events:none;z-index:2000;font-size:16px;transition:transform .7s ease,opacity .7s ease;`;
    document.body.appendChild(p);
    const angle = (Math.PI * 2 * i) / count;
    const dist = 40 + Math.random() * 50;
    requestAnimationFrame(() => {
      p.style.transform = `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist}px) scale(0.5)`;
      p.style.opacity = '0';
    });
    setTimeout(() => p.remove(), 750);
  }
}
