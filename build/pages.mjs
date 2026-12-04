import { site, areas, services, bySlug, inArea, faqs, guides, pathways, px, IMG, HERO_VIDEO } from './content.mjs';
import { ic, emblem, img, svcHref, navName, head, header, footer, crumbs, pageHero, faqList, ctaBand, marquee } from './partials.mjs';

const page = (o, body, { cta = true } = {}) =>
  head(o) + header(o.r, o.page) + `<main id="main">${body}${cta ? ctaBand(o.r, o.ctaOpts) : ''}</main>` + footer(o.r);

const btnBook = (r, label = 'Book a free consultation') => `<a class="btn btn--gold btn--lg" href="${r}contact.html" data-magnetic><span>${label}</span>${ic.arrow}</a>`;
const btnCall = () => `<a class="btn btn--ghost btn--lg" href="${site.phoneHref}" data-magnetic>${ic.phone}<span>${site.phone}</span></a>`;

const stats = (light = true) => `<div class="stats${light ? '' : ' stats--dark'}">
  <div class="stat" data-reveal><span class="stat__n"><span data-count="500">0</span><sup>+</sup></span><span class="stat__l">Cases handled</span></div>
  <div class="stat" data-reveal style="--d:.08s"><span class="stat__n"><span data-count="15">0</span><sup>+</sup></span><span class="stat__l">Years of experience</span></div>
  <div class="stat" data-reveal style="--d:.16s"><span class="stat__n"><span data-count="50">0</span><sup>+</sup></span><span class="stat__l">Countries served</span></div>
  <div class="stat" data-reveal style="--d:.24s"><span class="stat__n"><span data-count="3">0</span></span><span class="stat__l">Regulated credentials</span></div>
</div>`;

const founderBlock = (r, { about = false } = {}) => `<section class="founder sec sec--dark">
  <div class="container founder__grid">
    <div class="founder__portrait" data-reveal>
      <!-- Replace this monogram card with a professional headshot of Nabila Yasmeen when available -->
      <div class="portrait">
        <div class="portrait__arches"><i></i><i></i><i></i></div>
        ${emblem('portrait__emblem')}
        <span class="portrait__mono">N<em>Y</em></span>
        <span class="portrait__cap">Nabila Yasmeen · Founder</span>
      </div>
      <div class="founder__badge"><span class="founder__badge-n">15<sup>+</sup></span><span>years guiding<br>clients to Canada</span></div>
    </div>
    <div class="founder__copy">
      <p class="eyebrow" data-reveal>Meet your advocate</p>
      <h2 class="h2" data-split>Nabila <em>Yasmeen</em></h2>
      <p class="founder__role" data-reveal>Founder · RCIC · Licensed Paralegal · Notary Public</p>
      <p class="lead" data-reveal>Nabila founded NYA on a simple conviction: people facing life-changing paperwork deserve an advocate who is qualified, honest and genuinely on their side.</p>
      <p data-reveal>With a BA in Law, a paralegal diploma and three separate regulated credentials, she brings a rare breadth to every file. Clients come to her for a visa and return for a tribunal hearing, a sponsorship or a notarized document — because she treats each matter with the same rigour, and each person with the same care.</p>
      ${about ? `<p data-reveal>Her immigration practice spans Express Entry and provincial nominations, family reunification, work and study permits, visitor and Super Visas, and refugee protection. Her paralegal and notary practice serves individuals and small businesses across Ontario.</p>` : ''}
      <ul class="creds" data-reveal>
        <li>${ic.check}<span><b>Regulated Canadian Immigration Consultant</b><small>College of Immigration and Citizenship Consultants</small></span></li>
        <li>${ic.check}<span><b>Licensed Paralegal</b><small>Law Society of Ontario</small></span></li>
        <li>${ic.check}<span><b>Notary Public</b><small>Province of Ontario</small></span></li>
        <li>${ic.check}<span><b>BA Law · Paralegal Graduate</b><small>Academic foundation</small></span></li>
      </ul>
      <div class="founder__foot" data-reveal>
        <span class="signature">Nabila Yasmeen</span>
        ${about ? btnBook(r, 'Book with Nabila') : `<a class="link-arrow" href="${r}about.html">More about NYA ${ic.arrow}</a>`}
      </div>
    </div>
  </div>
</section>`;

const finderBlock = (r) => {
  const svcMap = Object.fromEntries(services.map((s) => [s.slug, { t: s.title, k: areas[s.area].name, d: s.short, h: `${s.area}/${s.slug}.html`, i: px(s.image, 900) }]));
  const data = JSON.stringify({ pathways: pathways.map(({ id, label, q, options }) => ({ id, label, q, options })), svc: svcMap }).replace(/</g, '\\u003c');
  return `<section class="finder sec sec--royal" id="pathway">
  <div class="container finder__grid">
    <div class="finder__intro">
      <p class="eyebrow eyebrow--light" data-reveal>Pathway finder</p>
      <h2 class="h2" data-split>Not sure where to <em>begin?</em></h2>
      <p class="lead" data-reveal>Answer two quick questions and we will point you to the right service — then confirm it together in a free consultation.</p>
      <p class="finder__note" data-reveal>General guidance only — not legal or immigration advice.</p>
    </div>
    <div class="finder__panel" data-finder data-reveal>
      <script type="application/json" class="finder__data">${data}</script>
      <div class="finder__progress"><i></i></div>
      <div class="finder__step is-active" data-step="1">
        <p class="finder__q"><span>Step 1 of 2</span>What would you like to do?</p>
        <div class="finder__opts">${pathways.map((p, i) => `<button type="button" class="finder__opt" data-path="${p.id}"><span class="finder__opt-n">${String(i + 1).padStart(2, '0')}</span><span>${p.label}</span>${ic.arrow}</button>`).join('')}</div>
      </div>
      <div class="finder__step" data-step="2">
        <p class="finder__q"><span>Step 2 of 2</span><b data-q2></b></p>
        <div class="finder__opts" data-opts2></div>
        <button type="button" class="finder__back" data-back>← Back</button>
      </div>
      <div class="finder__step" data-step="3">
        <div class="finder__result" data-result></div>
        <button type="button" class="finder__back" data-restart>↺ Start again</button>
      </div>
    </div>
  </div>
</section>`;
};

