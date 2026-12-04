/* ──────────────────────────────────────────────────────────────
   NYA Legal & Immigration — interactions
   ────────────────────────────────────────────────────────────── */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const html = document.documentElement;
const body = document.body;
const ROOT = body.dataset.root || '';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ARROW = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ── 1. Intro: preloader (first visit) or page transition ───── */
const loader = $('#loader');
const pt = $('#pt');

function markReady() {
  body.classList.add('is-ready');
  try { sessionStorage.setItem('nya-visited', '1'); } catch (e) { /* private mode */ }
  document.dispatchEvent(new Event('nya:ready'));
}

function runLoader() {
  body.classList.add('is-loading');
  const num = $('.loader__num', loader);
  const bar = $('.loader__bar i', loader);
  const t0 = performance.now();
  const MIN = reduce ? 400 : 2800;
  let loaded = false;
  let shown = 0;
  const pageLoad = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true }));
  Promise.race([
    Promise.all([pageLoad, document.fonts ? document.fonts.ready : Promise.resolve()]),
    new Promise((r) => setTimeout(r, 6500)),
  ]).then(() => { loaded = true; });

  const tick = (now) => {
    const t = clamp((now - t0) / MIN);
    const eased = 1 - Math.pow(1 - t, 3);
    const target = loaded ? eased * 100 : Math.min(eased * 100, 88);
    shown += (target - shown) * 0.09;
    const n = Math.min(100, Math.round(shown));
    const txt = String(n).padStart(2, '0');
    if (num.textContent !== txt) { num.textContent = txt; num.dataset.n = txt; }
    bar.style.transform = `scaleX(${shown / 100})`;
    if (loaded && t >= 1 && shown > 99.4) return finish();
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  function finish() {
    num.textContent = num.dataset.n = '100';
    loader.classList.add('is-done');
    setTimeout(() => {
      loader.classList.add('is-out');
      body.classList.remove('is-loading');
      markReady();
    }, reduce ? 50 : 900);
    setTimeout(() => loader.remove(), reduce ? 100 : 2300);
  }
}

function revealPage() {
  if (loader) loader.remove();
  if (!pt) return markReady();
  pt.classList.add('is-covering');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    pt.classList.add('is-revealing');
    setTimeout(markReady, reduce ? 0 : 280);
    setTimeout(() => { pt.classList.remove('is-covering', 'is-revealing'); html.classList.remove('is-returning'); }, 1200);
  }));
}

if (html.classList.contains('is-first') && loader) runLoader();
else revealPage();

addEventListener('pageshow', (e) => {
  if (e.persisted && pt) { pt.className = 'pt'; html.classList.remove('is-returning'); body.classList.add('is-ready'); }
});

// Page-leave transition
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (a.target === '_blank' || a.hasAttribute('download')) return;
  const href = a.getAttribute('href');
  if (!href || /^(#|mailto:|tel:|javascript:)/.test(href)) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return;
  if (url.pathname === location.pathname && url.search === location.search) {
    if (url.hash) return; // same-page anchor
  }
  e.preventDefault();
  closeMobileNav();
  if (reduce || !pt) { location.href = a.href; return; }
  pt.classList.remove('is-covering', 'is-revealing');
  void pt.offsetWidth;
  pt.classList.add('is-entering');
  setTimeout(() => { location.href = a.href; }, 640);
});

/* ── 2. Header, menus ───────────────────────────────────────── */
const hdr = $('#hdr');
const burger = $('.burger');
const mnav = $('#mnav');

function closeMobileNav() {
  if (!mnav || !mnav.classList.contains('is-open')) return;
  mnav.classList.remove('is-open');
  mnav.setAttribute('aria-hidden', 'true');
  burger.setAttribute('aria-expanded', 'false');
  body.classList.remove('menu-open');
}
burger?.addEventListener('click', () => {
  const open = !mnav.classList.contains('is-open');
  mnav.classList.toggle('is-open', open);
  mnav.setAttribute('aria-hidden', String(!open));
  burger.setAttribute('aria-expanded', String(open));
  body.classList.toggle('menu-open', open);
});

