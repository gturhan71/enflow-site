#!/usr/bin/env node
/* Enflow tanıtım sitesi üretici — TEK doğruluk kaynağı: content.mjs.
 * Kullanım: node build.mjs   →  dist/index.html (TR) + dist/en/index.html (EN)
 * Metni değiştirmek için content.mjs'i düzenle, sonra bunu çalıştır. Bağımlılık yok.
 * Bu proje Enflow ana reposundan bağımsızdır — kendi git geçmişi, kendi deploy'u var.
 */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { content } from './content.mjs';
import { icons } from './icons.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, 'dist');
const SHOTS_SRC = join(HERE, 'assets', 'screenshots');
const hasShot = (slot) => existsSync(join(SHOTS_SRC, `${slot}.jpg`));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const nl2br = (s) => esc(s).replace(/\n/g, '<br/>');
const BASE_URL = 'https://www.enflow.com.tr';
// canonical + hreflang (tr/en karşılıklı) + og:url + twitter:card.
// otherHref her zaman "diğer dilin bu sayfadaki karşılığı" (renderNav'ın
// dil değiştirme linkiyle aynı) — trPath/enPath'i buradan çıkarıyoruz.
function seoTags(c, canonicalPath, otherHref) {
  const trPath = c.lang === 'tr' ? canonicalPath : otherHref;
  const enPath = c.lang === 'en' ? canonicalPath : otherHref;
  return `<link rel="canonical" href="${BASE_URL}${canonicalPath}" />
<link rel="alternate" hreflang="tr" href="${BASE_URL}${trPath}" />
<link rel="alternate" hreflang="en" href="${BASE_URL}${enPath}" />
<link rel="alternate" hreflang="x-default" href="${BASE_URL}${trPath}" />
<meta property="og:url" content="${BASE_URL}${canonicalPath}" />
<meta name="twitter:card" content="summary_large_image" />`;
}
const icon = (name, cls = 'icon') => (icons[name] || '').replace('<svg ', `<svg class="${cls}" `);
// mailto: linki — konu+içerik önceden dolu; e-posta adresinin kendisi çıplak
// kalır (bazı istemciler @'in yüzde-kodlanmasını doğru çözmüyor), yalnız
// subject/body query değerleri encodeURIComponent'ten geçer.
const mailtoHref = (email, subject, body) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

function renderNav(c, otherHref) {
  const home = c.nav.home;
  const links = c.nav.links.map((l) => `<a href="${l.href}" class="nav-link">${esc(l.label)}</a>`).join('');
  return `
  <header class="site-header">
    <div class="wrap header-inner">
      <a href="${home}#top" class="brand">
        <img class="brand-mark" src="/enflow-mark.png" alt="" width="43" height="27" />
        <span class="brand-name">${esc(c.nav.brand)}</span>
      </a>
      <nav class="nav-links">${links}</nav>
      <div class="nav-actions">
        <a class="lang-switch" href="${otherHref}" aria-label="${esc(c.nav.langSwitch.label)}">${esc(c.nav.langSwitch.label)}</a>
        <a class="btn btn-accent btn-sm header-cta" href="${esc(c.nav.demoPreview.href)}" target="_blank" rel="noopener">${esc(c.nav.demoPreview.label)}</a>
        <a class="btn btn-primary btn-sm header-cta" href="${home}#cta">${esc(c.nav.cta)}</a>
        <button class="nav-toggle" id="navToggle" aria-label="Menu">${icon('menu')}</button>
      </div>
    </div>
  </header>
  <div class="mobile-nav" id="mobileNav">
    ${c.nav.links.map((l) => `<a href="${l.href}">${esc(l.label)}</a>`).join('')}
    <a class="btn btn-accent" href="${esc(c.nav.demoPreview.href)}" target="_blank" rel="noopener">${esc(c.nav.demoPreview.label)}</a>
    <a class="btn btn-primary" href="${home}#cta">${esc(c.nav.cta)}</a>
  </div>`;
}

function renderHero(c) {
  const chainNodes = c.hero.chain
    .map((label, i, arr) => {
      const num = String(i + 1).padStart(2, '0');
      const cls = i === 0 ? 'is-first' : i === arr.length - 1 ? 'is-last' : '';
      const node = `<div class="chain-node ${cls}"><span class="chain-idx">${num}</span><span class="chain-text">${esc(label)}</span></div>`;
      return i < arr.length - 1 ? node + `<div class="chain-divider">${icon('arrow')}</div>` : node;
    })
    .join('');
  return `
  <section class="hero" id="top">
    <div class="wrap hero-wrap">
      <div class="hero-header">
        <h1 class="hero-title">${nl2br(c.hero.title)}</h1>
        <p class="hero-lead">${esc(c.hero.subtitle)}</p>
        ${c.hero.announce ? `<p class="hero-announce"><a href="${esc(c.hero.announce.href)}"><strong>${esc(c.hero.announce.label)}</strong> ${esc(c.hero.announce.text)} <span class="btn-arrow">&rarr;</span></a></p>` : ''}
        <div class="hero-actions">
          <a class="btn btn-primary" href="#cta">${esc(c.hero.ctaPrimary)}</a>
          <a class="btn btn-secondary" href="#akis">${esc(c.hero.ctaSecondary)} <span class="btn-arrow">&rarr;</span></a>
        </div>
      </div>
      <div class="hero-ledger">
        <div class="ledger-track">${chainNodes}</div>
      </div>
    </div>
  </section>`;
}

