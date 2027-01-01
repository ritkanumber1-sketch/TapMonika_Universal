// TapMonika Pro v16: Tap Particles
window.TapMonikaParticles = {
  spawn(x, y, text = '+1') {
    const el = document.createElement('span');
    el.className = 'tm-float-particle';
    el.textContent = text;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 750);
  }
};
