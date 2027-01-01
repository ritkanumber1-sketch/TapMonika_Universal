// TapMonika Pro v16: Catch the Laser mini-game
window.TapMonikaLaserGame = {
  score: 0,
  running: false,
  start(container, onScore) {
    if (!container) return;
    this.score = 0;
    this.running = true;
    container.innerHTML = '<div id="laserDot" style="width:22px;height:22px;border-radius:50%;background:#ff2e63;box-shadow:0 0 12px #ff2e63;position:relative;cursor:pointer;"></div>';
    const dot = container.querySelector('#laserDot');
    const move = () => {
      if (!this.running) return;
      dot.style.left = Math.floor(Math.random() * 80) + '%';
      dot.style.top = Math.floor(Math.random() * 60) + 'px';
    };
    dot.addEventListener('click', () => {
      this.score++;
      if (onScore) onScore(this.score);
      move();
    });
    move();
  },
  stop() { this.running = false; }
};
