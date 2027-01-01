// Проверка поддержки цветового пространства Display P3
export const supportsP3 = window.matchMedia?.('(color-gamut: p3)').matches || false;
