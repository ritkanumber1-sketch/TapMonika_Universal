// Минималистичный режим Always-On для OLED-экранов
export function toggleAlwaysOn(on) {
  document.body.classList.toggle('always-on-mode', !!on);
}
