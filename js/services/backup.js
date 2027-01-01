// Экспорт и импорт сохранений в JSON
export function exportSave(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tapmonika_save.json';
  a.click();
  URL.revokeObjectURL(url);
}
export function parseSave(jsonText) {
  return JSON.parse(jsonText);
}