function renderSpecs(c) {
  if (!c.specs) return '';
  const items = c.specs.items
    .map(
      (it) => `
      <div class="spec-card${it.wide ? ' spec-card-wide' : ''} reveal">
        <span class="spec-label">${esc(it.label)}</span>
        <h4 class="spec-val">${esc(it.value)}</h4>
      </div>`
    )
    .join('');
  return `
  <section class="section section-specs" id="mimari">
    <div class="wrap">
      <div class="section-head reveal">
        <h2 class="section-title">${esc(c.specs.title)}</h2>
        <p class="section-subtitle">${esc(c.specs.subtitle)}</p>
      </div>
      <div class="specs-grid">${items}</div>
    </div>
  </section>`;
}

function renderProblem(c) {
  const items = c.problem.items
    .map(
      (it) => `
      <div class="problem-card reveal">
        <div class="card-icon-wrap">${icon(it.icon)}</div>
        <p class="problem-text">${esc(it.text)}</p>
      </div>`
    )
    .join('');
  return `
  <section class="section section-problem" id="sorun">
    <div class="wrap">
      <div class="section-head reveal">
        <h2 class="section-title">${esc(c.problem.title)}</h2>
        <p class="section-subtitle">${esc(c.problem.subtitle)}</p>
      </div>
      <div class="problem-grid">${items}</div>
    </div>
  </section>`;
}

function renderDiff(c) {
  const cards = c.diff.cards
    .map(
      (card) => `
      <div class="diff-card reveal">
        <div class="diff-side diff-old">
          <span class="diff-badge diff-badge-old">${esc(card.oldLabel)}</span>
          <p>${esc(card.oldText)}</p>
        </div>
        <div class="diff-side diff-new">
          <span class="diff-badge diff-badge-new">${esc(card.newLabel)}</span>
          <p>${esc(card.newText)}</p>
        </div>
      </div>`
    )
    .join('');
  return `
  <section class="section section-diff" id="fark">
    <div class="wrap">
      <div class="section-head reveal">
        <h2 class="section-title">${esc(c.diff.title)}</h2>
        <p class="section-subtitle">${esc(c.diff.subtitle)}</p>
      </div>
      <div class="diff-grid">${cards}</div>
    </div>
  </section>`;
}

function renderFlow(c) {
  const steps = c.flow.steps
    .map((step, i) => {
      const ioInfo = step.input && step.output ? `
        <div class="flow-io-box">
          <div class="flow-io-row"><span class="io-lbl">Girdi:</span> <span class="io-val">${esc(step.input)}</span></div>
          <div class="flow-io-row"><span class="io-lbl">Çıktı:</span> <span class="io-val">${esc(step.output)}</span></div>
          ${step.role ? `<div class="flow-io-row"><span class="io-lbl">Rol:</span> <span class="io-val io-role">${esc(step.role)}</span></div>` : ''}
        </div>` : '';
      return `
      <div class="flow-card reveal">
        <div class="flow-card-head">
          <span class="flow-step-num">${String(i + 1).padStart(2, '0')}</span>
        </div>
        <h4 class="flow-step-title">${esc(step.label)}</h4>
        <p class="flow-step-desc">${esc(step.desc)}</p>
        ${ioInfo}
      </div>`;
    })
    .join('');
  return `
  <section class="section section-flow" id="akis">
    <div class="wrap">
      <div class="section-head reveal">
        <h2 class="section-title">${esc(c.flow.title)}</h2>
        <p class="section-subtitle">${esc(c.flow.subtitle)}</p>
      </div>
      <div class="flow-pipeline">${steps}</div>
    </div>
  </section>`;
}

