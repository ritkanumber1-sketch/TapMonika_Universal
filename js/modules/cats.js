// Переключение фото и персонажей (Фортуна, Моника, Сараби, Симбочка)
export const CatsManager = {
  activeCat: "monika",
  nextPhoto(index, total) { return (index + 1) % total; }
};
