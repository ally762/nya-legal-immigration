import { site, areas, services, inArea, px, IMG } from './content.mjs';

// ── icons ────────────────────────────────────────────────────
export const ic = {
  arrow: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrowUR: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chev: '<svg class="i i--chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  phone: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  mail: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  pin: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  clock: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  plus: '<svg class="i i--plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  check: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  star: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l1.9 8.1L22 12l-8.1 1.9L12 22l-1.9-8.1L2 12l8.1-1.9z" fill="currentColor"/></svg>',
  video: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m16 10 5-3v10l-5-3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  car: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16V11l2-5h10l2 5v5M3 16h18v3h-3v-1H6v1H3zM5 11h14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
};

export const emblem = (cls = '') => `<svg class="emblem ${cls}" viewBox="0 0 48 60" aria-hidden="true" fill="none"><defs><linearGradient id="eg${cls.replace(/\W/g, '')}" x1="0" y1="0" x2="48" y2="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#F1DFB6"/><stop offset=".5" stop-color="#C8A46B"/><stop offset="1" stop-color="#9A7A45"/></linearGradient></defs><g stroke="url(#eg${cls.replace(/\W/g, '')})"><path class="emblem__arch" d="M4 58V22a20 20 0 0 1 40 0v36" stroke-width="1.4"/><path class="emblem__arch2" d="M9 58V23a15 15 0 0 1 30 0v35" stroke-width=".7" opacity=".7"/><path class="emblem__base" d="M1.5 58.3h45" stroke-width="1.4"/></g><g class="emblem__fill" fill="url(#eg${cls.replace(/\W/g, '')})"><path class="emblem__star" d="M24 9.5l1.15 4.35L29.5 15l-4.35 1.15L24 20.5l-1.15-4.35L18.5 15l4.35-1.15z"/><rect x="15.2" y="26" width="1.5" height="24"/><polygon points="15.2,26 18.9,26 33,50 29.3,50"/><rect x="31.5" y="26" width="1.5" height="24.2"/><rect x="12.6" y="25.4" width="6.2" height="1.2"/><rect x="29.1" y="25.4" width="6.4" height="1.2"/><rect x="12.6" y="49.4" width="6.2" height="1.2"/></g></svg>`;

export const img = (path, alt = '', { w = 1600, cls = '', eager = false } = {}) =>
  `<img class="${cls}" src="${px(path, w)}" srcset="${px(path, 800)} 800w, ${px(path, 1280)} 1280w, ${px(path, w)} ${w}w" sizes="100vw" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

export const svcHref = (r, s) => `${r}${s.area}/${s.slug}.html`;
export const navName = (s) => s.navTitle || s.title;

// ── document head ────────────────────────────────────────────
export function head({ r, title, desc, page, schema = '' }) {
  const fullTitle = title ? `${title} — ${site.name}` : `${site.name} — Immigration Consultant, Paralegal & Notary in Toronto`;
  return `<!DOCTYPE html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${fullTitle}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#120405">
<meta property="og:type" content="website">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${px(IMG.torontoWinter, 1200)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.pexels.com">
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Manrope:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}assets/css/main.css">
<script>(function(d){d.className+=' js';try{d.className+=sessionStorage.getItem('nya-visited')?' is-returning':' is-first'}catch(e){d.className+=' is-returning'}})(document.documentElement)</script>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"}}</script>
<script type="module" src="${r}assets/js/main.js"></script>
${schema}
</head>
<body data-root="${r}" data-page="${page}">
<a class="skip" href="#main">Skip to content</a>
${loader()}
<div class="pt" id="pt" aria-hidden="true"><div class="pt__panel">${emblem('pt__emblem')}</div></div>
<div class="grain" aria-hidden="true"></div>
<div class="progress" aria-hidden="true"><i></i></div>
<div class="cursor" aria-hidden="true"><i class="cursor__dot"></i><i class="cursor__ring"><b class="cursor__label"></b></i></div>
`;
}

function loader() {
  const brand = 'NYA · LEGAL & IMMIGRATION'.split('').map((c, i) => c === ' ' ? '<span class="sp"> </span>' : `<span style="--i:${i}">${c}</span>`).join('');
  return `<div class="loader" id="loader" aria-hidden="true">
  <div class="loader__stage">
    <p class="loader__brand">${brand}</p>
    <div class="loader__count"><span class="loader__num" data-n="00">00</span><span class="loader__unit">%</span></div>
    <p class="loader__words"><span>Immigration</span><i></i><span>Paralegal</span><i></i><span>Notary</span></p>
  </div>
  <div class="loader__foot"><span>Toronto, Ontario</span><span class="loader__bar"><i></i></span><span>43.65° N · 79.38° W</span></div>
  ${emblem('loader__emblem')}
