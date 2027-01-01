// Автоопределение мощного устройства (Flagship Mode)
export function isFlagshipDevice() {
  const mem = navigator.deviceMemory || 4;
  const cores = navigator.hardwareConcurrency || 4;
  const dpr = window.devicePixelRatio || 1;
  return mem >= 6 && cores >= 6 && dpr >= 2;
}
