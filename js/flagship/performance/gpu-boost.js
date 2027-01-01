// Ускорение анимаций через GPU
export function enableGpuBoost() {
  document.querySelectorAll('.avatar-ring, .bottom-nav, #music-controls').forEach((el) => {
    el.style.willChange = 'transform';
  });
}