function renderValue(c) {
  const cards = c.value.cards
    .map(
      (v) => `
      <div class="value-card reveal">
        <div class="card-icon-wrap">${icon(v.icon)}</div>
        <h4 class="value-title">${esc(v.title)}</h4>
        <p class="value-desc">${esc(v.text)}</p>
      </div>`
    )
    .join('');
  const cta = c.value.cta
    ? `
      <div class="value-cta-banner reveal">
        <p class="banner-text">${esc(c.value.cta.text)}</p>
        <a class="btn btn-secondary btn-sm" href="${esc(c.value.cta.href)}">${esc(c.value.cta.buttonLabel)} &rarr;</a>
      </div>`
    : '';
  return `
  <section class="section section-value" id="deger">
    <div class="wrap">
      <div class="section-head reveal">
        <h2 class="section-title">${esc(c.value.title)}</h2>
      </div>
      <div class="value-grid">${cards}</div>
      ${cta}
    </div>
  </section>`;
}

function renderAi(c) {
  if (!c.ai) return '';
  const cards = c.ai.cards
    .map(
      (v) => `
      <div class="value-card reveal">
        <div class="card-icon-wrap">${icon(v.icon)}</div>
        <h4 class="value-title">${esc(v.title)}</h4>
        <p class="value-desc">${esc(v.text)}</p>
      </div>`
    )
    .join('');
  const d = c.ai.demo;
  return `
  <section class="section section-ai" id="enflow-ai">
    <div class="wrap">
      <div class="section-head reveal">
        <h2 class="section-title">${esc(c.ai.title)}</h2>
        <p class="section-subtitle">${esc(c.ai.subtitle)}</p>
      </div>
      <figure class="ai-demo reveal">
        <div class="ai-msg ai-msg-user"><span class="ai-msg-who">${esc(d.userLabel)}</span><p>${esc(d.question)}</p></div>
        <div class="ai-msg ai-msg-assistant"><span class="ai-msg-who">${esc(d.assistantLabel)}</span><p>${esc(d.answer)}</p></div>
        <figcaption class="ai-demo-note">${esc(d.note)}</figcaption>
      </figure>
      <div class="ai-grid">${cards}</div>
      <p class="ai-continuity reveal">${esc(c.ai.continuity)}</p>
    </div>
  </section>`;
}

function renderTrust(c) {
  const items = c.trust.items
    .map(
      (t) => `
      <div class="trust-card reveal">
        <div class="card-icon-wrap">${icon(t.icon)}</div>
        <h4 class="trust-title">${esc(t.title)}</h4>
        <p class="trust-desc">${esc(t.text)}</p>
      </div>`
    )
    .join('');
  return `
  <section class="section section-trust" id="guven">
    <div class="wrap">
      <div class="section-head reveal">
        <h2 class="section-title">${esc(c.trust.title)}</h2>
        <p class="section-subtitle">${esc(c.trust.subtitle)}</p>
      </div>
      <div class="trust-grid">${items}</div>
    </div>
  </section>`;
}

function renderAudience(c) {
  const cards = c.audience.cards
    .map(
      (a) => `
      <div class="audience-card reveal">
        <div class="card-icon-wrap">${icon(a.icon)}</div>
        <div class="audience-body">
          <h4 class="audience-title">${esc(a.title)}</h4>
          <p class="audience-desc">${esc(a.text)}</p>
        </div>
      </div>`
    )
    .join('');
  return `
  <section class="section section-audience" id="kitle">
    <div class="wrap">
      <div class="section-head reveal">
        <h2 class="section-title">${esc(c.audience.title)}</h2>
      </div>
      <div class="audience-grid">${cards}</div>
    </div>
  </section>`;
}

function renderDocumentCard(doc, labels) {
  const isReady = doc.status === 'ready' && doc.href;
  const action = isReady
    ? `<a class="btn btn-secondary btn-sm doc-btn" href="${esc(doc.href)}" target="_blank" rel="noopener">${esc(labels.downloadLabel)} &rarr;</a>`
    : `<span class="btn btn-secondary btn-sm doc-btn is-disabled">${icon('clock')}${esc(labels.soonLabel)}</span>`;
  return `
    <div class="doc-card reveal">
      <div class="doc-meta-bar">
        <span class="doc-format-tag">${icon('filetext')}${esc(doc.format)}</span>
      </div>
      <h4 class="doc-card-title">${esc(doc.title)}</h4>
      <p class="doc-card-desc">${esc(doc.description)}</p>
      <div class="doc-action-bar">${action}</div>
    </div>`;
}

function renderDocuments(c) {
  const cards = c.documents.items.map((d) => renderDocumentCard(d, c.documents)).join('');
  return `
  <section class="section section-documents" id="dokumanlar">
    <div class="wrap">
      <div class="section-head reveal">
        <h1 class="section-title">${esc(c.documents.title)}</h1>
        <p class="section-subtitle">${esc(c.documents.subtitle)}</p>
      </div>
      <div class="documents-grid">${cards}</div>
      <p class="doc-empty-note reveal">${esc(c.documents.emptyNote)}</p>
    </div>
  </section>`;
}

