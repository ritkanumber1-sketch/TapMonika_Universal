// Модуль управления музыкой строго по кнопке «Музыка»
export const AudioManager = {
  enabled: false,
  currentTrack: 0,
  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }
};
