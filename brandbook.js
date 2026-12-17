/* ═══════════════════════════════════════════════════════════
   OPEN OUTCRY — brand book behaviour (page-local)
   Dependency-free. No framework, no polyfill, no scroll polling.

   Jobs, and nothing else:
     1. chrome measurement — the sticky rails publish their own height
     2. contract facts     — release, token and class counts from the
                             loaded stylesheets; the Floor readout, the
                             chart and the receipt all read these
     3. ink roles          — every register role resolved per register
     4. the receipt        — measurements taken in this session
     5. the Tape           — chapter state via IntersectionObserver
     6. quotation controls — one inset per plate, never a page repaint
     7. state filter       — search, count, clear, restore
     8. print              — open disclosures for Paper, then restore

   Anything that cannot be read reports "Unavailable", never a zero.
   ═══════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const UNAVAILABLE = 'Unavailable';
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  /* ── 1 · chrome measurement ──
     The Tape flips from a vertical rail to a horizontal strip, so sticky
     offsets and anchor scroll-margins are measured rather than guessed. */
  const shell = $('.book-shell');
  const top   = $('.book-top');
  const nav   = $('#tape-nav');
  const horizontalTape = matchMedia('(max-width: 1099px)');

  function measureChrome() {
    if (!shell || !top || !nav) return;
    const topH = Math.round(top.getBoundingClientRect().height);
    const navH = horizontalTape.matches ? Math.round(nav.getBoundingClientRect().height) : 0;
    shell.style.setProperty('--book-top-h', topH + 'px');
    shell.style.setProperty('--book-chrome-h', (topH + navH) + 'px');
  }
  measureChrome();
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(measureChrome);
    if (top) ro.observe(top);
    if (nav) ro.observe(nav);
  }
  addEventListener('resize', measureChrome, { passive: true });

  /* ── 2 · contract facts ──
     Counted from the stylesheets the browser parsed, so they cannot drift
     from the files. Reading cssRules on a sheet the page could not load
     same-origin throws (file://, a blocked CDN); that reports Unavailable. */
  function sheetFor(name) {
    return [...document.styleSheets].find(s => {
      try { return new URL(s.href || '', location.href).pathname.split('/').pop() === name; }
      catch { return false; }
    });
  }
  function rulesOf(sheet) {
    try { return sheet ? [...sheet.cssRules] : null; } catch { return null; }
  }
  function flatten(rules, out = []) {
    for (const r of rules) {
      out.push(r);
      if (r.cssRules) { try { flatten([...r.cssRules], out); } catch { /* opaque */ } }
    }
    return out;
  }
  function countTokens() {
    const rules = rulesOf(sheetFor('tokens.css'));
    if (!rules) return null;
    const names = new Set();
    for (const r of flatten(rules)) {
      if (!r.style) continue;
      for (const prop of r.style) if (prop.startsWith('--oo-')) names.add(prop);
    }
    return names.size;
  }
  function countClasses() {
    const rules = rulesOf(sheetFor('components.css'));
    if (!rules) return null;
    const names = new Set();
    for (const r of flatten(rules)) {
      if (!r.selectorText) continue;
      for (const m of r.selectorText.matchAll(/\.(oo-[a-z0-9-]+)/gi)) names.add(m[1]);
    }
    return names.size;
  }

  /* the release is a quoted CSS string so .oo-version can print it; strip the
     quotes to read the bare number */
  const release = getComputedStyle(document.documentElement)
    .getPropertyValue('--oo-release').trim().replace(/^["']|["']$/g, '') || null;
  const facts = { tokens: countTokens(), components: countClasses() };
  const show = n => (n === null ? UNAVAILABLE : String(n));

  // .oo-version prints the release from CSS; without the contract it has
  // nothing to print, so say so rather than leave a blank
  if (!release) for (const el of $$('[data-release]')) el.textContent = UNAVAILABLE;

  setText('readout-release',    release ? 'v' + release : UNAVAILABLE);
  setText('readout-tokens',     show(facts.tokens));
  setText('readout-components', show(facts.components));
  setText('fact-tokens',        show(facts.tokens));
  setText('fact-components',    show(facts.components));
  setText('chart-tokens',       show(facts.tokens));
  setText('chart-components',   show(facts.components));

  /* ── the chart: one revision, so two labelled bars and no trend ── */
  const bars = $('#chart-bars');
  if (bars) {
    const max = Math.max(facts.tokens ?? 0, facts.components ?? 0);
    if (facts.tokens !== null && facts.components !== null && max > 0) {
      const row = (label, n) =>
        `<div class="book-bar-row"><span>${esc(label)}</span>` +
        `<span class="book-bar-track"><svg viewBox="0 0 100 20" preserveAspectRatio="none">` +
        `<rect x="0" y="2" height="16" width="${(n / max * 100).toFixed(2)}"></rect></svg></span>` +
        `<span>${n}</span></div>`;
      bars.innerHTML =
        row('tokens.css', facts.tokens) +
        row('components.css', facts.components) +
        `<div class="book-bar-base"><span></span><span>0 · baseline</span><span></span></div>`;
      setText('chart-finding',
        `tokens.css declares ${facts.tokens} --oo- custom properties and components.css uses ` +
        `${facts.components} .oo- classes in release ${release ? 'v' + release : 'Unavailable'}. ` +
        `This is one revision; it shows size, not change.`);
    } else {
      bars.innerHTML = '';
      setText('chart-finding',
        'Unavailable: this browser would not expose the stylesheet rules (for example over file://), ' +
        'so nothing was counted. No bars are drawn; this is not a zero.');
    }
  }

  /* ── 3 · ink roles, resolved per register ──
     Each probe sits inside the real register or Paper boundary, so the value
     shown is the one a component in that context would paint. Roles are
     authored here because a role is editorial; values come from the sheet. */
  const ROLES = [
    ['--r-stage',      'Stage'],
    ['--r-pane',       'Opaque pane'],
    ['--r-fg',         'Primary ink'],
    ['--r-fg-dim',     'Secondary ink'],
    ['--r-muted',      'Muted ink'],
    ['--r-voice',      'Voice'],
    ['--r-voice-dim',  'Dim voice, subordinate'],
    ['--r-line',       'Hairline'],
    ['--r-structure',  'Structural rule'],
    ['--r-control',    'Control edge'],
    ['--r-up',         'Up', 'ink'],
    ['--r-down',       'Down', 'ink'],
    ['--r-warn',       'Caution, with a written warning', 'ink'],
    ['--r-evidence',   'Evidence · ink only, never a surface', 'ink'],
    ['--r-provider',   'Provider · ink only, never a surface', 'ink'],
    ['--r-seat-up',    'Up seat · 14% into the stage'],
    ['--r-seat-down',  'Down seat · 14% into the stage'],
    ['--r-seat-warn',  'Caution seat · 14% into the stage'],
  ];
  const PROBES = ['console', 'broadcast', 'paper-console', 'paper-broadcast'];

  const hex2 = n => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, '0');
  function toHex(color) {
    let parts = null, scale = 1;
    let m = color.match(/^rgba?\(([^)]+)\)$/);
    if (m) parts = m[1];
    else if ((m = color.match(/^color\(srgb\s+([^)]+)\)$/))) { parts = m[1]; scale = 255; }
    if (!parts) return color;
    const [r, g, b, a = 1] = parts.split(/[\s,/]+/).filter(Boolean).map(Number);
    const base = '#' + hex2(r * scale) + hex2(g * scale) + hex2(b * scale);
    return a < 1 ? `${base} · α ${+a.toFixed(2)}` : base;
  }

  const roleBody = $('#role-ledger');
  if (roleBody) {
    const probes = PROBES.map(key => {
      const host = $(`[data-probe="${key}"]`);
      if (!host) return null;
      const swatch = document.createElement('span');
      host.append(swatch);
      return { host, swatch };
    });
    let html = '';
    for (const [name, role, ink] of ROLES) {
      html += `<tr><th scope="row"><span class="book-role-name">${esc(name)}</span><span class="book-role-use">${esc(role)}</span></th>`;
      for (const p of probes) {
        const declared = p ? getComputedStyle(p.host).getPropertyValue(name).trim() : '';
        if (!declared) { html += `<td>${UNAVAILABLE}</td>`; continue; }
        p.swatch.style.color = `var(${name})`;
        const value = toHex(getComputedStyle(p.swatch).color);
        const chip = ink
          ? `<span class="book-chip book-chip--ink" style="color:${esc(value.split(' ')[0])}" aria-hidden="true">▮</span>`
          : `<span class="book-chip" style="background-color:${esc(value.split(' ')[0])}" aria-hidden="true"></span>`;
        html += `<td>${chip}${esc(value)}</td>`;
      }
      html += '</tr>';
    }
    roleBody.innerHTML = html;
  }

  /* ── 4 · the receipt's self-observed checks ──
     What was measured in this session, or Unavailable. No compliance score. */
  function reportEnvironment() {
    const de = document.documentElement;
    setText('fact-motion', reduced.matches
      ? 'Reduce: beam, cursor and reveal stopped; all information still rendered'
      : 'No preference: sanctioned motion running');
    setText('fact-viewport', `${Math.round(innerWidth)} × ${Math.round(innerHeight)} CSS px · DPR ${devicePixelRatio}`);
    const over = de.scrollWidth - de.clientWidth;
    const el = document.getElementById('fact-overflow');
    if (el) {
      el.textContent = over > 0 ? `✕ ${over}px observed at this viewport` : '✓ none observed at this viewport';
      el.className = over > 0 ? 'down' : 'up';
    }
    // local sheets by filename, remote ones by host
    const files = [...new Set([...document.styleSheets].map(s => {
      if (!s.href) return null;
      const u = new URL(s.href, location.href);
      return u.origin === location.origin ? u.pathname.split('/').pop() : u.host;
    }).filter(Boolean))];
    setText('fact-files', files.length ? files.concat('brandbook.js').join(' · ') : UNAVAILABLE);
  }
  reportEnvironment();
  addEventListener('resize', reportEnvironment, { passive: true });
  reduced.addEventListener('change', reportEnvironment);

  /* ── 5 · the Tape carries chapter state ──
     Only the STOPS are observed; the Ledger's nested links are not stops,
     or resolving to one would close the sublist the moment it was used. */
  const links = $$('#tape-nav a[data-tape-stop]');
  const acts  = links
    .map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))))
    .filter(Boolean);

  if (acts.length && 'IntersectionObserver' in window) {
    let current = null;

    const mark = act => {
      if (!act || act === current) return;
      current = act;
      let active = null;
      for (const a of links) {
        const on = a.hash.slice(1) === act.id;
        if (on) { a.setAttribute('aria-current', 'location'); active = a; }
        else a.removeAttribute('aria-current');
        const glyph = a.querySelector('.book-tape-mark');
        if (glyph) glyph.textContent = on ? '▶' : '▸';
      }
      // as a strip the Tape scrolls; keep the active stop in view without
      // moving the page (scrollIntoView would fight the anchor)
      if (active && horizontalTape.matches) {
        const want = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
        nav.scrollLeft = Math.max(0, want);
      }
    };

    const chromeH = () => {
      const v = getComputedStyle(shell || document.documentElement).getPropertyValue('--book-chrome-h');
      return parseInt(v, 10) || 80;
    };

    // the last act whose top has crossed the line is the one being read
    const resolve = () => {
      const de = document.documentElement;
      if (innerHeight + Math.ceil(scrollY) >= de.scrollHeight - 2) return acts[acts.length - 1];
      const line = chromeH() + 24;
      let best = acts[0];
      for (const a of acts) if (a.getBoundingClientRect().top <= line) best = a;
      return best;
    };

    let io;
    const build = () => {
      if (io) io.disconnect();
      io = new IntersectionObserver(() => mark(resolve()), {
        rootMargin: `-${chromeH()}px 0px -40% 0px`, threshold: 0
      });
      for (const a of acts) io.observe(a);
    };
    build();
    horizontalTape.addEventListener('change', () => { measureChrome(); build(); });

    for (const a of links) {
      a.addEventListener('click', () => {
        const target = document.getElementById(a.hash.slice(1));
        if (target) mark(target);
      });
    }
  }

  /* ── plate reveal · once per chapter ── */
  const plates = $$('.oo-plate-figure[data-reveal]');
  if (plates.length && !reduced.matches && 'IntersectionObserver' in window) {
    const po = new IntersectionObserver((entries, obs) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-revealed');
        obs.unobserve(e.target);
      }
    }, { threshold: 0.05 });
    for (const p of plates) po.observe(p);
  } else {
    for (const p of plates) p.classList.add('is-revealed');
  }

  /* ── the SVG path draws when the diagram it explains comes into view ── */
  const paths = $$('.oo-draw-path');
  if (paths.length && 'IntersectionObserver' in window) {
    const so = new IntersectionObserver((entries, obs) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-drawing');
        obs.unobserve(e.target);
      }
    }, { threshold: 0.4 });
    for (const p of paths) so.observe(p);
  }

  /* ── 6 · quotation controls ──
     Each control reveals ONE inset from the other register; the dominant
     register never repaints. `hidden` really removes the panel. */
  for (const btn of $$('.book-reveal > [aria-controls][aria-expanded]')) {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) continue;
    const closedLabel = btn.textContent;
    const openLabel = closedLabel.replace(/^Show\b/, 'Hide');
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
      btn.textContent = open ? closedLabel : openLabel;
    });
  }

  /* ── 7 · state filter ──
     The query stays visible, the count is announced politely, Clear search
     restores the full list and returns focus to the field. */
  const field = $('#state-filter');
  const reset = $('#state-filter-reset');
  const rows  = $$('#state-rows > tr');
  const empty = $('#state-empty');
  if (field && rows.length) {
    const filter = () => {
      const q = field.value.trim().toLowerCase();
      let shown = 0;
      for (const r of rows) {
        const hit = !q || r.textContent.toLowerCase().includes(q);
        r.hidden = !hit;
        if (hit) shown++;
      }
      if (empty) empty.hidden = shown > 0;
      setText('state-filter-count', shown
        ? `${shown} of ${rows.length} states`
        : 'No matching states. Clear search to see all six.');
    };
    field.addEventListener('input', filter);
    if (reset) reset.addEventListener('click', () => { field.value = ''; filter(); field.focus(); });
    filter();
  }

  /* ── 8 · print: Paper shows what the screen keeps behind a control ── */
  let reopened = [];
  addEventListener('beforeprint', () => {
    reopened = $$('details:not([open])');
    for (const d of reopened) d.open = true;
  });
  addEventListener('afterprint', () => {
    for (const d of reopened) d.open = false;
    reopened = [];
  });
})();
