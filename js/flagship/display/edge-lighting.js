// Цветная подсветка краёв экрана при комбо x5 / новой рыбке
export function flashEdgeLight(color = '#ef5da8') {
  document.body.style.boxShadow = `inset 0 0 28px ${color}`;
  setTimeout(() => { document.body.style.boxShadow = ''; }, 600);
}
