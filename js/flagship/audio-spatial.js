// Стерео-панорамирование звука тапа
export function playSpatialClick(ctx, xRatio = 0.5) {
  if (!ctx || !ctx.createStereoPanner) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = ctx.createStereoPanner();
  panner.pan.value = Math.max(-1, Math.min(1, (xRatio - 0.5) * 1.4));
  osc.connect(gain); gain.connect(panner); panner.connect(ctx.destination);
  osc.frequency.value = 380;
  gain.gain.setValueAtTime(0.05, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
  osc.start(); osc.stop(ctx.currentTime + 0.07);
}
