// Game Night: tiny shared helpers.
const GN = {
  get(key, fallback) { try { const v = localStorage.getItem('gn.' + key); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
  set(key, value) { try { localStorage.setItem('gn.' + key, JSON.stringify(value)); } catch (e) {} },
  del(key) { try { localStorage.removeItem('gn.' + key); } catch (e) {} },
  toast(msg, ms = 1800) {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(GN._tt); GN._tt = setTimeout(() => t.classList.remove('show'), ms);
  },
  css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); },
  shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  fmtTime(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); },
  // Crisp canvas sized to its CSS box. Returns ctx scaled to CSS pixels.
  fit(canvas, w, h) {
    const d = window.devicePixelRatio || 1;
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
    const ctx = canvas.getContext('2d'); ctx.setTransform(d, 0, 0, d, 0, 0); return ctx;
  },
  rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); },
};
