// Мини-игра «Поймай мышку»
export function startCatchMouse(onScore) {
  console.log('Мини-игра «Поймай мышку» запущена!');
  if (typeof onScore === 'function') onScore(10);
}