const processBlock = (title, steps, { dark = false, eyebrow = 'How it works' } = {}) => `<section class="process sec ${dark ? 'sec--dark' : 'sec--ivory'}">
  <div class="container process__grid">
    <div class="process__head">
      <p class="eyebrow" data-reveal>${eyebrow}</p>
      <h2 class="h2" data-split>${title}</h2>
    </div>
    <ol class="process__steps" data-steps>
      <span class="process__line" aria-hidden="true"><i></i></span>
      ${steps.map(([t, d], i) => `<li class="step" data-reveal><span class="step__n">${String(i + 1).padStart(2, '0')}</span><div><h3 class="step__t">${t}</h3><p>${d}</p></div></li>`).join('')}
    </ol>
  </div>
</section>`;

const svcCard = (r, s, i) => `<a class="scard" href="${svcHref(r, s)}" data-reveal style="--d:${(i % 3) * 0.08}s" data-cursor="View">
  <span class="scard__media">${img(s.image, '', { w: 900 })}</span>
  <span class="scard__body">
    <span class="scard__top"><span class="scard__n">${String(i + 1).padStart(2, '0')}</span><span class="scard__k">${s.kicker}</span></span>
    <span class="scard__t">${s.title}</span>
    <span class="scard__d">${s.short}</span>
    <span class="scard__go">Learn more ${ic.arrow}</span>
  </span>
</a>`;

// ═════════════════════════════════════════════════════════════
//  HOME
// ═════════════════════════════════════════════════════════════
export function home() {
  const r = '';
  const schema = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'LegalService', name: site.legalName,
    description: 'Regulated Canadian Immigration Consultant, Licensed Paralegal and Notary Public in Etobicoke, Toronto.',
    telephone: '+1-647-913-0786', email: site.emailLegal, founder: { '@type': 'Person', name: site.founder },
    address: { '@type': 'PostalAddress', streetAddress: '998 Martin Grove Rd, Suite 411', addressLocality: 'Etobicoke', addressRegion: 'ON', postalCode: 'M9W 4V8', addressCountry: 'CA' },
    openingHours: ['Mo-Fr 09:00-17:00', 'Sa 09:00-12:00'], areaServed: ['Ontario', 'Canada'],
  })}</script>`;

  const imm = inArea('immigration');
  const body = `
<section class="hero" data-hero>
  <div class="hero__media" style="background-image:url('${HERO_VIDEO.poster}')">
    <video class="hero__video" muted playsinline loop preload="none" poster="${HERO_VIDEO.poster}" data-sources='${JSON.stringify(HERO_VIDEO.sources)}' aria-hidden="true"></video>
    <canvas class="hero__three" data-hero-three aria-hidden="true"></canvas>
  </div>
  <div class="hero__veil"></div>
  <div class="container hero__inner">
    <div class="hero__top">
      <p class="hero__kicker"><span>RCIC</span><i></i><span>Licensed Paralegal</span><i></i><span>Notary Public</span></p>
      <p class="hero__coords">Toronto, Ontario · 43.65° N, 79.38° W</p>
    </div>
    <h1 class="hero__title" aria-label="One trusted advocate for every chapter of your Canadian story.">
      <span class="line" aria-hidden="true"><span>One trusted advocate</span></span>
      <span class="line" aria-hidden="true"><span>for every chapter of</span></span>
      <span class="line" aria-hidden="true"><span>your <em>Canadian story.</em></span></span>
    </h1>
    <div class="hero__row">
      <p class="hero__lead">Immigration, paralegal representation and notary services under one roof — led by ${site.founder}, Regulated Canadian Immigration Consultant and Licensed Paralegal.</p>
      <div class="hero__actions">
        ${btnBook(r)}
        <a class="btn btn--ghost btn--lg" href="#pathway" data-magnetic><span>Find your pathway</span></a>
      </div>
    </div>
  </div>
  <nav class="hero__pillars" aria-label="Practice areas">
    ${Object.values(areas).map((a) => `<a class="hero__pillar" href="${a.key}/index.html"><span class="hero__pillar-n">${a.num}</span><span class="hero__pillar-t">${a.name}</span><span class="hero__pillar-d">${{ immigration: 'PR · Family · Work · Study', paralegal: 'Courts & tribunals', notary: 'Same-day documents' }[a.key]}</span>${ic.arrowUR}</a>`).join('')}
  </nav>
  <button class="hero__toggle" type="button" aria-label="Pause background video" data-video-toggle><i></i><i></i></button>
  <div class="hero__scroll" aria-hidden="true"><span>Scroll</span><i></i></div>
</section>

${marquee(['Regulated Canadian Immigration Consultant', 'Licensed Paralegal — Law Society of Ontario', 'Notary Public — Province of Ontario', '500+ cases handled', 'Clients from 50+ countries', 'Virtual &amp; in-person', 'Free 15-minute consultation'])}

<section class="manifesto sec sec--ivory">
  <div class="container">
    <p class="eyebrow" data-reveal>The NYA difference</p>
    <p class="manifesto__text" data-fill>Expert legal help should never be a privilege. For more than fifteen years we have guided families, workers, students and small businesses through Canada’s most consequential paperwork — with an <em>honest assessment first</em>, fees quoted up front and plain language, always.</p>
    ${stats()}
  </div>
</section>

<section class="pillars sec sec--dark">
  <div class="container">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" data-reveal>Three disciplines · One advocate</p>
        <h2 class="h2" data-split>Everything you need, <em>under one roof</em>.</h2>
      </div>
      <p class="lead" data-reveal>NYA Immigration Services and NYA Legal &amp; Notary Services are now one practice. One trusted relationship for the visa, the hearing and the signature.</p>
    </div>
    <div class="pillars__grid">
      ${Object.values(areas).map((a, i) => `<a class="pillar" href="${a.key}/index.html" data-reveal style="--d:${i * 0.1}s" data-cursor="Explore">
        <span class="pillar__media">${img(a.image, '', { w: 1000 })}</span>
        <span class="pillar__body">
          <span class="pillar__num">${a.num}</span>
          <span class="pillar__cred">${a.credential}</span>
          <span class="pillar__t">${a.name}</span>
          <span class="pillar__d">${a.blurb}</span>
          <span class="pillar__list">${inArea(a.key).slice(0, 6).map((s) => `<span>${navName(s)}</span>`).join('')}</span>
          <span class="pillar__go">Explore ${a.name.toLowerCase()} ${ic.arrow}</span>
        </span>
      </a>`).join('')}
    </div>
  </div>
