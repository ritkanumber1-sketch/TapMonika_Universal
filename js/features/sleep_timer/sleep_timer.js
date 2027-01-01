// TapMonika Pro v16: Music Sleep Timer
window.TapMonikaSleepTimer = {
  timerId: null,
  start(minutes) {
    this.cancel();
    if (!minutes || minutes <= 0) return;
    this.timerId = setTimeout(() => {
      const audio = document.querySelector('audio');
      if (audio) audio.pause();
      if (window.TapMonikaPro?.toast) window.TapMonikaPro.toast('Таймер сна: музыка поставлена на паузу');
    }, minutes * 60 * 1000);
  },
  cancel() {
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
};
