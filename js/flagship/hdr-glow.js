// HDR-свечение при высоком комбо (x3 / x5)
export function setHdrGlow(combo) {
  const el = document.getElementById('tapAvatarBtn');
  if (!el) return;
  el.classList.toggle('hdr-glow-active', combo >= 3);
}