</section>

<section class="programs sec sec--ivory">
  <div class="container">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" data-reveal><span class="eyebrow__num">01</span>Immigration</p>
        <h2 class="h2" data-split>Seven pathways to <em>Canada</em>.</h2>
      </div>
      <p class="lead" data-reveal>From permanent residence to protection, every application is built on strategy — not templates — and prepared by a Regulated Canadian Immigration Consultant.</p>
    </div>
    <ul class="index" data-index>
      ${imm.map((s, i) => `<li data-reveal><a class="index__row" href="${svcHref(r, s)}" data-img="${px(s.image, 900)}"><span class="index__n">${String(i + 1).padStart(2, '0')}</span><span class="index__t">${s.title}</span><span class="index__k">${s.kicker}</span><span class="index__a">${ic.arrowUR}</span></a></li>`).join('')}
    </ul>
    <div class="index__float" aria-hidden="true"><img alt=""></div>
  </div>
</section>

<section class="reach sec sec--noir">
  <div class="container reach__grid">
    <div class="reach__copy">
      <p class="eyebrow eyebrow--light" data-reveal>Global reach</p>
      <h2 class="h2" data-split>From <em>50+ countries</em> to one address in Toronto.</h2>
      <p class="lead" data-reveal>Our clients have come from across Asia, Africa, the Middle East, Europe and the Americas. Wherever your story starts, we meet you there — in person, by phone or by video.</p>
      <ul class="reach__list" data-reveal>
        <li><b>${ic.video}</b><span><strong>Virtual consultations</strong>Secure video and phone appointments, wherever you are.</span></li>
        <li><b>${ic.pin}</b><span><strong>Etobicoke office</strong>${site.address1}, ${site.address2}.</span></li>
        <li><b>${ic.car}</b><span><strong>Mobile notary</strong>We come to you across the Greater Toronto Area.</span></li>
      </ul>
    </div>
    <div class="reach__globe" data-reveal>
      <canvas data-globe aria-label="Interactive globe showing client journeys to Toronto" role="img"></canvas>
      <div class="reach__ring" aria-hidden="true"></div>
      <span class="reach__hint">Drag to explore</span>
      <span class="reach__label" data-globe-label>Toronto</span>
    </div>
  </div>
</section>

<section class="split sec sec--parch">
  <div class="container">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" data-reveal><span class="eyebrow__num">02 · 03</span>Paralegal &amp; Notary</p>
        <h2 class="h2" data-split>In court. At tribunal. <em>On paper.</em></h2>
      </div>
      <p class="lead" data-reveal>Licensed representation for the disputes that disrupt everyday life — and certified documents, often the same day.</p>
    </div>
    <div class="split__grid">
      ${['paralegal', 'notary'].map((k) => `<div class="split__col" data-reveal>
        <div class="split__head"><span class="split__n">${areas[k].num}</span><div><h3>${areas[k].long}</h3><p>${areas[k].credential}</p></div></div>
        <ul class="split__list">${inArea(k).map((s) => `<li><a href="${svcHref(r, s)}"><span>${navName(s)}</span><small>${s.short}</small>${ic.arrowUR}</a></li>`).join('')}</ul>
        <a class="link-arrow" href="${k}/index.html">All ${areas[k].name.toLowerCase()} services ${ic.arrow}</a>
      </div>`).join('')}
    </div>
  </div>
</section>

${finderBlock(r)}

${processBlock('A calm, clear process — <em>from first call to final answer</em>.', [
    ['Free 15-minute consultation', 'Tell us what you are facing. We listen, ask the right questions and give you an honest read on your options.'],
    ['Strategy &amp; a fixed quote', 'You receive a clear plan, a realistic timeline and a fee quoted up front — no surprises later.'],
    ['Meticulous preparation', 'We gather, check and organise every document so your file is complete, consistent and persuasive.'],
    ['Representation to the finish', 'We submit, respond, appear and advocate — and keep you informed in plain language at every step.'],
  ], { eyebrow: 'How we work' })}

${founderBlock(r)}

<section class="quote sec sec--ivory">
  <div class="container quote__inner">
    <p class="eyebrow eyebrow--center" data-reveal>Client words</p>
    <span class="quote__mark" aria-hidden="true">“</span>
    <blockquote class="quote__text" data-split>An absolute <em>lifesaver</em>.</blockquote>
    <p class="quote__by" data-reveal><b>Hee-Jin O.</b> — now a Canadian citizen</p>
    <ul class="values" data-reveal>
      <li><span>01</span>Trustworthy</li><li><span>02</span>Reliable</li><li><span>03</span>Professional</li><li><span>04</span>Compassionate</li>
    </ul>
  </div>
</section>

<section class="faqs sec sec--dark">
  <div class="container faqs__grid">
    <div class="faqs__head">
      <p class="eyebrow" data-reveal>Good to know</p>
      <h2 class="h2" data-split>Questions, <em>answered</em>.</h2>
      <p class="lead" data-reveal>Straight answers to what clients ask us most. Need something specific? Ask us directly.</p>
      <a class="link-arrow" href="resources.html#faq" data-reveal>All questions &amp; guides ${ic.arrow}</a>
    </div>
    ${faqList([faqs[1], faqs[6], faqs[2], faqs[9], faqs[8], faqs[12]].map((f, i) => ({ ...f, id: 'h' + i })), { dark: true })}
  </div>
</section>`;

  return page({ r, page: 'home', desc: 'NYA Legal & Immigration — Regulated Canadian Immigration Consultant, Licensed Paralegal and Notary Public in Etobicoke, Toronto. Book a free 15-minute consultation.', schema }, body);
}

// ═════════════════════════════════════════════════════════════
//  ABOUT
// ═════════════════════════════════════════════════════════════
export function about() {
  const r = '';
  const body = `
${pageHero({ r, kicker: 'About NYA', title: 'Guided by expertise. <em>Driven by purpose.</em>', intro: 'A Toronto practice built on one belief: quality legal and immigration help should be accessible to everyone — not just those who can afford a large firm.', image: IMG.cityHallNight, crumb: crumbs(r, [['About']]), actions: btnBook(r) + btnCall(), size: 'lg' })}

