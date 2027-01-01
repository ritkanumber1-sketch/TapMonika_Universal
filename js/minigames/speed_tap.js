// Режим «Тап на время» (10 секунд)
export function startSpeedTap(durationSec = 10) {
  return { durationSec, clicks: 0, active: true };
}
