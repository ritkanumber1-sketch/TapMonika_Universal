let lastTap = 0;
export function isTapAllowed(minIntervalMs = 25) {
  const now = performance.now();
  if (now - lastTap < minIntervalMs) return false;
  lastTap = now;
  return true;
}
