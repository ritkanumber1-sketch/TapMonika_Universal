// Продвинутая тактильная отдача (Haptics Pro)
export const HapticsPro = {
  tap() { navigator.vibrate?.(12); },
  buy() { navigator.vibrate?.([15, 30, 20]); },
  levelUp() { navigator.vibrate?.([25, 40, 25, 40, 50]); },
  fish() { navigator.vibrate?.([18, 25, 18]); }
};
