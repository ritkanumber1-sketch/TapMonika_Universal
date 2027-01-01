// Расчёт пассивного дохода за время отсутствия
export function calcOfflineEarnings(lastSeenMs, perSecond, maxHours = 8) {
  const elapsedSec = Math.min((Date.now() - lastSeenMs) / 1000, maxHours * 3600);
  return Math.max(0, Math.floor(elapsedSec * perSecond));
}