<section class="story sec sec--ivory">
  <div class="container story__grid">
    <div class="story__head">
      <p class="eyebrow" data-reveal>Our story</p>
      <h2 class="h2" data-split>Two practices. <em>One promise.</em></h2>
    </div>
    <div class="story__body">
      <p class="lead" data-reveal>NYA began with a passion for helping people build a future in Canada — and a deep understanding of what is at stake when they do.</p>
      <p data-reveal>Over more than fifteen years, ${site.founder} has guided hundreds of individuals and families through Express Entry, family reunification, work and study permits, visits and protection claims. Along the way, clients kept asking for help with the rest of life in Canada: a traffic ticket, a dispute with a landlord, an unpaid invoice, a document that needed a notary’s seal.</p>
      <p data-reveal>So the practice grew. NYA Immigration Services and NYA Legal &amp; Notary Services are now one firm — <strong>${site.legalName}</strong> — offering regulated immigration advice, licensed paralegal representation and notary services under one roof, with the same values throughout.</p>
      <div class="story__sig" data-reveal><span class="signature">Nabila Yasmeen</span><small>Founder</small></div>
    </div>
  </div>
  <div class="container">${stats()}</div>
</section>

${founderBlock(r, { about: true })}

<section class="values-sec sec sec--ivory">
  <div class="container">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" data-reveal>What we stand for</p>
        <h2 class="h2" data-split>Four values. <em>Every file.</em></h2>
      </div>
      <p class="lead" data-reveal>Our name is on every application we file and every hearing we attend. These are the standards we hold ourselves to.</p>
    </div>
    <div class="vgrid">
      ${[
    ['Trustworthy', 'Honesty and integrity in every interaction. We act in your best interest — and tell you the truth about your chances, even when it is not what you hoped to hear.'],
    ['Reliable', 'Consistent, dependable service at every stage. Deadlines are met, calls are returned and you always know what happens next.'],
    ['Professional', 'Rigour from the first consultation to the final decision. We are regulated, insured and accountable to the standards of our professions.'],
    ['Compassionate', 'Immigration and legal problems are human problems. We never forget the family, the livelihood or the future behind each file.'],
  ].map(([t, d], i) => `<article class="vcard" data-reveal style="--d:${i * 0.08}s"><span class="vcard__n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="principles sec sec--royal">
  <div class="container">
    <div class="sec__head">
      <p class="eyebrow eyebrow--light" data-reveal>How we work</p>
      <h2 class="h2" data-split>Three promises we <em>put in writing</em>.</h2>
    </div>
    <div class="pgrid">
      ${[
    ['Honest assessment first', 'Before you pay anything, we tell you what is realistically achievable. No false promises, no guarantees no one can make.'],
    ['Transparent fees', 'You receive a clear quote for your matter up front — and we stick to it. Government and tribunal fees are explained in advance.'],
    ['Clear communication', 'Plain language, prompt replies and regular updates. You will always understand where your file stands and why.'],
  ].map(([t, d], i) => `<article class="pcard" data-reveal style="--d:${i * 0.1}s"><span class="pcard__n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="credentials sec sec--parch">
  <div class="container">
    <div class="sec__head sec__head--center">
      <p class="eyebrow eyebrow--center" data-reveal>Regulated &amp; accountable</p>
      <h2 class="h2" data-split>Three credentials. <em>Full accountability.</em></h2>
    </div>
    <div class="plaques">
      ${[
    ['Immigration', 'Regulated Canadian Immigration Consultant', 'Licensed by the College of Immigration and Citizenship Consultants (CICC), the federal regulator of immigration consultants. Authorised to advise and represent clients before IRCC and the Immigration and Refugee Board.'],
    ['Paralegal', 'Licensed Paralegal', 'Licensed by the Law Society of Ontario, bound by its Rules of Professional Conduct and covered by professional liability insurance. Authorised to represent clients in Small Claims Court, provincial offences matters and Ontario tribunals.'],
    ['Notary', 'Notary Public', 'Appointed as a Notary Public in the Province of Ontario to notarize documents, certify true copies and administer oaths for use in Canada and abroad.'],
  ].map(([k, t, d], i) => `<article class="plaque" data-reveal style="--d:${i * 0.1}s">${emblem('plaque__emblem')}<p class="plaque__k">${k}</p><h3>${t}</h3><p>${d}</p></article>`).join('')}
    </div>
  </div>
</section>`;
  return page({ r, page: 'about', title: 'About Nabila Yasmeen', desc: 'Meet Nabila Yasmeen — Regulated Canadian Immigration Consultant, Licensed Paralegal and Notary Public — and the values behind NYA Legal & Immigration.' }, body);
}

// ═════════════════════════════════════════════════════════════
//  HUBS
// ═════════════════════════════════════════════════════════════
const hubCopy = {
  immigration: {
    title: 'Your future in Canada, <em>planned with precision</em>.',
    intro: 'Permanent residence, family sponsorship, work and study permits, visits and protection — strategy-led applications prepared by a Regulated Canadian Immigration Consultant.',
    image: IMG.flag,
    ovTitle: 'Immigration is a <em>legal process</em>. Treat it like one.',
    ovText: ['Every year, applications are delayed or refused because of missing documents, inconsistent answers or the wrong program choice. Most of those outcomes are avoidable.', 'As a Regulated Canadian Immigration Consultant, Nabila Yasmeen is authorised to advise you and represent you before IRCC and the Immigration and Refugee Board. We assess first, plan carefully and prepare every file as if it will be scrutinised — because it will be.'],
    list: ['Strategy before paperwork', 'Complete, consistent applications', 'Representation before IRCC & the IRB', 'Refusals reviewed and challenged'],
    process: [['Consult', 'A free 15-minute call to understand your goals and history.'], ['Assess', 'A full eligibility review and a clear, fixed quote.'], ['Prepare', 'Document checklists, forms and submissions, checked twice.'], ['Represent', 'We submit, respond to IRCC and see your file through.']],
  },
  paralegal: {
    title: 'Licensed representation, <em>fairly priced</em>.',
    intro: 'Representation before Ontario courts and tribunals by a paralegal licensed by the Law Society of Ontario — at a fraction of the cost of a traditional law firm.',
    image: IMG.gavelGold,
    ovTitle: 'Serious problems deserve <em>serious representation</em>.',
    ovText: ['A traffic conviction, an eviction, an unpaid debt or a denied WSIB claim can upend your finances and your peace of mind. You should not have to face the court or tribunal alone — or pay large-firm rates for help.', 'Licensed paralegals are regulated by the Law Society of Ontario, carry professional liability insurance and are authorised to represent you in the forums below.'],
    list: ['Ontario Court of Justice — provincial offences', 'Small Claims Court — up to $35,000', 'Landlord and Tenant Board', 'Human Rights Tribunal of Ontario', 'WSIB & the Appeals Tribunal (WSIAT)'],
    process: [['Free consultation', 'We hear your side and review your documents.'], ['Honest assessment', 'We tell you your realistic options — including when not to proceed.'], ['Fixed quote', 'A clear fee before any work begins.'], ['Representation', 'Negotiation, hearing or trial — we stand beside you.']],
  },
  notary: {
    title: 'Certified, sealed and <em>ready to use</em>.',
    intro: 'Notarization for personal, business and international documents — in our Etobicoke office, by video where permitted, or at your door anywhere in the GTA.',
    image: IMG.signingRing,
    ovTitle: 'What is a <em>Notary Public</em>?',
    ovText: ['A Notary Public is authorised to administer oaths, witness signatures, certify true copies and notarize documents so that they are recognised by institutions in Canada and abroad.', 'Banks, schools, immigration authorities, courts and foreign governments all rely on notarized documents. We make the process fast, correct and stress-free — most services are completed the same day or the next.'],
    list: ['Same-day service in most cases', 'In-person, virtual and mobile appointments', 'Documents for use in Canada and abroad', 'Bilingual travel consent letters on request'],
    process: [['Book', 'By phone, email or online — in person, virtual or mobile.'], ['Prepare', 'Bring valid photo ID and your original, unsigned documents.'], ['Sign & certify', 'Documents are witnessed, signed and sealed.']],
  },
};

export function hub(key) {
  const r = '../';
  const a = areas[key];
  const c = hubCopy[key];
  const list = inArea(key);
  const extra = {
    immigration: finderBlock(r),
    paralegal: `<section class="forums sec sec--royal">
      <div class="container">
        <div class="sec__head sec__head--split">
          <div><p class="eyebrow eyebrow--light" data-reveal>Where we appear</p><h2 class="h2" data-split>The courts and tribunals <em>we know best</em>.</h2></div>
          <p class="lead" data-reveal>Each forum has its own forms, deadlines and culture. We know them — so you do not have to learn them under pressure.</p>
        </div>
        <div class="forums__grid">
          ${[['Ontario Court of Justice', 'Traffic tickets and provincial offences', 'traffic-tickets'], ['Landlord and Tenant Board', 'Residential tenancy disputes', 'landlord-tenant'], ['Small Claims Court', 'Civil claims up to $35,000', 'small-claims'], ['Human Rights Tribunal', 'Discrimination and harassment', 'human-rights'], ['WSIB & WSIAT', 'Workplace injury claims and appeals', 'wsib']].map(([t, d, s], i) => `<a class="forum" href="${s}.html" data-reveal style="--d:${i * 0.06}s"><span class="forum__n">${String(i + 1).padStart(2, '0')}</span><b>${t}</b><small>${d}</small>${ic.arrowUR}</a>`).join('')}
        </div>
      </div>
    </section>`,
    notary: `<section class="appts sec sec--royal">
      <div class="container">
        <div class="sec__head sec__head--split">
          <div><p class="eyebrow eyebrow--light" data-reveal>Appointment options</p><h2 class="h2" data-split>Notarized <em>your way</em>.</h2></div>
          <p class="lead" data-reveal>Choose the appointment that fits your schedule. Most services are completed same day or next day.</p>
        </div>
        <div class="appts__grid">
          ${[[ic.pin, 'In person', 'Visit our Etobicoke office, Monday to Saturday. Ample parking at Regal Plaza.'], [ic.video, 'Virtual', 'Eligible affidavits and declarations commissioned by secure video, following Law Society of Ontario guidance.'], [ic.car, 'Mobile', 'We travel to your home, office or hospital anywhere in the Greater Toronto Area.']].map(([i, t, d], n) => `<article class="appt" data-reveal style="--d:${n * 0.1}s"><span class="appt__i">${i}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}
        </div>
        <div class="bring" data-reveal>
          <p class="bring__t">What to bring</p>
          <ul><li>${ic.check}Valid, unexpired government-issued photo ID</li><li>${ic.check}Your original documents</li><li>${ic.check}Documents to be signed — <em>unsigned</em></li><li>${ic.check}Any instructions from the receiving authority</li></ul>
        </div>
      </div>
    </section>`,
  }[key];

  const hubFaqs = faqs.filter((f) => f.cat === key || f.cat === 'general').map((f, i) => ({ ...f, id: key + i }));

  const body = `
${pageHero({ r, kicker: a.long, num: a.num, title: c.title, intro: c.intro, image: c.image, crumb: crumbs(r, [[a.name]]), actions: btnBook(r) + `<a class="btn btn--ghost btn--lg" href="#services" data-magnetic><span>View services</span></a>`, size: 'lg', facts: [['Credential', a.credential], ['Services', `${list.length} specialised areas`], ['Consultation', 'Free · 15 minutes']] })}

<section class="overview sec sec--ivory">
  <div class="container overview__grid">
    <div>
      <p class="eyebrow" data-reveal>Overview</p>
      <h2 class="h2" data-split>${c.ovTitle}</h2>
    </div>
    <div class="overview__body">
      ${c.ovText.map((p, i) => `<p class="${i ? '' : 'lead'}" data-reveal>${p}</p>`).join('')}
      <ul class="ticks" data-reveal>${c.list.map((l) => `<li>${ic.check}<span>${l}</span></li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="services sec sec--dark" id="services">
  <div class="container">
    <div class="sec__head sec__head--split">
      <div><p class="eyebrow" data-reveal>Services</p><h2 class="h2" data-split>${{ immigration: 'Every pathway, <em>expertly prepared</em>.', paralegal: 'Six areas of <em>focused practice</em>.', notary: 'Documents for <em>every purpose</em>.' }[key]}</h2></div>
      <p class="lead" data-reveal>Choose a service to see what is included, who it is for and how the process works.</p>
    </div>
    <div class="sgrid">${list.map((s, i) => svcCard(r, s, i)).join('')}</div>
  </div>
</section>

${extra}

${processBlock({ immigration: 'From first question to <em>landing in Canada</em>.', paralegal: 'Clear steps. <em>No surprises.</em>', notary: 'Three simple <em>steps</em>.' }[key], c.process)}

<section class="faqs sec sec--dark">
  <div class="container faqs__grid">
    <div class="faqs__head">
      <p class="eyebrow" data-reveal>FAQ</p>
      <h2 class="h2" data-split>${a.name} <em>questions</em>.</h2>
      <a class="link-arrow" href="${r}resources.html#faq" data-reveal>All questions ${ic.arrow}</a>
    </div>
    ${faqList(hubFaqs, { dark: true })}
  </div>
</section>`;
  return page({ r, page: key, title: a.long, desc: `${a.long} in Toronto — ${a.blurb}` }, body);
}

// ═════════════════════════════════════════════════════════════
//  SERVICE DETAIL
// ═════════════════════════════════════════════════════════════
export function service(slug) {
  const s = bySlug[slug];
  const a = areas[s.area];
  const r = '../';
  const idx = inArea(s.area).indexOf(s) + 1;
  const body = `
${pageHero({ r, kicker: `${a.name} · ${s.kicker}`, num: String(idx).padStart(2, '0'), title: s.tagline, intro: s.intro, image: s.image, crumb: crumbs(r, [[a.name, 'index.html'], [navName(s)]]), actions: btnBook(r) + btnCall(), facts: s.facts, size: 'md' })}

<section class="covers sec sec--ivory">
  <div class="container covers__grid">
    <div class="covers__head">
      <p class="eyebrow" data-reveal>What we cover</p>
      <h2 class="h2" data-split>${s.title}, <em>handled end to end</em>.</h2>
      <p data-reveal>Every matter is different. These are the areas we most often help with — if yours is not listed, ask us.</p>
      <a class="btn btn--dark" href="${r}contact.html" data-reveal data-magnetic><span>Discuss your case</span>${ic.arrow}</a>
    </div>
    <ol class="covers__list">
      ${s.covers.map(([t, d], i) => `<li class="cover" data-reveal style="--d:${(i % 2) * 0.08}s"><span class="cover__n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="who sec sec--dark">
  <div class="container who__grid">
    <div class="who__media" data-reveal>${img(s.image, '', { w: 1200 })}<span class="who__tag">${a.credential}</span></div>
    <div class="who__copy">
      <p class="eyebrow" data-reveal>Is this for you?</p>
      <h2 class="h2" data-split>Who we <em>help</em>.</h2>
      <ul class="who__list">${s.who.map((w, i) => `<li data-reveal style="--d:${i * 0.08}s"><span>${String(i + 1).padStart(2, '0')}</span><p>${w}</p></li>`).join('')}</ul>
      <p class="who__note" data-reveal>Not sure? A free 15-minute consultation will tell you whether this service fits — or point you to the one that does.</p>
    </div>
  </div>
</section>

${processBlock('How it <em>works</em>.', s.process)}

<section class="faqs sec sec--dark">
  <div class="container faqs__grid">
    <div class="faqs__head">
      <p class="eyebrow" data-reveal>Common questions</p>
      <h2 class="h2" data-split>${navName(s)} <em>FAQ</em>.</h2>
      <div class="askcard" data-reveal>
        <p>Have a question about your own situation?</p>
        <a class="btn btn--gold" href="${r}contact.html"><span>Ask Nabila</span>${ic.arrow}</a>
        <a class="askcard__tel" href="${site.phoneHref}">${ic.phone}${site.phone}</a>
      </div>
    </div>
    ${faqList(s.faqs.map(([q, a2], i) => ({ q, a: a2, id: slug + i })), { dark: true })}
  </div>
</section>

<section class="related sec sec--parch">
  <div class="container">
    <div class="sec__head sec__head--split">
      <div><p class="eyebrow" data-reveal>Related services</p><h2 class="h2" data-split>You may also <em>need</em>.</h2></div>
      <a class="link-arrow" href="index.html" data-reveal>All ${a.name.toLowerCase()} services ${ic.arrow}</a>
    </div>
    <div class="sgrid sgrid--3">${s.related.map((sl, i) => svcCard(r, bySlug[sl], inArea(bySlug[sl].area).indexOf(bySlug[sl]))).join('')}</div>
  </div>
</section>`;
  return page({ r, page: `${s.area}/${slug}`, title: s.title, desc: `${s.title} in Toronto — ${s.short} ${a.credential}. Free 15-minute consultation.`, ctaOpts: { image: s.area === 'immigration' ? IMG.wing : IMG.cityHallEvening } }, body);
}

// ═════════════════════════════════════════════════════════════
//  RESOURCES
// ═════════════════════════════════════════════════════════════
export function resources() {
  const r = '';
  const tabs = (name) => `<div class="tabs" role="tablist" data-filter="${name}">${[['all', 'All'], ['immigration', 'Immigration'], ['paralegal', 'Paralegal'], ['notary', 'Notary']].map(([k, l], i) => `<button type="button" role="tab" class="tab${i ? '' : ' is-active'}" aria-selected="${i ? 'false' : 'true'}" data-f="${k}">${l}</button>`).join('')}</div>`;
  const body = `
${pageHero({ r, kicker: 'Resources &amp; FAQ', title: 'Clear answers to <em>complex questions</em>.', intro: 'Plain-language guides and answers to the questions our clients ask most — about immigration, Ontario courts and tribunals, and notarization.', image: IMG.books, crumb: crumbs(r, [['Resources']]), size: 'md' })}

<section class="guides sec sec--ivory" id="guides">
  <div class="container">
    <div class="sec__head sec__head--split">
      <div><p class="eyebrow" data-reveal>Free guides</p><h2 class="h2" data-split>Know before <em>you go</em>.</h2></div>
      ${tabs('guides')}
    </div>
    <div class="ggrid" data-filter-target="guides">
      ${guides.map((g, i) => `<article class="guide" data-cat="${g.cat}" data-reveal style="--d:${(i % 3) * 0.06}s">
        <button type="button" class="guide__btn" data-guide="${i}" aria-haspopup="dialog">
          <span class="guide__top"><span class="guide__tag">${g.tag}</span><span class="guide__time">${ic.clock}${g.time} read</span></span>
          <span class="guide__t">${g.title}</span>
          <span class="guide__d">${g.summary}</span>
          <span class="guide__go">Read guide ${ic.arrow}</span>
        </button>
      </article>`).join('')}
    </div>
  </div>
  <dialog class="gmodal" id="gmodal" aria-labelledby="gmodal-t">
    <div class="gmodal__in">
      <button type="button" class="gmodal__x" data-close aria-label="Close">${ic.plus}</button>
      <p class="eyebrow" data-g-tag></p>
      <h3 class="gmodal__t" id="gmodal-t" data-g-title></h3>
      <p class="gmodal__d" data-g-sum></p>
      <ol class="gmodal__list" data-g-points></ol>
      <p class="gmodal__note">General information only — not legal or immigration advice. Rules change; we confirm current requirements for your case.</p>
      <div class="gmodal__actions"><a class="btn btn--gold" data-g-link href="#"><span>Related service</span>${ic.arrow}</a><a class="btn btn--dark" href="contact.html"><span>Book a consultation</span></a></div>
    </div>
  </dialog>
  <script type="application/json" id="guides-data">${JSON.stringify(guides).replace(/</g, '\\u003c')}</script>
</section>

<section class="faqs sec sec--dark" id="faq">
  <div class="container">
    <div class="sec__head sec__head--split">
      <div><p class="eyebrow" data-reveal>Frequently asked</p><h2 class="h2" data-split>Every question, <em>answered honestly</em>.</h2></div>
      ${tabs('faq')}
    </div>
    <div data-filter-target="faq">${faqList(faqs.map((f, i) => ({ ...f, id: 'r' + i })), { dark: true })}</div>
  </div>
</section>`;
  return page({ r, page: 'resources', title: 'Resources & FAQ', desc: 'Free guides and answers about Canadian immigration, Ontario courts and tribunals, and notary services from NYA Legal & Immigration.' }, body);
}

// ═════════════════════════════════════════════════════════════
//  CONTACT
// ═════════════════════════════════════════════════════════════
export function contact() {
  const r = '';
  const opts = Object.values(areas).map((a) => `<optgroup label="${a.name}">${inArea(a.key).map((s) => `<option value="${s.slug}" data-area="${a.key}">${s.title}</option>`).join('')}</optgroup>`).join('');
  const radio = (name, items, req = false) => items.map(([v, l, d], i) => `<label class="choice"><input type="radio" name="${name}" value="${v}" ${req && !i ? 'required' : ''}><span class="choice__box"><b>${l}</b>${d ? `<small>${d}</small>` : ''}</span></label>`).join('');
  const body = `
${pageHero({ r, kicker: 'Contact &amp; booking', title: 'Let’s talk about <em>what’s next</em>.', intro: 'Book your free 15-minute consultation. Tell us a little about your situation and we will reply within one business day.', image: IMG.cityHallEvening, crumb: crumbs(r, [['Contact']]), size: 'sm' })}

<section class="contact sec sec--ivory">
  <div class="container contact__grid">
    <form class="bform" id="bform" novalidate data-reveal data-email-legal="${site.emailLegal}" data-email-imm="${site.emailImmigration}">
      <div class="bform__head">
        <p class="eyebrow">Consultation request</p>
        <div class="bform__steps" aria-hidden="true"><span class="is-active">01 Service</span><span>02 Situation</span><span>03 Details</span></div>
        <div class="bform__bar"><i></i></div>
      </div>

      <fieldset class="bform__step is-active" data-step="1">
        <legend class="bform__legend">How can we help?</legend>
        <div class="choices choices--4">${radio('area', [['immigration', 'Immigration', 'PR, family, work, study, visits'], ['paralegal', 'Paralegal', 'Courts &amp; tribunals'], ['notary', 'Notary', 'Documents &amp; certification'], ['unsure', 'Not sure yet', 'We will help you decide']], true)}</div>
        <label class="field"><span class="field__l">Specific service <small>(optional)</small></span>
          <select name="service"><option value="">Select a service…</option>${opts}<option value="other">Other / not listed</option></select>
        </label>
        <div class="bform__nav"><span></span><button type="button" class="btn btn--dark" data-next><span>Continue</span>${ic.arrow}</button></div>
      </fieldset>

      <fieldset class="bform__step" data-step="2">
        <legend class="bform__legend">Your situation</legend>
        <p class="field__l">Where are you now?</p>
        <div class="choices choices--2">${radio('location', [['in-canada', 'In Canada'], ['outside-canada', 'Outside Canada']])}</div>
        <p class="field__l">Preferred consultation</p>
        <div class="choices choices--3">${radio('format', [['in-person', 'In person', 'Etobicoke office'], ['phone', 'Phone'], ['video', 'Video call']])}</div>
        <label class="field"><span class="field__l">Briefly describe your situation <small>*</small></span>
          <textarea name="message" rows="5" required minlength="10" placeholder="e.g. I would like to sponsor my spouse who lives in…"></textarea>
          <span class="field__err">Please tell us a little about your situation.</span>
        </label>
        <div class="bform__nav"><button type="button" class="btn btn--line" data-prev><span>Back</span></button><button type="button" class="btn btn--dark" data-next><span>Continue</span>${ic.arrow}</button></div>
      </fieldset>

      <fieldset class="bform__step" data-step="3">
        <legend class="bform__legend">Your details</legend>
        <div class="fields">
          <label class="field"><span class="field__l">First name <small>*</small></span><input name="first" autocomplete="given-name" required><span class="field__err">Required</span></label>
          <label class="field"><span class="field__l">Last name <small>*</small></span><input name="last" autocomplete="family-name" required><span class="field__err">Required</span></label>
          <label class="field"><span class="field__l">Email <small>*</small></span><input name="email" type="email" autocomplete="email" required><span class="field__err">Please enter a valid email</span></label>
          <label class="field"><span class="field__l">Phone</span><input name="phone" type="tel" autocomplete="tel"></label>
          <label class="field field--full"><span class="field__l">Preferred date <small>(optional)</small></span><input name="date" type="date"></label>
        </div>
        <label class="check"><input type="checkbox" name="consent" required><span>I understand this form does not create a representative–client relationship, and I agree to be contacted about my request. <small>*</small></span></label>
        <div class="bform__nav"><button type="button" class="btn btn--line" data-prev><span>Back</span></button><button type="submit" class="btn btn--gold"><span>Request my consultation</span>${ic.arrow}</button></div>
      </fieldset>

      <div class="bform__done" data-done hidden>
        ${emblem('bform__emblem')}
        <h3>Thank you<span data-done-name></span>.</h3>
        <p>Your email app should now open with your request ready to send to <b data-done-to></b>. Once it is sent, we will reply within one business day.</p>
        <p class="bform__small">Email app didn’t open? Write to us at <a href="mailto:${site.emailLegal}">${site.emailLegal}</a> or call <a href="${site.phoneHref}">${site.phone}</a>.</p>
      </div>
      <p class="bform__privacy">${ic.check} Confidential. We never share your information.</p>
    </form>

    <aside class="cinfo">
      <div class="cinfo__card" data-reveal>
        <p class="cinfo__h">Speak with us</p>
        <a class="cinfo__big" href="${site.phoneHref}">${site.phone}</a>
        <p class="cinfo__label">Legal &amp; notary</p>
        <a class="cinfo__mail" href="mailto:${site.emailLegal}">${ic.mail}${site.emailLegal}</a>
        <p class="cinfo__label">Immigration</p>
        <a class="cinfo__mail" href="mailto:${site.emailImmigration}">${ic.mail}${site.emailImmigration}</a>
      </div>
      <div class="cinfo__card" data-reveal>
        <p class="cinfo__h">Office</p>
        <address>${site.address1}<br>${site.address2}<br>${site.address3}</address>
        <a class="link-arrow link-arrow--sm" href="${site.mapsUrl}" target="_blank" rel="noopener">Get directions ${ic.arrowUR}</a>
      </div>
      <div class="cinfo__card" data-reveal>
        <p class="cinfo__h">Hours</p>
        <ul class="cinfo__hours">${site.hours.map(([d, h]) => `<li><span>${d}</span><span>${h}</span></li>`).join('')}</ul>
        <p class="cinfo__open" data-open-status></p>
      </div>
    </aside>
  </div>
  <div class="container">
    <div class="map" data-reveal>
      <iframe title="Map to NYA Legal &amp; Immigration, 998 Martin Grove Rd, Etobicoke" src="${site.mapsEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      <div class="map__pin">${emblem('map__emblem')}<span><b>NYA</b>Regal Plaza, Suite 411</span></div>
    </div>
  </div>
</section>

${processBlock('What happens <em>next</em>.', [['We reply', 'Within one business day, we confirm a time for your free consultation.'], ['We listen', 'Fifteen focused minutes on your situation, your goals and your options.'], ['You decide', 'You receive a clear plan and a fixed quote — with no obligation to proceed.']], { dark: true, eyebrow: 'After you reach out' })}`;
  return page({ r, page: 'contact', title: 'Book a Free Consultation', desc: 'Book a free 15-minute consultation with NYA Legal & Immigration in Etobicoke, Toronto — immigration, paralegal and notary services.' }, body, { cta: false });
}

// ═════════════════════════════════════════════════════════════
//  LEGAL
// ═════════════════════════════════════════════════════════════
export function legal() {
  const r = '';
  const body = `
${pageHero({ r, kicker: 'Legal', title: 'Disclaimer &amp; <em>privacy</em>.', intro: 'How to read the information on this website, and how we handle the information you share with us.', image: IMG.books, crumb: crumbs(r, [['Disclaimer &amp; Privacy']]), size: 'sm' })}
<section class="prose sec sec--ivory">
  <div class="container prose__wrap">
    <h2>Disclaimer</h2>
    <p>The content of this website is general information only. It is not legal advice or immigration advice, and it may not reflect the most recent changes to the law, regulations or government policy. Immigration programs, processing times and fees change frequently.</p>
    <p>Using this website, submitting a form or contacting us does not create a representative–client relationship. That relationship begins only when we have confirmed in writing that we are acting for you, usually through a signed retainer agreement.</p>
    <p>No outcome can be guaranteed. Decisions on immigration applications are made by Immigration, Refugees and Citizenship Canada and the Immigration and Refugee Board; decisions in legal matters are made by courts and tribunals.</p>
    <h2>Regulation</h2>
    <p>Immigration services are provided by a Regulated Canadian Immigration Consultant licensed by the College of Immigration and Citizenship Consultants. Paralegal services are provided by a paralegal licensed by the Law Society of Ontario. Notary services are provided by a Notary Public for the Province of Ontario.</p>
    <h2>Privacy</h2>
    <p>We collect only the personal information you choose to give us — for example through our consultation form, by email or by phone — and use it solely to respond to your request and provide our services. We do not sell or share your information with third parties except where required to provide services you have asked for, or where required by law.</p>
    <p>Information you share is kept confidential in accordance with our professional obligations to the College of Immigration and Citizenship Consultants and the Law Society of Ontario.</p>
    <p>This website uses third-party services to deliver fonts, images, video and maps. Those providers may receive technical information such as your IP address when the content loads.</p>
    <h2>Contact</h2>
    <p>Questions about this policy? Email <a href="mailto:${site.emailLegal}">${site.emailLegal}</a> or call <a href="${site.phoneHref}">${site.phone}</a>.</p>
  </div>
</section>`;
  return page({ r, page: 'legal', title: 'Disclaimer & Privacy', desc: 'Website disclaimer and privacy policy for NYA Legal & Immigration.' }, body);
}

// ═════════════════════════════════════════════════════════════
//  404
// ═════════════════════════════════════════════════════════════
export function notFound() {
  // GitHub Pages serves 404.html from any depth, so use absolute-from-root links resolved by JS-free relative fallbacks
  const r = '';
  const body = `
<section class="nf">
  <div class="nf__media">${img(IMG.torontoWinter, '', { w: 2000, eager: true })}</div>
  <div class="phero__veil"></div>
  <div class="container nf__inner">
    <p class="eyebrow eyebrow--light">Error 404</p>
    <p class="nf__num">404</p>
    <h1 class="phero__title">This path doesn’t lead <em>anywhere — yet</em>.</h1>
    <p class="phero__intro">The page you are looking for has moved or no longer exists. Let us guide you back.</p>
    <div class="phero__actions"><a class="btn btn--gold btn--lg" href="${r}index.html"><span>Back to home</span>${ic.arrow}</a><a class="btn btn--ghost btn--lg" href="${r}contact.html"><span>Contact us</span></a></div>
  </div>
</section>`;
  return page({ r, page: '404', title: 'Page not found', desc: 'Page not found.' }, body, { cta: false });
}
