// Shows the floating Top button only when it is useful: past the first screen, while the
// visitor is scrolling back up. Reading downward hides it so it never covers the text.
// Without JS the button stays visible (see .js .back-to-top in styles.css).
(() => {
  const button = document.querySelector('.back-to-top');
  if (!button) return;
  const directionThreshold = 8; // ignore small scroll jitter
  let lastY = window.scrollY;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const moved = Math.abs(y - lastY) >= directionThreshold;
    if (y < window.innerHeight) {
      button.classList.remove('is-visible');
    } else if (moved && document.activeElement !== button) {
      button.classList.toggle('is-visible', y < lastY);
    }
    if (moved) lastY = y;
  }, { passive: true });
})();
