export function startAutosave(saveFn, intervalMs = 10000) {
  return setInterval(() => {
    if (typeof saveFn === 'function') saveFn();
  }, intervalMs);
}
