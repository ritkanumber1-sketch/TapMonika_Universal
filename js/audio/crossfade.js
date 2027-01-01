// Плавная смена громкости при переключении трека
export function fadeOut(audioEl, step = 0.05) {
  if (!audioEl) return;
  audioEl.volume = Math.max(0, audioEl.volume - step);
}
