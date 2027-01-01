// Система комбо-множителя за быстрые тапы
export function getComboMultiplier(cps) {
  if (cps >= 10) return 5;
  if (cps >= 6) return 3;
  if (cps >= 3) return 2;
  return 1;
}
