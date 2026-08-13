// Scroll reveal
const obs = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// Hero gauge countdown — purely illustrative, ticks down from the same
// starting point on every load so the panel reads as "live" telemetry.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const el = document.getElementById('resetClaude5h');
  if (!el) return;

  let remaining = 3 * 3600 + 24 * 60 + 55; // 03:24:55

  function tick() {
    remaining = remaining > 0 ? remaining - 1 : 3 * 3600 + 24 * 60 + 55;
    const h = String(Math.floor(remaining / 3600)).padStart(2, '0');
    const m = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
    const s = String(remaining % 60).padStart(2, '0');
    el.textContent = `Reset ${h}:${m}:${s}`;
  }
  setInterval(tick, 1000);
})();