</div>`;
}

// ── header ───────────────────────────────────────────────────
function mega(r, key) {
  const a = areas[key];
  const list = inArea(key).map((s, i) => `<li><a class="mega__link" href="${svcHref(r, s)}"><span class="mega__num">${String(i + 1).padStart(2, '0')}</span><span class="mega__txt"><b>${navName(s)}</b><small>${s.short}</small></span>${ic.arrowUR}</a></li>`).join('');
  return `<div class="mega" id="mega-${key}">
    <div class="mega__inner container">
      <div class="mega__intro">
        <p class="eyebrow">${a.num} — ${a.name}</p>
        <p class="mega__title">${a.long.replace(a.name, `<em>${a.name}</em>`)}</p>
        <p class="mega__blurb">${a.blurb}</p>
        <a class="link-arrow" href="${r}${key}/index.html">Explore ${a.name.toLowerCase()} ${ic.arrow}</a>
      </div>
      <ul class="mega__list">${list}</ul>
      <a class="mega__card" href="${r}contact.html">
        <span class="mega__card-media">${img(a.image, '', { w: 800 })}</span>
        <span class="mega__card-body"><small>${a.credential}</small><b>Book a free 15-minute consultation</b>${ic.arrow}</span>
      </a>
    </div>
  </div>`;
}

export function header(r, page) {
  const cur = (p) => (page === p || page.startsWith(p + '/') ? ' aria-current="page"' : '');
  const megaItem = (key) => `<li class="nav__item has-mega" data-mega>
      <a class="nav__link" href="${r}${key}/index.html"${cur(key)} aria-haspopup="true">${areas[key].name}${ic.chev}</a>
      ${mega(r, key)}
    </li>`;
  const mGroup = (key) => `<details class="mnav__group">
      <summary><span>${areas[key].name}</span>${ic.plus}</summary>
      <ul>
        <li><a href="${r}${key}/index.html">Overview</a></li>
        ${inArea(key).map((s) => `<li><a href="${svcHref(r, s)}">${navName(s)}</a></li>`).join('')}
      </ul>
    </details>`;
  return `<header class="hdr" id="hdr">
  <div class="hdr__bar container">
    <a class="brand" href="${r}index.html" aria-label="${site.name} — home">
      ${emblem('brand__mark')}
      <span class="brand__text"><span class="brand__name">NYA</span><span class="brand__sub">Legal · Immigration · Notary</span></span>
    </a>
    <nav class="nav" aria-label="Primary">
      <ul class="nav__list">
        ${megaItem('immigration')}
        ${megaItem('paralegal')}
        ${megaItem('notary')}
        <li class="nav__item"><a class="nav__link" href="${r}about.html"${cur('about')}>About</a></li>
        <li class="nav__item"><a class="nav__link" href="${r}resources.html"${cur('resources')}>Resources</a></li>
        <li class="nav__item"><a class="nav__link" href="${r}contact.html"${cur('contact')}>Contact</a></li>
      </ul>
    </nav>
    <div class="hdr__actions">
      <a class="hdr__phone" href="${site.phoneHref}">${ic.phone}<span>${site.phone}</span></a>
      <a class="btn btn--gold btn--sm" href="${r}contact.html" data-magnetic><span>Book consultation</span></a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mnav"><span class="burger__lines"><i></i><i></i></span><span class="sr-only">Menu</span></button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" aria-hidden="true">
  <div class="mnav__inner">
    <nav class="mnav__nav" aria-label="Mobile">
      <a class="mnav__top" href="${r}index.html">Home</a>
      ${mGroup('immigration')}
      ${mGroup('paralegal')}
      ${mGroup('notary')}
      <a class="mnav__top" href="${r}about.html">About</a>
      <a class="mnav__top" href="${r}resources.html">Resources</a>
      <a class="mnav__top" href="${r}contact.html">Contact</a>
    </nav>
    <div class="mnav__foot">
      <a class="btn btn--gold" href="${r}contact.html"><span>Book a free consultation</span>${ic.arrow}</a>
      <a href="${site.phoneHref}">${site.phone}</a>
      <p>${site.address1}, ${site.address2}, ${site.address3}</p>
    </div>
  </div>