// Touch devices: first tap opens the mega menu, second tap follows the link
$$('[data-mega] > .nav__link').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (fine) return;
    const li = link.parentElement;
    if (!li.classList.contains('is-open')) {
      e.preventDefault();
      $$('[data-mega].is-open').forEach((x) => x !== li && x.classList.remove('is-open'));
      li.classList.add('is-open');
    }
  });
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  $$('[data-mega].is-open').forEach((x) => x.classList.remove('is-open'));
  if (document.activeElement?.closest('.mega')) document.activeElement.blur();
  closeMobileNav();
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-mega]')) $$('[data-mega].is-open').forEach((x) => x.classList.remove('is-open'));
});

/* ── 3. Scroll-driven bits ──────────────────────────────────── */
const progress = $('.progress i');
const mbar = $('.mbar');
const fills = $$('[data-fill]');
const lines = $$('[data-steps]');
const parallax = reduce ? [] : $$('[data-parallax]');
let lastY = scrollY;
let ticking = false;

function onScroll() {
  ticking = false;
  const y = scrollY;
  const vh = innerHeight;
  hdr.classList.toggle('is-scrolled', y > 40);
  const goingDown = y > lastY + 2;
  const goingUp = y < lastY - 2;
  if (!body.classList.contains('menu-open') && !hdr.matches(':hover') && !hdr.matches(':focus-within')) {
    if (goingDown && y > vh * 0.6) hdr.classList.add('is-hidden');
    else if (goingUp || y < vh * 0.6) hdr.classList.remove('is-hidden');
  }
  lastY = y;
  const max = document.documentElement.scrollHeight - vh;
  if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  if (mbar) mbar.classList.toggle('is-visible', y > vh * 0.5);

  fills.forEach((el) => {
    const r = el.getBoundingClientRect();
    const p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.25));
    const words = el._words || [];
    const lit = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('is-on', i < lit));
  });
  lines.forEach((el) => {
    const r = el.getBoundingClientRect();
    const p = clamp((vh * 0.6 - r.top) / r.height);
    el.querySelector('.process__line i')?.style.setProperty('--lp', p);
  });
  parallax.forEach((el) => {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const p = (r.top + r.height / 2 - vh / 2) / (vh + r.height);
    el.style.transform = `translate3d(0, ${p * -12}%, 0)`;
  });
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);

/* ── 4. Text splitting & reveals ────────────────────────────── */
function splitWords(el, cls = 'w', inner = true) {
  let i = 0;
  const out = [];
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        const glue = n.previousSibling && n.previousSibling.nodeType === 1 && out.length;
        n.textContent.split(/([ \t\n\r]+)/).forEach((part, k) => {
          if (!part) return;
          if (/^[ \t\n\r]+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          if (k === 0 && glue) { // punctuation right after <em>…</em> stays on the same line
            const last = out[out.length - 1];
            (inner ? last.lastChild : last).textContent += part;
            return;
          }
          const w = document.createElement('span');
          w.className = cls;
          if (inner) {
            const s = document.createElement('span');
            s.textContent = part;
            s.style.setProperty('--wi', i++);
            w.appendChild(s);
          } else w.textContent = part;
          out.push(w);
          frag.appendChild(w);
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
  return out;
}
$$('[data-split]').forEach((el) => splitWords(el));
fills.forEach((el) => { el._words = splitWords(el, 'fw', false); });

function countUp(el) {
  const end = +el.dataset.count;
  const dur = reduce ? 1 : 1800;
  const t0 = performance.now();
  const step = (now) => {
    const t = clamp((now - t0) / dur);
    el.textContent = Math.round(end * (1 - Math.pow(2, -10 * t)));
    if (t < 1) requestAnimationFrame(step); else el.textContent = end;
  };
  requestAnimationFrame(step);
}

function startReveals() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      $$('[data-count]', en.target).forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal], [data-split]').forEach((el) => io.observe(el));
  onScroll();
}
document.addEventListener('nya:ready', startReveals, { once: true });

/* ── 5. FAQ accordions ──────────────────────────────────────── */
$$('.faq__q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq__item');
    const open = !item.classList.contains('is-open');
    $$('.faq__item.is-open', item.parentElement).forEach((x) => {
      x.classList.remove('is-open');
      $('.faq__q', x).setAttribute('aria-expanded', 'false');
    });
    item.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
});