function renderSubPageHead(c, backLabel) {
  return `
  <section class="page-head">
    <div class="wrap">
      <a class="back-link reveal" href="${c.nav.home}">&larr; ${esc(backLabel)}</a>
    </div>
  </section>`;
}

function renderAnalyticsCategory(cat) {
  const items = cat.items
    .map(
      (it, itemIdx) => `
      <div class="kpi-card reveal">
        <div class="kpi-card-header">
          <span class="kpi-idx">${String(itemIdx + 1).padStart(2, '0')}</span>
          <h5 class="kpi-name">${esc(it.name)}</h5>
        </div>
        <p class="kpi-desc">${esc(it.desc)}</p>
      </div>`
    )
    .join('');
  return `
    <div class="kpi-category-group">
      <div class="kpi-category-head">
        <div>
          <h3 class="kpi-cat-title">${esc(cat.title)}</h3>
          <p class="kpi-cat-intro">${esc(cat.intro)}</p>
        </div>
      </div>
      <div class="kpi-grid">${items}</div>
    </div>`;
}

function renderAnalytics(c) {
  const total = c.analytics.categories.reduce((sum, cat) => sum + cat.items.length, 0);
  const categories = c.analytics.categories.map((cat) => renderAnalyticsCategory(cat)).join('');
  return `
  <section class="section section-analytics" id="analitik-icerik">
    <div class="wrap">
      <div class="section-head reveal">
        <h1 class="section-title">${esc(c.analytics.title)}</h1>
        <p class="section-subtitle">${esc(c.analytics.subtitle)}</p>
      </div>
      <div class="kpi-categories-deck">${categories}</div>
    </div>
  </section>`;
}

function renderTourShot(shot, pendingLabel) {
  const media = hasShot(shot.slot)
    ? `<img src="/screenshots/${shot.slot}.jpg" alt="${esc(shot.title)}" loading="lazy" />`
    : `<div class="tour-shot-pending"><span>${esc(pendingLabel)}</span><code>${esc(shot.slot)}.jpg</code></div>`;
  return `
      <figure class="tour-shot${hasShot(shot.slot) ? '' : ' is-pending'} reveal">
        <div class="tour-shot-frame">${media}</div>
        <figcaption><strong>${esc(shot.title)}</strong>${esc(shot.caption)}</figcaption>
      </figure>`;
}

function renderTourGroup(group, pendingLabel) {
  const shots = group.shots.map((s) => renderTourShot(s, pendingLabel)).join('');
  return `
    <div class="tour-group">
      <div class="tour-group-head reveal">
        <h3 class="tour-group-title">${esc(group.unit)}</h3>
        <p class="tour-basis">${esc(group.basis)}</p>
      </div>
      <div class="tour-shot-grid">${shots}</div>
    </div>`;
}

function renderProductTour(c) {
  const t = c.productTour;
  const groups = t.groups.map((g) => renderTourGroup(g, t.pendingLabel)).join('');
  return `
  <section class="section section-tour" id="ekran-turu">
    <div class="wrap">
      <div class="section-head reveal">
        <h1 class="section-title">${esc(t.title)}</h1>
        <p class="section-subtitle">${esc(t.subtitle)}</p>
      </div>
      <p class="tour-note reveal">${esc(t.note)}</p>
      ${groups}
    </div>
  </section>`;
}

function renderFaqItem(item) {
  return `
      <details class="faq-item reveal">
        <summary>${esc(item.q)}</summary>
        <p>${esc(item.a)}</p>
      </details>`;
}

function renderFaq(c) {
  const items = c.faq.items.map(renderFaqItem).join('');
  return `
  <section class="section section-faq" id="sss">
    <div class="wrap">
      <div class="section-head reveal">
        <h1 class="section-title">${esc(c.faq.title)}</h1>
        <p class="section-subtitle">${esc(c.faq.subtitle)}</p>
      </div>
      <div class="faq-list">${items}</div>
    </div>
  </section>`;
}

function faqJsonLd(c) {
  const entities = c.faq.items.map((it) => ({
    '@type': 'Question',
    name: it.q,
    acceptedAnswer: { '@type': 'Answer', text: it.a },
  }));
  return `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entities,
  })}</script>`;
}

function renderLegalSection(c, doc) {
  const sections = doc.sections
    .map((s) => `
      <div class="legal-section reveal">
        <h2>${esc(s.heading)}</h2>
        <p>${nl2br(s.body)}</p>
      </div>`)
    .join('');
  return `
  <section class="section section-legal" id="legal">
    <div class="wrap wrap-narrow">
      <div class="section-head reveal">
        <h1 class="section-title">${esc(doc.title)}</h1>
        <p class="section-subtitle">${esc(doc.subtitle)}</p>
        <p class="legal-updated">${esc(doc.updatedLabel)}: ${esc(doc.updated)}</p>
      </div>
      <div class="legal-draft-notice reveal">${esc(doc.draftNotice)}</div>
      ${sections}
    </div>
  </section>`;
}

