// The scrolling "Anatomy of a ScaleSTEM lesson" section. Words live in anatomy-data.js; nothing is sent anywhere.
//
// How it works: the board stays pinned while the page scrolls past. Each step gets a progress from 0 to 1, written to the
// board as --t0 … --t6 (and each wing's --in / --out). anatomy.css turns those numbers into drawing, writing and fading,
// so scrolling back plays everything in reverse.
(() => {
  const root = document.querySelector('[data-anatomy]');
  const data = window.SCALESTEM_ANATOMY;
  if (!root || !data) return;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const clamp = (n, lo = 0, hi = 1) => Math.min(Math.max(n, lo), hi);
  const { steps, page } = data;
  const N = steps.length;
  const P = (sub) => `<var>P</var><sub>${sub}</sub>`;

  /* ---------- The page ---------- */
  const figure = `<svg class="lsn-fig" viewBox="0 0 560 206">
    <path pathLength="1" d="M132 62H534M268 62V152"/><path class="h" d="M206 55l14 7-14 7zM522 55l14 7-14 7zM261 142l7 14 7-14z"/>
    <path class="b" pathLength="1" d="M392 34V112"/><rect x="12" y="38" width="120" height="48"/><rect x="164" y="154" width="208" height="46"/>
    <text x="72" y="68">Generator</text><text x="268" y="183">Electrical auxiliaries</text><text x="392" y="22">Delivery boundary</text></svg>`;
  const block = (id, html) => `<section class="lsn-block" data-block="${id}"><div class="lsn-ghost"><i></i><i></i><i></i></div><div class="lsn-ink">${html}</div></section>`;
  const sheet = `<div class="lsn-frame"><div class="lsn-page">
    ${block('open', `<p class="q">${page.question}</p><p>${page.fit}</p>`)}
    ${block('theory', `<h4>${page.theory}</h4>${figure}<p class="eq">${P('net')} = ${P('gross')} − ${P('aux')}</p><p class="s">${page.source}</p>`)}
    ${block('example', `<h4>${page.example}</h4><p class="eq"><var>I</var> = <span class="fr"><span>1000 × 5.40 × 10⁹ kg</span><span>467,862,840,000 kWh</span></span> ≈ <b>11.5</b></p><p class="unit">grams of CO₂e per kilowatt-hour</p><em class="lsn-scan"></em>`)}
    ${block('code', `<pre>${page.code.join('\n')}</pre>`)}
    ${block('key', `<h4>${page.keyTitle}</h4><p class="old">${page.keyBefore}</p><p class="new">${page.keyAfter}</p>`)}
    ${block('quiz', `<p>${page.quiz}</p><div class="opts">${page.options.map((o) => `<span>${o}</span>`).join('')}</div>`)}
    <em class="lsn-pen"></em></div></div>`;

  /* ---------- What happens around it ---------- */
  const lines = (list) => list.map((l, i) => `<span style="--i:${i}">${l}</span>`).join('');
  const wing = (step, side, html) => `<div class="lsn-wing is-${side} lsn-w-${steps[step].id}" data-step="${step}">${html}</div>`;
  const at = Object.fromEntries(steps.map((s, i) => [s.id, i]));
  const mapSide = (side) => data.map.filter((m) => m.side === side).map((m) => `<div class="lsn-node is-done" data-link data-to="${m.block}"><b>${m.name}</b></div>`).join('');
  const wings = [
    wing(at.project, 'left', data.inputs.map((n, i) => `<div class="lsn-node" data-link style="--i:${i}"><b>${n.name}</b><span>${n.text}</span></div>`).join('')),
    wing(at.sources, 'right', `<div class="lsn-results">${data.results.map((open, i) => `<div class="lsn-web${open ? ' is-open' : ''}"${open ? ' data-link' : ''} style="--i:${i}"><i></i><i></i><i></i><i></i></div>`).join('')}</div><div class="lsn-node lsn-assigned"><b>${data.assigned.name}</b><span>${data.assigned.text}</span></div>`),
    wing(at.write, 'right', data.parts.map((name, i) => `<div class="lsn-node lsn-part" data-link data-out style="--i:${i}"><b>${name}</b></div>`).join('')),
    wing(at.math, 'right', `<div class="lsn-paper" data-link data-out><b>${data.working.name}</b><div class="lsn-lines">${lines(data.working.lines)}</div><strong>${data.working.result}</strong><p class="ok">${data.working.verdict}</p></div>`),
    wing(at.code, 'right', `<div class="lsn-term" data-link data-out><b>${data.output.name}</b><div class="lsn-lines">${lines(data.output.lines)}</div><p class="ok">${data.output.verdict}</p></div>`),
    wing(at.fix, 'left', `<div class="lsn-paper is-red" data-link><b>${data.note.name}</b><p>${data.note.text}</p></div>`),
    wing(at.ready, 'left', mapSide('left')),
    wing(at.ready, 'right', mapSide('right')),
  ].join('');

  const track = el(`<div class="lsn-track" style="--n:${N}"><div class="lsn-stage">
    <ol class="lsn-caps">${steps.map((s, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><h3>${s.title}</h3><p>${s.text}</p></li>`).join('')}</ol>
    <div class="lsn-board" aria-hidden="true"><svg class="lsn-links"></svg>${sheet}${wings}</div>
    <div class="lsn-rail" aria-hidden="true">${steps.map(() => '<i></i>').join('')}</div>
  </div></div>`);
  root.querySelector('[data-anatomy-mount]').replaceChildren(track, el(`<p class="lsn-foot page-width">${data.footnote}</p>`));

  const stage = track.querySelector('.lsn-stage');
  const board = track.querySelector('.lsn-board');
  const frame = track.querySelector('.lsn-frame');
  const paper = track.querySelector('.lsn-page');
  const caps = [...track.querySelectorAll('.lsn-caps li')];
  const rail = [...track.querySelectorAll('.lsn-rail i')];
  const wingEls = [...track.querySelectorAll('.lsn-wing')];
  const blocks = Object.fromEntries([...track.querySelectorAll('.lsn-block')].map((b) => [b.dataset.block, b]));
  const focus = { [at.math]: 'example', [at.code]: 'code', [at.fix]: 'key' };
  // With something on one side only, the board slides so that the pair sits in the middle.
  const sides = steps.map((_, i) => { const s = new Set(wingEls.filter((w) => Number(w.dataset.step) === i).map((w) => w.classList.contains('is-left'))); return s.size === 1 ? (s.has(true) ? 1 : -1) : 0; });
  const links = track.querySelector('.lsn-links');

  /* ---------- Measuring: camera stops and connecting lines ---------- */
  let cam = [];
  let writeStops = [0, 0];
  const box = (node) => { // position inside the board, ignoring transforms
    let x = 0; let y = 0; let n = node;
    while (n && n !== board) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w: node.offsetWidth, h: node.offsetHeight };
  };
  const measure = () => {
    const f = box(frame);
    const H = paper.offsetHeight;
    const room = Math.min(0, f.h - H);
    const centre = (id) => clamp(f.h / 2 - (blocks[id].offsetTop + blocks[id].offsetHeight / 2), room, 0);
    const whole = Math.min(1, f.h / H);
    writeStops = [0, room];
    cam = steps.map((s, i) => (i === at.ready ? { y: 0, s: whole } : { y: focus[i] ? centre(focus[i]) : i === at.write ? room : 0, s: 1 }));
    links.setAttribute('viewBox', `0 0 ${board.offsetWidth} ${board.offsetHeight}`);
    links.innerHTML = wingEls.flatMap((w) => [...w.querySelectorAll('[data-link]')].map((node) => {
      const b = box(node);
      const step = Number(w.dataset.step);
      const below = b.y >= f.y + f.h - 2;
      const left = b.x + b.w / 2 < f.x + f.w / 2;
      const start = below ? [b.x + b.w / 2, b.y] : [left ? b.x + b.w : b.x, b.y + b.h / 2];
      let end;
      if (step === at.ready) {
        const t = blocks[node.dataset.to];
        const pw = f.w * whole;
        end = [f.x + f.w / 2 + (left ? -1 : 1) * (pw / 2 + 3), f.y + (t.offsetTop + t.offsetHeight / 2) * whole];
      } else if (below) end = [clamp(start[0], f.x + 20, f.x + f.w - 20), f.y + f.h];
      else {
        const id = focus[step];
        end = [left ? f.x : f.x + f.w, id ? f.y + blocks[id].offsetTop + blocks[id].offsetHeight / 2 + cam[step].y : f.y + f.h * .2 + (start[1] - f.y) * .5];
      }
      const [a, z] = 'out' in node.dataset ? [end, start] : [start, end];
      const d = below && step !== at.ready
        ? `M${a}C${a[0]} ${(a[1] + z[1]) / 2} ${z[0]} ${(a[1] + z[1]) / 2} ${z}`
        : below ? `M${start}C${start[0]} ${end[1] + (start[1] - end[1]) * .4} ${end[0] + (left ? -34 : 34)} ${end[1]} ${end}`
          : `M${a}C${(a[0] + z[0]) / 2} ${a[1]} ${(a[0] + z[0]) / 2} ${z[1]} ${z}`;
      return `<g data-step="${step}" class="${w.classList.contains('lsn-w-fix') ? 'is-red' : step === at.ready ? 'is-green' : ''}"><path pathLength="1" d="${d}"/><path class="flow" pathLength="1" d="${d}"/></g>`;
    })).join('');
  };

  /* ---------- Scrolling ---------- */
  const ease = (t) => t * t * (3 - 2 * t);
  let shown = -1;
  let active = -1;
  const paint = (pos) => {
    const now = clamp(Math.floor(pos), 0, N - 1);
    const t = steps.map((_, i) => (calm.matches ? Number(i <= now) : clamp((pos - i) / .62)));
    t.forEach((v, i) => board.style.setProperty(`--t${i}`, v.toFixed(3)));
    [...wingEls, ...links.children].forEach((w) => {
      const i = Number(w.dataset.step);
      w.style.setProperty('--in', t[i].toFixed(3));
      w.style.setProperty('--out', (i === N - 1 ? 0 : calm.matches ? Number(now > i) : clamp((pos - i - .88) / .12)).toFixed(3));
    });
    // The camera glides between stops during the first part of each step; while the lesson is written it follows the pen.
    let { y, s } = cam[now];
    if (now > 0 && !calm.matches) {
      const k = now === at.write ? t[now] : ease(clamp((pos - now) / .34));
      const from = cam[now - 1];
      y = from.y + (y - from.y) * k;
      s = from.s + (s - from.s) * k;
    }
    let pan = sides[now];
    if (now > 0 && !calm.matches) pan = sides[now - 1] + (pan - sides[now - 1]) * ease(clamp((pos - now) / .34));
    board.style.setProperty('--pan', pan.toFixed(3));
    paper.style.transform = `translateY(${y.toFixed(1)}px) scale(${s.toFixed(4)})`;
    frame.classList.toggle('is-whole', now === N - 1 && (calm.matches || pos - now > .36)); // clipped until it has shrunk to fit
    if (now === active) return;
    active = now;
    board.dataset.at = steps[now].id;
    Object.entries(blocks).forEach(([id, b]) => b.classList.toggle('is-dim', !!focus[now] && focus[now] !== id));
    caps.forEach((c, i) => c.classList.toggle('is-active', i === now));
    rail.forEach((r, i) => { r.classList.toggle('is-active', i === now); r.classList.toggle('is-done', i < now); });
  };
  const target = () => {
    const r = track.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    const span = r.height - stage.offsetHeight;
    // The first step begins while the board is still sliding into place, so nobody arrives at a blank page.
    const early = .4;
    return clamp(1.1 - (r.top - top) / (window.innerHeight * .6)) * early + clamp((top - r.top) / (span || 1)) * (N - .02 - early);
  };
  // Mouse wheels jump; easing toward the scroll position keeps the drawing smooth.
  let running = false;
  const tick = () => {
    const goal = target();
    const far = Math.abs(goal - shown);
    shown = calm.matches || far > 2.5 || far < .002 ? goal : shown + (goal - shown) * .16;
    paint(shown);
    if (shown !== goal) requestAnimationFrame(tick); else running = false;
  };
  const wake = () => { if (!running) { running = true; requestAnimationFrame(tick); } };
  const relayout = () => { measure(); active = -1; shown = target(); paint(shown); };
  window.addEventListener('scroll', wake, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(relayout).observe(board); else window.addEventListener('resize', relayout);
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => track.classList.toggle('is-live', e.isIntersecting)).observe(track);
  calm.addEventListener?.('change', relayout);
  relayout();
})();