/* ── 6. Cursor, magnetic buttons, index hover image ─────────── */
if (fine && !reduce) {
  const cur = $('.cursor');
  const dot = $('.cursor__dot', cur);
  const ring = $('.cursor__ring', cur);
  const label = $('.cursor__label', cur);
  let mx = -100, my = -100, rx = -100, ry = -100;
  addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; cur.classList.add('is-on'); }, { passive: true });
  document.addEventListener('mouseleave', () => cur.classList.remove('is-on'));
  document.addEventListener('mouseover', (e) => {
    const t = e.target.closest('a, button, label, summary, [data-cursor], input, select, textarea');
    cur.classList.toggle('is-hover', !!t);
    const lab = e.target.closest('[data-cursor]');
    cur.classList.toggle('has-label', !!lab);
    label.textContent = lab ? lab.dataset.cursor : '';
  });
  const loop = () => {
    rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loop);
  };
  loop();

  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  const index = $('[data-index]');
  const float = $('.index__float');
  if (index && float) {
    const fimg = $('img', float);
    let fx = 0, fy = 0, tx = 0, ty = 0, raf = 0;
    const follow = () => {
      fx += (tx - fx) * 0.14; fy += (ty - fy) * 0.14;
      float.style.setProperty('--x', fx + 'px'); float.style.setProperty('--y', fy + 'px');
      raf = requestAnimationFrame(follow);
    };
    index.addEventListener('mouseenter', (e) => { fx = tx = e.clientX; fy = ty = e.clientY; float.classList.add('is-on'); raf = requestAnimationFrame(follow); });
    index.addEventListener('mouseleave', () => { float.classList.remove('is-on'); cancelAnimationFrame(raf); });
    index.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
    $$('.index__row', index).forEach((row) => row.addEventListener('mouseenter', () => { if (fimg.src !== row.dataset.img) fimg.src = row.dataset.img; }));
  }
}

/* ── 7. Hero video (responsive 4K) ──────────────────────────── */
const video = $('.hero__video');
if (video) {
  const src = JSON.parse(video.dataset.sources);
  const px = Math.max(screen.width || 0, innerWidth) * Math.min(devicePixelRatio || 1, 2);
  const conn = navigator.connection;
  const saver = conn && (conn.saveData || /(^|-)2g/.test(conn.effectiveType || ''));
  const key = saver ? '720' : px >= 2400 ? '2160' : px >= 1400 ? '1440' : px >= 900 ? '1080' : '720';
  const toggle = $('[data-video-toggle]');
  video.addEventListener('playing', () => video.classList.add('is-playing'));
  if (!reduce) {
    video.src = src[key];
    video.play().catch(() => {});
  } else toggle?.classList.add('is-paused');
  toggle?.addEventListener('click', () => {
    if (!video.src) video.src = src[key];
    if (video.paused) { video.play(); toggle.classList.remove('is-paused'); toggle.setAttribute('aria-label', 'Pause background video'); }
    else { video.pause(); toggle.classList.add('is-paused'); toggle.setAttribute('aria-label', 'Play background video'); }
  });
  new IntersectionObserver(([en]) => {
    if (toggle?.classList.contains('is-paused')) return;
    if (en.isIntersecting) video.play().catch(() => {}); else video.pause();
  }).observe(video);
}

/* ── 8. Three.js scenes (lazy) ──────────────────────────────── */
const heroCanvas = $('[data-hero-three]');
if (heroCanvas && !reduce) import('./hero-three.js').then((m) => m.init(heroCanvas)).catch(() => {});
const globe = $('[data-globe]');
if (globe) {
  const gio = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return;
    gio.disconnect();
    import('./globe.js').then((m) => m.init(globe, $('[data-globe-label]'))).catch(() => {});
  }, { rootMargin: '400px' });
  gio.observe(globe);
}

