// Адаптация анимаций под экраны 120 Гц
export const ProMotion = {
  fps: 60,
  init() {
    let last = performance.now(), frames = 0;
    const measure = (now) => {
      frames++;
      if (now - last >= 1000) {
        this.fps = frames >= 90 ? 120 : 60;
        document.documentElement.dataset.refreshRate = String(this.fps);
        frames = 0; last = now;
      } else {
        requestAnimationFrame(measure);
      }
    };
    requestAnimationFrame(measure);
  }
};