function renderNotFound(c) {
  const links = c.notFound.links.map((l) => `<a class="btn btn-secondary btn-sm" href="${l.href}">${esc(l.label)}</a>`).join('');
  return `
  <section class="section section-notfound">
    <div class="wrap wrap-narrow notfound-inner">
      <h1 class="section-title">${esc(c.notFound.title)}</h1>
      <p class="section-subtitle">${esc(c.notFound.subtitle)}</p>
      <a class="btn btn-primary" href="${c.nav.home}">${esc(c.notFound.homeLabel)}</a>
      <div class="notfound-links">${links}</div>
    </div>
  </section>`;
}

function renderCta(c) {
  const mailto = esc(mailtoHref(c.cta.email, c.cta.emailSubject, c.cta.emailBody));
  return `
  <section class="section section-cta" id="cta">
    <div class="wrap">
      <div class="cta-card reveal">
        <h2 class="cta-title">${esc(c.cta.title)}</h2>
        <p class="cta-subtitle">${esc(c.cta.subtitle)}</p>
        <div class="cta-btn-group">
          <a class="btn btn-primary" href="${mailto}">${icon('mail')}${esc(c.cta.buttonLabel)}</a>
        </div>
      </div>
    </div>
  </section>`;
}

function renderFooter(c) {
  return `
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div class="footer-brand-block">
        <div class="brand brand-sm"><img class="brand-mark" src="/enflow-mark.png" alt="" width="38" height="24" />${esc(c.nav.brand)}</div>
        <p class="footer-desc">${esc(c.footer.text)}</p>
      </div>
      <div class="footer-nav-block">
        <div class="footer-links">
          <a href="${esc(c.footer.linkedinHref)}" class="footer-icon-link" target="_blank" rel="noopener" aria-label="${esc(c.footer.linkedinLabel)}">${icon('linkedin')}</a>
          <a href="${c.footer.wikiHref}" class="footer-link">${esc(c.footer.wikiLabel)} &rarr;</a>
          <a href="${c.footer.privacyHref}" class="footer-link">${esc(c.footer.privacyLabel)}</a>
          <a href="${c.footer.termsHref}" class="footer-link">${esc(c.footer.termsLabel)}</a>
        </div>
        <p class="footer-copy">&copy; ${new Date().getFullYear()} Enflow Systems. Released under Commercial License.</p>
      </div>
    </div>
  </footer>`;
}

function renderPage(c, otherHref, scriptSrc, styleSrc, animeSrc, canonicalPath) {
  return `<!doctype html>
<html lang="${c.htmlLang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>${esc(c.meta.title)}</title>
<meta name="description" content="${esc(c.meta.description)}" />
<meta property="og:title" content="${esc(c.meta.title)}" />
<meta property="og:description" content="${esc(c.meta.description)}" />
<meta property="og:type" content="website" />
<meta property="og:image" content="${BASE_URL}/og-image.png" />
${seoTags(c, canonicalPath, otherHref)}
<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
<link rel="stylesheet" href="${styleSrc}" />
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Enflow',
    url: BASE_URL,
    logo: `${BASE_URL}/apple-touch-icon.png`,
    description: c.meta.description,
  })}</script>
</head>
<body>
<canvas id="bgWave" class="bg-wave-canvas" aria-hidden="true"></canvas>
${renderNav(c, otherHref)}
${renderHero(c)}
${renderSpecs(c)}
${renderProblem(c)}
${renderDiff(c)}
${renderFlow(c)}
${renderValue(c)}
${renderAi(c)}
${renderTrust(c)}
${renderAudience(c)}
${renderCta(c)}
${renderFooter(c)}
<script src="${animeSrc}"></script>
<script src="${scriptSrc}"></script>
<script type="module">
  import { inject } from 'https://cdn.vercel-insights.com/v1/script.js';
  inject();
</script>
</body>
</html>`;
}

function renderDocumentsPage(c, otherHref, scriptSrc, styleSrc, animeSrc, canonicalPath) {
  return `<!doctype html>
<html lang="${c.htmlLang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>${esc(c.documents.title)} — Enflow</title>
<meta name="description" content="${esc(c.documents.subtitle)}" />
<meta property="og:title" content="${esc(c.documents.title)} — Enflow" />
<meta property="og:description" content="${esc(c.documents.subtitle)}" />
<meta property="og:type" content="website" />
<meta property="og:image" content="${BASE_URL}/og-image.png" />
${seoTags(c, canonicalPath, otherHref)}
<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
<link rel="stylesheet" href="${styleSrc}" />
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<canvas id="bgWave" class="bg-wave-canvas" aria-hidden="true"></canvas>
${renderNav(c, otherHref)}
${renderSubPageHead(c, c.documents.backLabel)}
${renderDocuments(c)}
${renderFooter(c)}
<script src="${animeSrc}"></script>
<script src="${scriptSrc}"></script>
<script type="module">
  import { inject } from 'https://cdn.vercel-insights.com/v1/script.js';
  inject();
</script>
</body>
</html>`;
}

