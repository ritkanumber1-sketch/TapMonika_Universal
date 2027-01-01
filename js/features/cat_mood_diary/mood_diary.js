// TapMonika Pro v16: Cat Mood Diary
window.TapMonikaMoodDiary = {
  moods: [
    'Спит на солнышке',
    'Охотится за мухой',
    'Ждёт вкусняшку',
    'Мурчит на коленях',
    'Смотрит в окно на птичек'
  ],
  getCurrentMood() {
    const idx = Math.floor(Date.now() / (1000 * 60 * 120)) % this.moods.length;
    return this.moods[idx];
  }
};
