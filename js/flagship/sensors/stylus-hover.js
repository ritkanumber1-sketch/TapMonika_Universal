// Поддержка наведения пера / стилуса (S Pen)
export function initStylusHover() {
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'pen') {
      document.documentElement.style.setProperty('--pen-x', e.clientX + 'px');
      document.documentElement.style.setProperty('--pen-y', e.clientY + 'px');
    }
  });
}
