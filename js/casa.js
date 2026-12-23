// O divisor entre os dois chalés: arrasta com o dedo, com o mouse ou com as setas.
const d = document.getElementById('duelo');
if (d) {
  const a = d.querySelector('.arena'), r = d.querySelector('.risca'), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; let x = 50, solta = false, anda = 0;
  const poe = v => { x = Math.min(94, Math.max(6, v)); d.style.setProperty('--x', x + '%'); r.setAttribute('aria-valuenow', Math.round(x)); r.setAttribute('aria-valuetext', x > 50 ? 'Mais Lobo' : x < 50 ? 'Mais Sussuarana' : 'Metade de cada'); }, em = e => { const q = a.getBoundingClientRect(); poe((e.clientX - q.left) / q.width * 100); };
  a.addEventListener('pointerdown', e => { if (e.button) return; cancelAnimationFrame(anda); anda = 0; solta = true; if (e.pointerType === 'mouse' || r.contains(e.target)) { a.setPointerCapture(e.pointerId); em(e); } });
  a.addEventListener('pointermove', e => { if (solta) em(e); }); for (const n of ['pointerup', 'pointercancel']) a.addEventListener(n, () => { solta = false; });
  r.addEventListener('keydown', e => { const p = { ArrowLeft: -4, ArrowRight: 4, Home: -100, End: 100 }[e.key]; if (p) { e.preventDefault(); poe(x + p); } });
  d.querySelectorAll('.abas-d button').forEach(b => b.addEventListener('click', () => { a.dataset.i = b.dataset.i; d.querySelectorAll('.abas-d button').forEach(q => q.setAttribute('aria-pressed', q === b)); }));
  // Na chegada, a linha se mexe uma vez, para mostrar que dá para arrastar.
  if (!calmo) { const t0 = performance.now() + 500; const f = t => { const k = Math.max(0, (t - t0) / 1500); if (k >= 1 || solta) { if (!solta) poe(50); anda = 0; return; } poe(50 + Math.sin(k * Math.PI * 2) * 16 * (1 - k)); anda = requestAnimationFrame(f); }; anda = requestAnimationFrame(f); }
}