/* ── 9. Pathway finder ──────────────────────────────────────── */
$$('[data-finder]').forEach((panel) => {
  const data = JSON.parse($('.finder__data', panel).textContent);
  const steps = $$('.finder__step', panel);
  const bar = $('.finder__progress i', panel);
  const go = (n) => {
    steps.forEach((s) => s.classList.toggle('is-active', +s.dataset.step === n));
    bar.style.width = `${(n / 3) * 100}%`;
  };
  $$('[data-path]', panel).forEach((btn) => btn.addEventListener('click', () => {
    const p = data.pathways.find((x) => x.id === btn.dataset.path);
    $('[data-q2]', panel).textContent = p.q;
    $('[data-opts2]', panel).innerHTML = p.options.map(([label, slug], i) => `<button type="button" class="finder__opt" data-slug="${slug}"><span class="finder__opt-n">${String(i + 1).padStart(2, '0')}</span><span>${label}</span>${ARROW}</button>`).join('');
    go(2);
  }));
  $('[data-opts2]', panel).addEventListener('click', (e) => {
    const b = e.target.closest('[data-slug]');
    if (!b) return;
    const slug = b.dataset.slug;
    const s = data.svc[slug];
    $('[data-result]', panel).innerHTML = `<div class="fres">
      <div class="fres__media"><img src="${s.i}" alt=""></div>
      <div class="fres__body">
        <p class="fres__k">Recommended · ${s.k}</p>
        <h3 class="fres__t">${s.t}</h3>
        <p class="fres__d">${s.d}</p>
        <div class="fres__actions">
          <a class="btn btn--gold" href="${ROOT}${s.h}"><span>Explore ${s.t}</span>${ARROW}</a>
          <a class="btn btn--ghost" href="${ROOT}contact.html?service=${slug}"><span>Book consultation</span></a>
        </div>
      </div></div>`;
    go(3);
  });
  $('[data-back]', panel).addEventListener('click', () => go(1));
  $('[data-restart]', panel).addEventListener('click', () => go(1));
  go(1);
});

