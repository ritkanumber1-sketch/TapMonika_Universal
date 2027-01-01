// Лёгкая вибрация на телефоне
export function vibrate(ms = 15) {
  if (navigator.vibrate) navigator.vibrate(ms);
}
