const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Mobile menu: swipe left to open, swipe right or tap outside to close
const nav = document.getElementById('nav');
const mobile = window.matchMedia('(max-width: 640px)');
const setMenu = (open) => nav && nav.classList.toggle('show', open);
let start = null;

document.addEventListener('touchstart', (e) => {
  // Ignore multi-touch and horizontally scrollable tab bars
  start = e.touches.length === 1 && !e.target.closest('.db-tabs') ? e.touches[0] : null;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  if (!start || !mobile.matches) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) setMenu(dx < 0);
  start = null;
}, { passive: true });

document.addEventListener('click', (e) => {
  if (!e.target.closest('#nav') || e.target.closest('.nav-link')) setMenu(false);
});
