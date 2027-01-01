// Настроение кота
export function getPetMood(lastTapMs) {
  const hours = (Date.now() - lastTapMs) / (1000 * 60 * 60);
  if (hours < 1) return 'happy';
  if (hours < 12) return 'calm';
  return 'sleepy';
}