function renderAnalyticsPage(c, otherHref, scriptSrc, styleSrc, animeSrc, canonicalPath) {
  return `<!doctype html>
<html lang="${c.htmlLang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>${esc(c.analytics.title)} — Enflow</title>
<meta name="description" content="${esc(c.analytics.subtitle)}" />
<meta property="og:title" content="${esc(c.analytics.title)} — Enflow" />
<meta property="og:description" content="${esc(c.analytics.subtitle)}" />
<meta property="og:type" content="website" />
<meta property="og:image" content="${BASE_URL}/og-image.png" />
${seoTags(c, canonicalPath, otherHref)}
<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
<link rel="stylesheet" href="${styleSrc}" />
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<canvas id="bgWave" class="bg-wave-canvas" aria-hidden="true"></canvas>
${renderNav(c, otherHref)}
${renderSubPageHead(c, c.analytics.backLabel)}
${renderAnalytics(c)}
${renderCta(c)}
${renderFooter(c)}
<script src="${animeSrc}"></script>
<script src="${scriptSrc}"></script>
<script type="module">
  import { inject } from 'https://cdn.vercel-insights.com/v1/script.js';
  inject();
</script>
</body>
</html>`;
}

function renderProductTourPage(c, otherHref, scriptSrc, styleSrc, animeSrc, canonicalPath) {
  return `<!doctype html>
<html lang="${c.htmlLang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>${esc(c.productTour.title)} — Enflow</title>
<meta name="description" content="${esc(c.productTour.subtitle)}" />
<meta property="og:title" content="${esc(c.productTour.title)} — Enflow" />
<meta property="og:description" content="${esc(c.productTour.subtitle)}" />
<meta property="og:type" content="website" />
<meta property="og:image" content="${BASE_URL}/og-image.png" />
${seoTags(c, canonicalPath, otherHref)}
<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
<link rel="stylesheet" href="${styleSrc}" />
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<canvas id="bgWave" class="bg-wave-canvas" aria-hidden="true"></canvas>
${renderNav(c, otherHref)}
${renderSubPageHead(c, c.productTour.backLabel)}
${renderProductTour(c)}
${renderCta(c)}
${renderFooter(c)}
<script src="${animeSrc}"></script>
<script src="${scriptSrc}"></script>
</body>
</html>`;
}

function renderFaqPage(c, otherHref, scriptSrc, styleSrc, animeSrc, canonicalPath) {
  return `<!doctype html>
<html lang="${c.htmlLang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>${esc(c.faq.title)} — Enflow</title>
<meta name="description" content="${esc(c.faq.subtitle)}" />
<meta property="og:title" content="${esc(c.faq.title)} — Enflow" />
<meta property="og:description" content="${esc(c.faq.subtitle)}" />
<meta property="og:type" content="website" />
<meta property="og:image" content="${BASE_URL}/og-image.png" />
${seoTags(c, canonicalPath, otherHref)}
<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
<link rel="stylesheet" href="${styleSrc}" />
${faqJsonLd(c)}
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<canvas id="bgWave" class="bg-wave-canvas" aria-hidden="true"></canvas>
${renderNav(c, otherHref)}
${renderSubPageHead(c, c.faq.backLabel)}
${renderFaq(c)}
${renderCta(c)}
${renderFooter(c)}
<script src="${animeSrc}"></script>
<script src="${scriptSrc}"></script>
</body>
</html>`;
}

function renderLegalPage(c, doc, otherHref, scriptSrc, styleSrc, animeSrc, canonicalPath) {
  return `<!doctype html>
<html lang="${c.htmlLang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>${esc(doc.title)} — Enflow</title>
<meta name="description" content="${esc(doc.subtitle)}" />
<meta property="og:title" content="${esc(doc.title)} — Enflow" />
<meta property="og:description" content="${esc(doc.subtitle)}" />
<meta property="og:type" content="website" />
<meta property="og:image" content="${BASE_URL}/og-image.png" />
${seoTags(c, canonicalPath, otherHref)}
<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
<link rel="stylesheet" href="${styleSrc}" />
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<canvas id="bgWave" class="bg-wave-canvas" aria-hidden="true"></canvas>
${renderNav(c, otherHref)}
${renderSubPageHead(c, doc.backLabel)}
${renderLegalSection(c, doc)}
${renderFooter(c)}
<script src="${animeSrc}"></script>
<script src="${scriptSrc}"></script>
</body>
</html>`;
}