/* ── 10. Booking form ───────────────────────────────────────── */
const form = $('#bform');
if (form) {
  const steps = $$('.bform__step', form);
  const labels = $$('.bform__steps span', form);
  const bar = $('.bform__bar i', form);
  const select = form.elements.service;
  let cur = 1;
  const show = (n) => {
    cur = n;
    steps.forEach((s) => s.classList.toggle('is-active', +s.dataset.step === n));
    labels.forEach((l, i) => l.classList.toggle('is-active', i < n));
    bar.style.width = `${(n / 3) * 100}%`;
    form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };
  const fieldOk = (el) => {
    const ok = el.checkValidity();
    el.closest('.field, .check')?.classList.toggle('has-error', !ok);
    return ok;
  };
  const validate = (n) => {
    const step = steps[n - 1];
    let ok = true;
    if (n === 1 && !form.querySelector('input[name=area]:checked')) {
      ok = false;
      $('.choices', step).classList.add('shake');
      setTimeout(() => $('.choices', step).classList.remove('shake'), 600);
    }
    $$('input[required]:not([type=radio]), textarea[required]', step).forEach((el) => { if (!fieldOk(el)) ok = false; });
    return ok;
  };
  $$('[data-next]', form).forEach((b) => b.addEventListener('click', () => { if (validate(cur)) show(cur + 1); }));
  $$('[data-prev]', form).forEach((b) => b.addEventListener('click', () => show(cur - 1)));
  $$('input, textarea', form).forEach((el) => el.addEventListener('input', () => el.closest('.has-error') && fieldOk(el)));

  // Keep service list in sync with the chosen area
  const filterServices = () => {
    const area = form.querySelector('input[name=area]:checked')?.value;
    $$('optgroup', select).forEach((g) => { g.hidden = !!area && area !== 'unsure' && g.label.toLowerCase() !== area; });
    const opt = select.selectedOptions[0];
    if (opt && opt.dataset.area && area && area !== 'unsure' && opt.dataset.area !== area) select.value = '';
  };
  $$('input[name=area]', form).forEach((r) => r.addEventListener('change', filterServices));
  select.addEventListener('change', () => {
    const a = select.selectedOptions[0]?.dataset.area;
    if (a) form.querySelector(`input[name=area][value=${a}]`).checked = true;
  });
  const pre = new URLSearchParams(location.search).get('service');
  if (pre && select.querySelector(`option[value="${pre}"]`)) {
    select.value = pre;
    select.dispatchEvent(new Event('change'));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(3)) return;
    const f = form.elements;
    const area = form.querySelector('input[name=area]:checked')?.value || 'unsure';
    const areaLabel = { immigration: 'Immigration', paralegal: 'Paralegal', notary: 'Notary', unsure: 'Not sure yet' }[area];
    const svc = select.selectedOptions[0]?.value ? select.selectedOptions[0].textContent : '';
    const radio = (n) => form.querySelector(`input[name=${n}]:checked`)?.parentElement.querySelector('b').textContent || '—';
    const to = area === 'immigration' ? form.dataset.emailImm : form.dataset.emailLegal;
    const subject = `Consultation request — ${svc || areaLabel} — ${f.first.value} ${f.last.value}`;
    const text = [
      `Name: ${f.first.value} ${f.last.value}`, `Email: ${f.email.value}`, `Phone: ${f.phone.value || '—'}`,
      `Area: ${areaLabel}`, `Service: ${svc || '—'}`, `Currently: ${radio('location')}`,
      `Preferred consultation: ${radio('format')}`, `Preferred date: ${f.date.value || '—'}`, '', 'Situation:', f.message.value,
    ].join('\n');
    location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    steps.forEach((s) => s.classList.remove('is-active'));
    $('.bform__head', form).hidden = true;
    const done = $('[data-done]', form);
    $('[data-done-name]', done).textContent = `, ${f.first.value}`;
    $('[data-done-to]', done).textContent = to;
    done.hidden = false;
  });
}

// Office open/closed status (Toronto time)
const openEl = $('[data-open-status]');
if (openEl) {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Toronto' }));
  const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  const open = (d >= 1 && d <= 5 && h >= 9 && h < 17) || (d === 6 && h >= 9 && h < 12);
  openEl.innerHTML = `<i class="${open ? 'is-open' : ''}"></i>${open ? 'Open now' : 'Closed now — leave a message and we will reply within one business day'}`;
}

/* ── 11. Resources: filters & guide dialog ──────────────────── */
$$('[data-filter]').forEach((tabs) => {
  const target = $(`[data-filter-target="${tabs.dataset.filter}"]`);
  tabs.addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    $$('[data-f]', tabs).forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-selected', String(x === b)); });
    const f = b.dataset.f;
    $$('[data-cat]', target).forEach((it) => {
      const c = it.dataset.cat;
      it.classList.toggle('is-hidden', !(f === 'all' || c === f || c === 'general'));
    });
  });
});
const gmodal = $('#gmodal');
if (gmodal) {
  const guides = JSON.parse($('#guides-data').textContent);
  $$('[data-guide]').forEach((b) => b.addEventListener('click', () => {
    const g = guides[+b.dataset.guide];
    $('[data-g-tag]', gmodal).textContent = `${g.tag} · ${g.time} read`;
    $('[data-g-title]', gmodal).textContent = g.title;
    $('[data-g-sum]', gmodal).textContent = g.summary;
    $('[data-g-points]', gmodal).innerHTML = g.points.map((p) => `<li>${p}</li>`).join('');
    $('[data-g-link]', gmodal).href = ROOT + g.link;
    gmodal.showModal();
  }));
  gmodal.addEventListener('click', (e) => { if (e.target === gmodal || e.target.closest('[data-close]')) gmodal.close(); });
}

/* ── 12. Misc ───────────────────────────────────────────────── */
$$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
onScroll();
