// Вылетающий текст +1 в месте тапа
export function spawnFloatingText(x, y, text = '+1') {
  const el = document.createElement('span');
  el.textContent = text;
  el.style.position = 'fixed';
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.style.pointerEvents = 'none';
  el.style.fontWeight = 'bold';
  el.style.color = '#ff7aa2';
  el.style.transition = 'transform 0.6s ease, opacity 0.6s ease';
  document.body.appendChild(el);
  requestAnimationFrame(() => {
    el.style.transform = 'translateY(-40px)';
    el.style.opacity = '0';
  });
  setTimeout(() => el.remove(), 650);
}