function renderNotFoundPage(c, otherHref, scriptSrc, styleSrc, animeSrc) {
  return `<!doctype html>
<html lang="${c.htmlLang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>${esc(c.notFound.title)} — Enflow</title>
<meta name="robots" content="noindex" />
<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
<link rel="stylesheet" href="${styleSrc}" />
</head>
<body>
<canvas id="bgWave" class="bg-wave-canvas" aria-hidden="true"></canvas>
${renderNav(c, otherHref)}
${renderNotFound(c)}
${renderFooter(c)}
<script src="${animeSrc}"></script>
<script src="${scriptSrc}"></script>
</body>
</html>`;
}

// ── Build ────────────────────────────────────────────────────────────────
mkdirSync(DIST, { recursive: true });
mkdirSync(join(DIST, 'en'), { recursive: true });
mkdirSync(join(DIST, 'dokumanlar'), { recursive: true });
mkdirSync(join(DIST, 'en', 'documents'), { recursive: true });
mkdirSync(join(DIST, 'analitik'), { recursive: true });
mkdirSync(join(DIST, 'en', 'analytics'), { recursive: true });
mkdirSync(join(DIST, 'ekran-turu'), { recursive: true });
mkdirSync(join(DIST, 'en', 'product-tour'), { recursive: true });
mkdirSync(join(DIST, 'sss'), { recursive: true });
mkdirSync(join(DIST, 'en', 'faq'), { recursive: true });
mkdirSync(join(DIST, 'gizlilik-politikasi'), { recursive: true });
mkdirSync(join(DIST, 'en', 'privacy-policy'), { recursive: true });
mkdirSync(join(DIST, 'kullanim-sartlari'), { recursive: true });
mkdirSync(join(DIST, 'en', 'terms-of-use'), { recursive: true });

writeFileSync(join(DIST, 'index.html'), renderPage(content.tr, '/en/', '/script.js', '/styles.css', '/anime.min.js', '/'));
writeFileSync(join(DIST, 'en', 'index.html'), renderPage(content.en, '/', '../script.js', '../styles.css', '../anime.min.js', '/en/'));

writeFileSync(
  join(DIST, 'dokumanlar', 'index.html'),
  renderDocumentsPage(content.tr, '/en/documents/', '../script.js', '../styles.css', '../anime.min.js', '/dokumanlar/')
);
writeFileSync(
  join(DIST, 'en', 'documents', 'index.html'),
  renderDocumentsPage(content.en, '/dokumanlar/', '../../script.js', '../../styles.css', '../../anime.min.js', '/en/documents/')
);

writeFileSync(
  join(DIST, 'analitik', 'index.html'),
  renderAnalyticsPage(content.tr, '/en/analytics/', '../script.js', '../styles.css', '../anime.min.js', '/analitik/')
);
writeFileSync(
  join(DIST, 'en', 'analytics', 'index.html'),
  renderAnalyticsPage(content.en, '/analitik/', '../../script.js', '../../styles.css', '../../anime.min.js', '/en/analytics/')
);

writeFileSync(
  join(DIST, 'ekran-turu', 'index.html'),
  renderProductTourPage(content.tr, '/en/product-tour/', '../script.js', '../styles.css', '../anime.min.js', '/ekran-turu/')
);
writeFileSync(
  join(DIST, 'en', 'product-tour', 'index.html'),
  renderProductTourPage(content.en, '/ekran-turu/', '../../script.js', '../../styles.css', '../../anime.min.js', '/en/product-tour/')
);

writeFileSync(
  join(DIST, 'sss', 'index.html'),
  renderFaqPage(content.tr, '/en/faq/', '../script.js', '../styles.css', '../anime.min.js', '/sss/')
);
writeFileSync(
  join(DIST, 'en', 'faq', 'index.html'),
  renderFaqPage(content.en, '/sss/', '../../script.js', '../../styles.css', '../../anime.min.js', '/en/faq/')
);

writeFileSync(
  join(DIST, 'gizlilik-politikasi', 'index.html'),
  renderLegalPage(content.tr, content.tr.privacyPolicy, '/en/privacy-policy/', '../script.js', '../styles.css', '../anime.min.js', '/gizlilik-politikasi/')
);
writeFileSync(
  join(DIST, 'en', 'privacy-policy', 'index.html'),
  renderLegalPage(content.en, content.en.privacyPolicy, '/gizlilik-politikasi/', '../../script.js', '../../styles.css', '../../anime.min.js', '/en/privacy-policy/')
);

