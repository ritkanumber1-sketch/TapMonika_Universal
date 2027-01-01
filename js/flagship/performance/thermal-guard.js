// Защита от перегрева и просадок FPS
export const ThermalGuard = {
  lowPerf: false,
  check(fps) { this.lowPerf = fps < 35; return this.lowPerf; }
};