</div>`;
}

// ── shared blocks ────────────────────────────────────────────
export function crumbs(r, items) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="${r}index.html">Home</a></li>${items.map(([label, href]) => href ? `<li><a href="${href}">${label}</a></li>` : `<li aria-current="page">${label}</li>`).join('')}</ol></nav>`;
}

export function pageHero({ r, kicker, title, intro, image, crumb, actions = '', facts = null, size = 'md', num = '' }) {
  return `<section class="phero phero--${size}" data-hero>
  <div class="phero__media" data-parallax>${img(image, '', { w: 2000, eager: true })}</div>
  <div class="phero__veil"></div>
  <div class="container phero__inner">
    ${crumb}
    <p class="eyebrow eyebrow--light" data-reveal>${num ? `<span class="eyebrow__num">${num}</span>` : ''}${kicker}</p>
    <h1 class="phero__title" data-split>${title}</h1>
    <p class="phero__intro" data-reveal style="--d:.25s">${intro}</p>
    ${actions ? `<div class="phero__actions" data-reveal style="--d:.35s">${actions}</div>` : ''}
  </div>
  ${facts ? `<dl class="phero__facts container" data-reveal style="--d:.45s">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
</section>`;
}

export function faqList(items, { dark = false } = {}) {
  return `<div class="faq${dark ? ' faq--dark' : ''}">${items.map((f, i) => `
    <div class="faq__item" data-reveal data-cat="${f.cat || ''}">
      <button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-${f.id || i}"><span class="faq__n">${String(i + 1).padStart(2, '0')}</span><span class="faq__qt">${f.q}</span>${ic.plus}</button>
      <div class="faq__a" id="faq-${f.id || i}" role="region"><div><p>${f.a}</p></div></div>
    </div>`).join('')}</div>`;
}

export function ctaBand(r, { title = 'Your next chapter starts with <em>one conversation</em>.', eyebrow = 'Free 15-minute consultation', image = IMG.wing } = {}) {
  return `<section class="cta">
  <div class="cta__media" data-parallax>${img(image, '', { w: 2000 })}</div>
  <div class="cta__veil"></div>
  <div class="container cta__inner">
    ${emblem('cta__emblem')}
    <p class="eyebrow eyebrow--light eyebrow--center" data-reveal>${eyebrow}</p>
    <h2 class="cta__title" data-split>${title}</h2>
    <p class="cta__text" data-reveal>Tell us what you are facing. In fifteen minutes you will know your options, the likely timeline and exactly what we would charge — with no obligation.</p>
    <div class="cta__actions" data-reveal>
      <a class="btn btn--gold btn--lg" href="${r}contact.html" data-magnetic><span>Book your consultation</span>${ic.arrow}</a>
      <a class="btn btn--ghost btn--lg" href="${site.phoneHref}" data-magnetic>${ic.phone}<span>${site.phone}</span></a>
    </div>
  </div>
</section>`;
}

export function marquee(items, cls = '') {
  const row = items.map((t) => `<span>${t}</span>${ic.star}`).join('');
  return `<div class="marquee ${cls}" aria-hidden="true"><div class="marquee__track"><div class="marquee__row">${row}</div><div class="marquee__row">${row}</div></div></div>`;
}

// ── footer ───────────────────────────────────────────────────
export function footer(r) {
  const col = (key) => `<div class="ftr__col">
      <p class="ftr__h">${areas[key].name}</p>
      <ul>${inArea(key).map((s) => `<li><a href="${svcHref(r, s)}">${navName(s)}</a></li>`).join('')}</ul>
    </div>`;
  return `<footer class="ftr">
  <div class="container">
    <div class="ftr__top">
      <h2 class="ftr__title" data-split>Let’s talk about <em>your next chapter</em>.</h2>
      <div class="ftr__contact" data-reveal>
        <a class="ftr__big" href="${site.phoneHref}">${site.phone}</a>
        <a class="ftr__mail" href="mailto:${site.emailLegal}">${site.emailLegal}</a>
        <a class="ftr__mail" href="mailto:${site.emailImmigration}">${site.emailImmigration}</a>
      </div>
    </div>
    <div class="ftr__grid">
      <div class="ftr__col ftr__col--brand">
        <a class="brand brand--footer" href="${r}index.html" aria-label="${site.name} — home">${emblem('brand__mark')}<span class="brand__text"><span class="brand__name">NYA</span><span class="brand__sub">Legal · Immigration · Notary</span></span></a>
        <p class="ftr__about">Immigration, paralegal and notary services under one roof — led by ${site.founder}, RCIC, Licensed Paralegal and Notary Public.</p>
        <a class="btn btn--gold btn--sm" href="${r}contact.html"><span>Book a free consultation</span></a>
      </div>
      ${col('immigration')}
      ${col('paralegal')}
      ${col('notary')}
      <div class="ftr__col">
        <p class="ftr__h">Visit</p>
        <address>${site.address1}<br>${site.address2}<br>${site.address3}</address>
        <a class="link-arrow link-arrow--sm" href="${site.mapsUrl}" target="_blank" rel="noopener">Get directions ${ic.arrowUR}</a>
        <p class="ftr__h ftr__h--sp">Hours</p>
        <ul class="ftr__hours">${site.hours.map(([d, h]) => `<li><span>${d}</span><span>${h}</span></li>`).join('')}</ul>
      </div>
    </div>
    <div class="ftr__creds">
      <span>${ic.star} Regulated Canadian Immigration Consultant — CICC</span>
      <span>${ic.star} Licensed Paralegal — Law Society of Ontario</span>
      <span>${ic.star} Notary Public — Province of Ontario</span>
    </div>
    <div class="ftr__word" aria-hidden="true">NYA</div>
    <div class="ftr__bottom">
      <p>© <span data-year>2026</span> ${site.legalName}. Formerly NYA Immigration Services and NYA Legal &amp; Notary Services.</p>
      <nav aria-label="Footer"><a href="${r}about.html">About</a><a href="${r}resources.html">Resources &amp; FAQ</a><a href="${r}contact.html">Contact</a><a href="${r}legal.html">Disclaimer &amp; Privacy</a></nav>
    </div>
    <p class="ftr__disclaimer">The information on this website is general information only and is not legal or immigration advice. Reading it does not create a representative–client relationship. For advice on your situation, book a consultation.</p>
  </div>
</footer>
<div class="mbar" aria-label="Quick actions">
  <a href="${site.phoneHref}">${ic.phone}<span>Call</span></a>
  <a class="mbar__cta" href="${r}contact.html"><span>Book free consultation</span>${ic.arrow}</a>
</div>
</body>
</html>`;
}