writeFileSync(
  join(DIST, 'kullanim-sartlari', 'index.html'),
  renderLegalPage(content.tr, content.tr.termsOfUse, '/en/terms-of-use/', '../script.js', '../styles.css', '../anime.min.js', '/kullanim-sartlari/')
);
writeFileSync(
  join(DIST, 'en', 'terms-of-use', 'index.html'),
  renderLegalPage(content.en, content.en.termsOfUse, '/kullanim-sartlari/', '../../script.js', '../../styles.css', '../../anime.min.js', '/en/terms-of-use/')
);

// 404 — Vercel statik çıktı kökünde tek bir 404.html dosyasını eşleşmeyen
// her path için otomatik sunar (locale'den bağımsız); TR içerikle üretilir.
writeFileSync(join(DIST, '404.html'), renderNotFoundPage(content.tr, '/en/', '/script.js', '/styles.css', '/anime.min.js'));

// Ekran turu görselleri: assets/screenshots/*  →  dist/screenshots/*
if (existsSync(SHOTS_SRC)) {
  const shotsOut = join(DIST, 'screenshots');
  mkdirSync(shotsOut, { recursive: true });
  for (const f of readdirSync(SHOTS_SRC)) {
    if (/\.(png|jpe?g|webp|avif)$/i.test(f)) copyFileSync(join(SHOTS_SRC, f), join(shotsOut, f));
  }
}

// Satış & pazarlama dokümanları: assets/docs/*.pdf  →  dist/docs/*
const DOCS_SRC = join(HERE, 'assets', 'docs');
if (existsSync(DOCS_SRC)) {
  mkdirSync(join(DIST, 'docs'), { recursive: true });
  for (const f of readdirSync(DOCS_SRC)) {
    if (/\.(pdf|pptx?)$/i.test(f)) copyFileSync(join(DOCS_SRC, f), join(DIST, 'docs', f));
  }
}
copyFileSync(join(HERE, 'styles.css'), join(DIST, 'styles.css'));
copyFileSync(join(HERE, 'script.js'), join(DIST, 'script.js'));
copyFileSync(join(HERE, 'anime.min.js'), join(DIST, 'anime.min.js'));
if (existsSync(join(HERE, 'robots.txt'))) copyFileSync(join(HERE, 'robots.txt'), join(DIST, 'robots.txt'));

// Site doğrulama dosyaları (Google Search Console vb.) — kök dizinde
// googleXXXXXXXX.html olarak bırakılır, dist köküne aynen kopyalanır.
for (const f of readdirSync(HERE)) {
  if (/^google[a-f0-9]+\.html$/.test(f)) copyFileSync(join(HERE, f), join(DIST, f));
}

// Ürün Wiki — ana Enflow reposundan `node scripts/sync-wiki.mjs` ile
// senkronize edilmiş bağımsız tek dosya (bkz. o script). Yoksa build
// sessizce atlar, siteyi bozmaz.
const WIKI_SRC = join(HERE, 'wiki', 'index.html');
if (existsSync(WIKI_SRC)) {
  mkdirSync(join(DIST, 'wiki'), { recursive: true });
  copyFileSync(WIKI_SRC, join(DIST, 'wiki', 'index.html'));
}

// sitemap.xml — TR/EN çifti + hreflang alternates (bkz. seoTags aynı mantık).
const SITEMAP_PAIRS = [
  ['/', '/en/'],
  ['/dokumanlar/', '/en/documents/'],
  ['/analitik/', '/en/analytics/'],
  ['/ekran-turu/', '/en/product-tour/'],
  ['/sss/', '/en/faq/'],
  ['/gizlilik-politikasi/', '/en/privacy-policy/'],
  ['/kullanim-sartlari/', '/en/terms-of-use/'],
];
const urlEntry = (path, trPath, enPath) => `  <url>
    <loc>${BASE_URL}${path}</loc>
    <xhtml:link rel="alternate" hreflang="tr" href="${BASE_URL}${trPath}" />
    <xhtml:link rel="alternate" hreflang="en" href="${BASE_URL}${enPath}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${trPath}" />
  </url>`;
const sitemapUrls = SITEMAP_PAIRS.flatMap(([tr, en]) => [urlEntry(tr, tr, en), urlEntry(en, tr, en)]).join('\n');
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls}
</urlset>
`
);

const ASSETS = join(HERE, 'assets');
for (const f of ['favicon.ico', 'favicon-96x96.png', 'apple-touch-icon.png', 'og-image.png']) {
  const src = join(ASSETS, f);
  if (existsSync(src)) copyFileSync(src, join(DIST, f));
}
const markSrc = join(ASSETS, 'brand', 'enflow-mark.png');
if (existsSync(markSrc)) copyFileSync(markSrc, join(DIST, 'enflow-mark.png'));

console.log('✓ dist/index.html (TR) + dist/en/index.html (EN) + dokumanlar/documents + analitik/analytics + ekran-turu/product-tour sayfaları üretildi.');
