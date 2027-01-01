// Заготовка визуализатора эквалайзера
export function initVisualizer(canvasEl) {
  if (!canvasEl) return null;
  return canvasEl.getContext('2d');
}
