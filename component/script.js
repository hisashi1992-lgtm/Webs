const demo = document.querySelector('#beam-demo');
const toggle = document.querySelector('#beam-toggle');
const status = document.querySelector('#beam-status');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const supported = CSS.supports('mask-composite', 'exclude') && CSS.supports('background', 'conic-gradient(red, blue)') && typeof CSS.registerProperty === 'function';
let clicks = 0;
demo.addEventListener('click', () => { clicks++; status.textContent = 'Button activated ' + clicks + (clicks === 1 ? ' time.' : ' times.'); });
toggle.addEventListener('click', () => {
  const paused = demo.classList.toggle('is-paused');
  toggle.setAttribute('aria-pressed', String(paused));
  toggle.textContent = paused ? 'Resume animation' : 'Pause animation';
});
function updateMotion() {
  toggle.disabled = motion.matches || !supported;
  if (toggle.disabled) toggle.textContent = motion.matches ? 'Reduced motion enabled' : 'Animation unavailable';
  else toggle.textContent = demo.classList.contains('is-paused') ? 'Resume animation' : 'Pause animation';
}
motion.addEventListener('change', updateMotion);
updateMotion();
