/* ==========================================================================
   JORDI COLOMER — WELCOME TO IA WORLD
   Interactive Engine: 7-Language i18n, LikeIt! Scroll-Scrubbed Portals,
   Live Animated Project Strip & Full Admin Editor Studio
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'jordi_portfolio_data_v1';
  const LANG_KEY = 'jordi_portfolio_lang_v1';
  const ADMIN_SESSION_KEY = 'jordi_portfolio_admin_unlocked_v1';
  const ADMIN_PIN_KEY = 'jordi_portfolio_admin_pin_v1';

  let state = {
    lang: 'ca',
    data: deepClone(window.DEFAULT_PORTFOLIO_DATA),
    adminTab: 'projects',
    editingProjectId: null,
    marqueePaused: false,
    marqueeOffset: 0,
    isAdmin: false,
    pendingAdminOpen: null
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function t(path) {
    const dict = window.I18N[state.lang] || window.I18N.ca;
    return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : path), dict);
  }

  function loc(val) {
    if (val == null) return '';
    if (typeof val === 'string') return val;
    return val[state.lang] || val.ca || val.en || Object.values(val)[0] || '';
  }

  function setLoc(obj, key, newVal) {
    if (typeof obj[key] === 'string' || !obj[key]) {
      obj[key] = { [state.lang]: newVal };
    } else {
      obj[key][state.lang] = newVal;
    }
  }

  // ==================== SVG ICON LIBRARIES ====================
  const SOCIAL_SVGS = {
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`
  };

  const WHAT_ICONS = {
    ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 3 3v1a3 3 0 0 1-2 2.83V16a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4v-2.17A3 3 0 0 1 5 11v-1a3 3 0 0 1 3-3V6a4 4 0 0 1 4-4z"/><circle cx="9.5" cy="10.5" r="1"/><circle cx="14.5" cy="10.5" r="1"/><path d="M9.5 14.5h5"/></svg>`,
    automation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    fullstack: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><polyline points="8 21 16 21"/><line x1="12" y1="17" x2="12" y2="21"/><polyline points="9 8 6 10 9 12"/><polyline points="15 8 18 10 15 12"/><line x1="13" y1="7" x2="11" y2="13"/></svg>`,
    enterprise: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
    product: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
  };

  const FACT_ICONS = {
    years: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    ntt: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    gpa: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    auto: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
  };

  function getTechIconSvg(key, color) {
    const c = color || '#38bdf8';
    const map = {
      ai: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
      react: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.7"><circle cx="12" cy="12" r="2.2" fill="${c}"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>`,
      node: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><path d="M9 15V9l6 6V9"/></svg>`,
      js: `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill="${c}"/><text x="12" y="16.5" text-anchor="middle" font-family="monospace" font-weight="800" font-size="11" fill="#0b1220">JS</text></svg>`,
      html: `<svg viewBox="0 0 24 24"><polygon points="3 2 21 2 19.3 19.5 12 22 4.7 19.5" fill="${c}"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="11" fill="#fff">5</text></svg>`,
      css: `<svg viewBox="0 0 24 24"><polygon points="3 2 21 2 19.3 19.5 12 22 4.7 19.5" fill="${c}"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="11" fill="#fff">3</text></svg>`,
      oracle: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2"><rect x="2" y="7" width="20" height="10" rx="5"/></svg>`,
      pg: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>`,
      mysql: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8"><path d="M4 17c2-6 6-11 11-11 3 0 5 2 5 5 0 4-3 7-8 7H4z"/><circle cx="15" cy="9.5" r="1" fill="${c}"/></svg>`,
      sqlite: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`,
      aws: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9"><path d="M4 15.5c4.5 3.2 11.5 3.2 16 0"/><path d="M18 13.5l2.5 1.8-1 2.7"/><path d="M6 11l2-5 2 5M12 6l1.5 5 1.5-5 1.5 5 1.5-5"/></svg>`,
      dynamics: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9"><polygon points="5 3 19 9 19 15 5 21 5 3"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
      jira: `<svg viewBox="0 0 24 24" fill="${c}"><path d="M11.5 2L4 9.5l4 4L15.5 6 11.5 2zm4.5 4.5L8.5 14l4 4L20 10.5l-4-4z"/></svg>`,
      git: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M6 8.5V12a4 4 0 0 0 6 3.5M18 8.5V12a4 4 0 0 1-6 3.5"/></svg>`,
      ps: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="3"/><polyline points="7 9 11 12 7 15"/><line x1="13" y1="15" x2="17" y2="15"/></svg>`,
      java: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="5"/><line x1="10" y1="2" x2="10" y2="5"/><line x1="14" y1="2" x2="14" y2="5"/></svg>`,
      vite: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9"><polygon points="13 2 3 14 11 14 10 22 21 9 13 9 13 2"/></svg>`,
      vscode: `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9"><polyline points="16 3 21 5 21 19 16 21 3 12 16 3"/><line x1="16" y1="3" x2="16" y2="21"/></svg>`
    };
    return map[key] || `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9"><circle cx="12" cy="12" r="8"/><path d="M9 12h6M12 9v6"/></svg>`;
  }

  // ==================== PERSISTENCE (SERVER + LOCALSTORAGE) ====================
  async function loadInitialData() {
    // Determine initial language from URL (?lang=ca) or localStorage
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    const savedLang = localStorage.getItem(LANG_KEY);
    const validCodes = window.PORTFOLIO_LANGUAGES.map(l => l.code);
    if (urlLang && validCodes.includes(urlLang)) state.lang = urlLang;
    else if (savedLang && validCodes.includes(savedLang)) state.lang = savedLang;

    // Try loading persisted data from server first
    try {
      const res = await fetch('/api/portfolio', { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        if (json && json.saved && json.data) {
          state.data = mergeDefaults(json.data);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
          return;
        }
      }
    } catch (_) {
      // Static mode fallback
    }

    // Fallback to localStorage
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        state.data = mergeDefaults(JSON.parse(cached));
      }
    } catch (_) {
      state.data = deepClone(window.DEFAULT_PORTFOLIO_DATA);
    }
  }

  function mergeDefaults(saved) {
    const base = deepClone(window.DEFAULT_PORTFOLIO_DATA);
    return {
      ...base,
      ...saved,
      settings: { ...base.settings, ...(saved.settings || {}) },
      hero: { ...base.hero, ...(saved.hero || {}) },
      about: { ...base.about, ...(saved.about || {}) },
      quote: { ...base.quote, ...(saved.quote || {}) }
    };
  }

  async function saveData(showFeedback = true) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    let serverOk = false;
    try {
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.data)
      });
      serverOk = res.ok;
    } catch (_) {
      serverOk = false;
    }

    const statusEl = document.getElementById('adminSaveStatus');
    if (statusEl) {
      statusEl.textContent = serverOk ? '✓ Desat al servidor' : '✓ Desat localment';
      setTimeout(() => { statusEl.textContent = ''; }, 3000);
    }
    if (showFeedback) {
      showToast(t('admin.savedToast'));
    }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('is-show'), 2800);
  }

  // ==================== APPLY THEME / SETTINGS ====================
  function applyVisualSettings() {
    const s = state.data.settings;
    document.documentElement.style.setProperty('--accent', s.accentHex || '#38bdf8');
    document.documentElement.style.setProperty('--marquee-speed', `${Number(s.marqueeSpeed) || 38}s`);
    document.body.classList.toggle('portals-off', !s.scrollPortalsEnabled);

    const shell = document.getElementById('marqueeShell');
    const toggleBtn = document.getElementById('marqueeToggle');
    const toggleTxt = document.getElementById('marqueeToggleText');
    const paused = !s.marqueeEnabled || state.marqueePaused;
    if (shell) shell.classList.toggle('is-paused', paused);
    if (toggleBtn) toggleBtn.classList.toggle('is-paused', paused);
    if (toggleTxt) toggleTxt.textContent = paused ? t('projects.motionPaused') : t('projects.motionLive');
  }

  // ==================== RENDER ALL PORTFOLIO SECTIONS ====================
  function renderAll() {
    document.documentElement.lang = state.lang;
    applyVisualSettings();
    renderI18nStatics();
    renderLanguageSwitcher();
    renderSocials();
    renderHero();
    renderAbout();
    renderProjectsMarquee();
    renderCapabilities();
    renderExperience();
    renderContact();
    observeReveals();
  }

  function renderI18nStatics() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
  }

  function renderLanguageSwitcher() {
    const current = window.PORTFOLIO_LANGUAGES.find(l => l.code === state.lang) || window.PORTFOLIO_LANGUAGES[0];
    document.getElementById('langCurrentFlag').innerHTML = current.flagSvg;
    document.getElementById('langCurrentCode').textContent = current.short;

    const menu = document.getElementById('langMenu');
    menu.innerHTML = window.PORTFOLIO_LANGUAGES.map(lang => `
      <button type="button" class="lang-option ${lang.code === state.lang ? 'is-active' : ''}" data-lang="${lang.code}" role="option">
        <span class="lang-option__flag">${lang.flagSvg}</span>
        <span>${escHtml(lang.label)}</span>
        ${lang.code === state.lang ? '<span class="lang-option__check">✓</span>' : ''}
      </button>
    `).join('');

    menu.querySelectorAll('.lang-option').forEach(btn => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        localStorage.setItem(LANG_KEY, state.lang);
        const url = new URL(window.location.href);
        url.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', url.toString());
        document.getElementById('langSwitcher').classList.remove('is-open');
        renderAll();
        if (document.getElementById('adminDrawer').classList.contains('is-open')) {
          renderAdminTab();
        }
      });
    });
  }

  function renderSocials() {
    const html = state.data.socials.map(s => `
      <a class="social-icon" href="${escHtml(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escHtml(s.label)}" title="${escHtml(s.label)}">
        ${SOCIAL_SVGS[s.id] || SOCIAL_SVGS.linkedin}
      </a>
    `).join('');
    document.getElementById('navSocials').innerHTML = html;
    document.getElementById('footerSocials').innerHTML = html;
    const mobSoc = document.getElementById('mobileNavSocials');
    if (mobSoc) mobSoc.innerHTML = html;
  }

  function renderHero() {
    const h = state.data.hero;
    const s = state.data.settings;
    document.getElementById('navMonogram').textContent = h.initial || 'J';
    document.getElementById('heroWatermark').textContent = h.initial || 'J';
    document.getElementById('quoteMonogram').textContent = h.initial || 'J';
    document.getElementById('heroInitialBox').textContent = h.initial || 'J';
    document.getElementById('heroMainName').textContent = h.mainName || 'ORDI COLOMER';
    document.getElementById('heroSuffix').textContent = h.suffix || 'AI';
    document.getElementById('heroEyebrow').innerHTML =
      `<span class="eyebrow-light">${escHtml(h.eyebrowLight)}</span> <span class="eyebrow-accent">${escHtml(h.eyebrowAccent)}</span>`;
    document.getElementById('heroRole').textContent = loc(h.role);
    document.getElementById('heroDesc').textContent = loc(h.desc);
    document.getElementById('heroPortrait').src = s.portraitSrc || 'assets/hero-jordi-house.jpg';
    document.getElementById('heroLinkedInCta').href = s.personalLinkedin || 'https://www.linkedin.com/in/jordicf10/';
  }

  function renderAbout() {
    const a = state.data.about;
    document.getElementById('aboutLead').textContent = loc(a.lead);
    document.getElementById('aboutText').textContent = loc(a.text);
    document.getElementById('aboutBadges').innerHTML = (a.badges || [])
      .map(b => `<span class="about-badge">${escHtml(b)}</span>`).join('');
    document.getElementById('aboutStats').innerHTML = (a.stats || [])
      .map(st => `
        <div class="stat-metric">
          <span class="stat-metric__val">${escHtml(st.value)}</span>
          <span class="stat-metric__label">${escHtml(loc(st.label))}</span>
        </div>
      `).join('');

    const brainImg = document.querySelector('.brain-hud__img');
    if (brainImg && state.data.settings.brainSrc) brainImg.src = state.data.settings.brainSrc;

    document.getElementById('quoteText').textContent = loc(state.data.quote.text);
    document.getElementById('quoteAuthor').textContent = state.data.quote.author || '— Jordi Colomer';
  }

  // ==================== LIVE ANIMATED PROJECT VISUALS ====================
  function renderProjectVisual(project) {
    if (project.animation === 'custom-image' && project.customImage) {
      return `<img class="custom-cover" src="${escHtml(project.customImage)}" alt="${escHtml(project.title)}" />`;
    }

    switch (project.animation) {
      case 'likeit-opening': {
        const slogans = {
          ca: 'El món mereix descobrir la teva idea',
          es: 'El mundo merece descubrir tu idea',
          en: 'The world deserves to discover your idea',
          fr: 'Le monde mérite de découvrir votre idée',
          de: 'Die Welt verdient es, deine Idee zu entdecken',
          it: 'Il mondo merita di scoprire la tua idea',
          pt: 'O mundo merece descobrir a tua ideia'
        };
        return `
          <div class="anim-likeit">
            <div class="likeit-aurora likeit-aurora--1"></div>
            <div class="likeit-aurora likeit-aurora--2"></div>
            <div class="likeit-vortex"></div>
            <div class="likeit-orbit"></div>
            <div class="likeit-polaroid likeit-polaroid--1"></div>
            <div class="likeit-polaroid likeit-polaroid--2"></div>
            <div class="likeit-polaroid likeit-polaroid--3"></div>
            <div class="likeit-polaroid likeit-polaroid--4"></div>
            <div class="likeit-brand-center">
              <div class="likeit-logo-row">
                <svg class="likeit-hex" viewBox="0 0 36 36" fill="none">
                  <path d="M18 2L31 9.5V26.5L18 34L5 26.5V9.5L18 2Z" fill="#142039" stroke="#4f46e5" stroke-width="2"/>
                  <path d="M11.5 18.5L16 23L25 13.5" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="25.5" cy="13" r="2.8" fill="#06b6d4"/>
                </svg>
                <span class="likeit-wordmark">Like<span>It!</span></span>
              </div>
              <div class="likeit-tagline">${escHtml(slogans[state.lang] || slogans.ca)}</div>
            </div>
          </div>
        `;
      }

      case 'ai-core':
        return `
          <div class="anim-ai-core">
            <div class="ai-core-ring ai-core-ring--1"></div>
            <div class="ai-core-ring ai-core-ring--2"></div>
            <div class="ai-core-orb">RAG</div>
            <div class="ai-core-stream">
              <span>OLLAMA // LOCAL</span>
              <span>TEXT-TO-SQL · 100% PRIVAT</span>
            </div>
          </div>
        `;

      case 'kpi-stream':
        return `
          <div class="anim-kpi-stream">
            <div class="kpi-bars">
              <span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span>
            </div>
            <div class="kpi-status">
              <span>ORACLE PL/SQL · AWS RDS</span>
              <span>24×7 LIVE</span>
            </div>
          </div>
        `;

      case 'browser-ext':
        return `
          <div class="anim-browser-ext">
            <div class="ext-window">
              <div class="ext-window__bar"><i></i><i></i><i></i></div>
              <div class="ext-window__timer">
                <span>⏱ 00:42:18 · JIRA SYNC</span>
                <span class="ext-badge-sync">● LIVE</span>
              </div>
            </div>
          </div>
        `;

      case 'code-matrix':
      default:
        return `
          <div class="anim-code-matrix">
            <div class="code-scroll">
              <span><em>const</em> ai = <strong>orchestrate</strong>(['local', 'cloud']);</span>
              <span><em>await</em> pipeline.<strong>automate</strong>({ mode: 'unconditioned' });</span>
              <span><em>deploy</em>('github.com/jordicf10') → <strong>OK 200</strong></span>
              <span><em>rag</em>.query(semanticVector) → <strong>99.4%</strong></span>
              <span><em>const</em> ai = <strong>orchestrate</strong>(['local', 'cloud']);</span>
              <span><em>await</em> pipeline.<strong>automate</strong>({ mode: 'unconditioned' });</span>
              <span><em>deploy</em>('github.com/jordicf10') → <strong>OK 200</strong></span>
              <span><em>rag</em>.query(semanticVector) → <strong>99.4%</strong></span>
            </div>
          </div>
        `;
    }
  }

  function renderProjectsMarquee() {
    const track = document.getElementById('marqueeTrack');
    const visibleProjects = (state.data.projects || []).filter(p => p.visible !== false);

    const buildCard = (proj) => `
      <article class="project-card" data-project-id="${escHtml(proj.id)}">
        <div class="project-card__stage">
          ${renderProjectVisual(proj)}
          <div class="project-card__overlay"></div>
          <div class="project-card__top">
            <span class="project-card__code">${escHtml(proj.code || '01')}</span>
            <span class="project-card__live-pill">LIVE MOTION</span>
          </div>
        </div>
        <div class="project-card__body">
          <span class="project-card__cat">${escHtml(proj.category || 'PROJECT')}</span>
          <h3 class="project-card__title">${escHtml(proj.title)}</h3>
          <p class="project-card__sub">${escHtml(loc(proj.subtitle))}</p>
          <div class="project-card__footer">
            <div class="project-card__tags">
              ${(proj.tags || []).slice(0, 3).map(tag => `<span class="mini-tag">${escHtml(tag)}</span>`).join('')}
            </div>
            <span class="project-card__play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><polygon points="8 5 19 12 8 19 8 5"/></svg>
            </span>
          </div>
        </div>
      </article>
    `;

    // Duplicate list for seamless infinite horizontal marquee
    const cardsHtml = visibleProjects.map(buildCard).join('');
    track.innerHTML = cardsHtml + cardsHtml;

    track.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-project-id');
        const proj = state.data.projects.find(p => p.id === id);
        if (proj) openProjectModal(proj);
      });
    });
  }

  function openProjectModal(proj) {
    const modal = document.getElementById('projectModal');
    document.getElementById('projModalStage').innerHTML = renderProjectVisual(proj);
    document.getElementById('projModalCode').textContent = proj.code || '01';
    document.getElementById('projModalCat').textContent = proj.category || 'PROJECT';
    document.getElementById('projModalTitle').textContent = proj.title;
    document.getElementById('projModalDesc').textContent = loc(proj.description) || loc(proj.subtitle);
    document.getElementById('projModalTags').innerHTML = (proj.tags || [])
      .map(tag => `<span class="mini-tag">${escHtml(tag)}</span>`).join('');

    const urlBtn = document.getElementById('projModalUrl');
    if (proj.url) {
      urlBtn.href = proj.url;
      urlBtn.style.display = 'inline-flex';
    } else {
      urlBtn.style.display = 'none';
    }

    document.getElementById('projModalEdit').onclick = () => {
      closeProjectModal();
      openAdmin('projects', proj.id);
    };

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function renderCapabilities() {
    // WHAT I DO
    document.getElementById('whatIDoGrid').innerHTML = (state.data.whatIDo || []).map(item => `
      <div class="what-item">
        <div class="what-icon">${WHAT_ICONS[item.icon] || WHAT_ICONS.ai}</div>
        <div>
          <h3>${escHtml(loc(item.title))}</h3>
          <p>${escHtml(loc(item.desc))}</p>
        </div>
      </div>
    `).join('');

    // MY SKILLS
    document.getElementById('skillsBars').innerHTML = (state.data.skills || []).map(sk => `
      <div class="skill-row">
        <div class="skill-row__head">
          <span class="skill-row__name">${escHtml(sk.name)}</span>
          <span class="skill-row__pct">${Number(sk.percent)}%</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" data-pct="${Number(sk.percent)}"></div>
        </div>
      </div>
    `).join('');

    // TECHNOLOGIES I USE
    document.getElementById('techGrid').innerHTML = (state.data.technologies || []).map(tech => `
      <div class="tech-tile" title="${escHtml(tech.name)}">
        <div class="tech-tile__badge">${getTechIconSvg(tech.key, tech.color)}</div>
        <span class="tech-tile__name">${escHtml(tech.name)}</span>
      </div>
    `).join('');

    // SOME FACTS ABOUT ME
    document.getElementById('factsGrid').innerHTML = (state.data.facts || []).map(f => `
      <div class="fact-box">
        <div class="fact-box__icon">${FACT_ICONS[f.icon] || FACT_ICONS.auto}</div>
        <div>
          <span class="fact-box__val">${escHtml(f.value)}</span>
          <span class="fact-box__label">${escHtml(loc(f.label))}</span>
        </div>
      </div>
    `).join('');
  }

  function renderExperience() {
    document.getElementById('experienceTimeline').innerHTML = (state.data.experience || []).map(ex => `
      <article class="timeline-card ${ex.current ? 'is-current' : ''}">
        <div class="timeline-card__top">
          <h3 class="timeline-card__role">${escHtml(ex.role)}</h3>
          <span class="timeline-card__period">${escHtml(ex.period)}</span>
        </div>
        <div class="timeline-card__company">${escHtml(ex.company)} · ${escHtml(ex.location || '')}</div>
        <p class="timeline-card__desc">${escHtml(loc(ex.desc))}</p>
      </article>
    `).join('');

    document.getElementById('educationList').innerHTML = (state.data.education || []).map(ed => `
      <article class="edu-card">
        <h3 class="edu-card__degree">${escHtml(ed.degree)}</h3>
        <div class="edu-card__meta">
          <span>${escHtml(ed.school)} · ${escHtml(ed.period)}</span>
          ${ed.badge ? `<span class="edu-card__badge">${escHtml(ed.badge)}</span>` : ''}
        </div>
      </article>
    `).join('');

    document.getElementById('languagesList').innerHTML = (state.data.languages || []).map(lg => `
      <div class="lang-pill-card">
        <div class="lang-pill-card__head">
          <strong>${escHtml(lg.name)}</strong>
          <span>${escHtml(lg.level)}</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" data-pct="${Number(lg.pct || 80)}"></div>
        </div>
      </div>
    `).join('');
  }

  function renderContact() {
    const s = state.data.settings;
    const emailEl = document.getElementById('contactEmail');
    if (emailEl && s.email) {
      emailEl.textContent = s.email;
      emailEl.href = `mailto:${s.email}`;
    }
    const avatar = document.querySelector('.contact-avatar');
    if (avatar && s.avatarSrc) avatar.src = s.avatarSrc;
  }

  // ==================== LIKEIT!-INSPIRED SCROLL-SCRUBBING PORTAL ENGINE ====================
  function initScrollEngine() {
    const portals = Array.from(document.querySelectorAll('.chapter-portal'));
    const portalStates = portals.map(() => ({ progress: 0 }));
    const sections = Array.from(document.querySelectorAll('section[data-index]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const railDots = Array.from(document.querySelectorAll('.side-rail__dot'));
    const railNum = document.getElementById('sideRailNum');
    const progressEl = document.getElementById('scrollProgress');
    const topNav = document.getElementById('topNav');

    let lastTime = performance.now();

    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

    function tick(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const smooth = 1 - Math.exp(-dt * 9);

      const vh = window.innerHeight || 900;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      if (progressEl) progressEl.style.width = `${(scrollY / maxScroll) * 100}%`;
      if (topNav) topNav.classList.toggle('is-scrolled', scrollY > 36);

      // Scrub every LikeIt!-style chapter portal (plateau peak so numbers stay crisp & readable on mobile & desktop)
      if (state.data.settings.scrollPortalsEnabled) {
        const isMobile = window.innerWidth <= 820;
        const maxBlur = isMobile ? 7 : 14;
        const maxShift = isMobile ? 22 : 52;
        const minScale = isMobile ? 0.84 : 0.72;
        const exitZoom = isMobile ? 0.14 : 0.28;

        portals.forEach((portal, i) => {
          const rect = portal.getBoundingClientRect();
          const raw = (vh - rect.top) / (vh + rect.height);
          const target = Math.max(0, Math.min(1, raw));
          portalStates[i].progress += (target - portalStates[i].progress) * smooth;
          const p = portalStates[i].progress;

          const pin = portal.querySelector('.chapter-portal__pin');
          if (!pin) return;

          let opacity = 1;
          let blur = 0;
          let scale = 1;
          let shift = 0;

          if (p < 0.28) {
            const k = easeOutCubic(p / 0.28);
            opacity = k;
            blur = (1 - k) * maxBlur;
            scale = minScale + k * (1 - minScale);
            shift = (1 - k) * maxShift;
          } else if (p > 0.72) {
            const k = easeOutCubic((p - 0.72) / 0.28);
            opacity = 1 - k;
            blur = k * maxBlur;
            scale = 1 + k * exitZoom;
            shift = -k * maxShift;
          } else {
            // Crisp plateau across the middle 44% of the portal
            const mid = (p - 0.5) / 0.22; // -1..1
            opacity = 1;
            blur = 0;
            scale = 1 + mid * 0.03;
            shift = -mid * (isMobile ? 6 : 12);
          }

          pin.style.setProperty('--p-opacity', opacity.toFixed(3));
          pin.style.setProperty('--p-blur', `${blur.toFixed(1)}px`);
          pin.style.setProperty('--p-scale', scale.toFixed(3));
          pin.style.setProperty('--p-shift', `${shift.toFixed(1)}px`);
          pin.style.setProperty('--p-ring-rot', `${(p * 36 - 18).toFixed(1)}deg`);
        });
      }

      // Sync active section in top nav & right side rail (01..06)
      let activeSec = sections[0];
      const probe = vh * 0.42;
      for (const sec of sections) {
        const r = sec.getBoundingClientRect();
        if (r.top <= probe) activeSec = sec;
      }
      if (activeSec) {
        const id = activeSec.id;
        const idx = activeSec.getAttribute('data-index') || '01';
        if (railNum && railNum.textContent !== idx) railNum.textContent = idx;
        navLinks.forEach(a => a.classList.toggle('is-active', a.dataset.section === id));
        railDots.forEach(d => d.classList.toggle('is-active', d.dataset.target === id));
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // ==================== INTERSECTION OBSERVER (REVEALS + SKILL BARS) ====================
  let revealObserver = null;
  function observeReveals() {
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.querySelectorAll('.skill-fill[data-pct]').forEach(bar => {
            bar.style.width = `${bar.getAttribute('data-pct')}%`;
          });
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal-item').forEach(el => revealObserver.observe(el));
    document.querySelectorAll('.skill-fill[data-pct]').forEach(bar => {
      const parentReveal = bar.closest('.reveal-item');
      if (parentReveal && parentReveal.classList.contains('is-visible')) {
        bar.style.width = `${bar.getAttribute('data-pct')}%`;
      }
    });
  }

  // ==================== HERO SUBTLE NEURAL PARTICLES CANVAS ====================
  function initHeroParticles() {
    const canvas = document.getElementById('heroParticles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    const nodes = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00028,
      r: 1 + Math.random() * 1.8
    }));

    function resize() {
      w = canvas.width = canvas.offsetWidth || window.innerWidth;
      h = canvas.height = canvas.offsetHeight || window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > 0.65) n.vx *= -1;
        if (n.y < 0 || n.y > 1) n.vy *= -1;
        const px = n.x * w;
        const py = n.y * h;
        ctx.fillStyle = 'rgba(56, 189, 248, 0.42)';
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = px - m.x * w;
          const dy = py - m.y * h;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(m.x * w, m.y * h);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  // ==================== PRIVATE ADMIN ACCESS & STUDIO ====================
  function getAdminPin() {
    return localStorage.getItem(ADMIN_PIN_KEY) || state.data.settings.adminPin || '1010';
  }

  function setAdminMode(enabled) {
    state.isAdmin = !!enabled;
    document.body.classList.toggle('is-admin', state.isAdmin);
    if (state.isAdmin) sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
    else sessionStorage.removeItem(ADMIN_SESSION_KEY);
  }

  function requestAdminAccess(tab = 'projects', projectId = null) {
    if (state.isAdmin) {
      openAdmin(tab, projectId);
      return;
    }
    state.pendingAdminOpen = { tab, projectId };
    const modal = document.getElementById('adminAuthModal');
    const input = document.getElementById('adminPinInput');
    const err = document.getElementById('adminAuthError');
    if (err) err.textContent = '';
    if (input) input.value = '';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    setTimeout(() => input && input.focus(), 80);
  }

  function closeAdminAuth() {
    const modal = document.getElementById('adminAuthModal');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function openAdmin(tab = 'projects', projectId = null) {
    if (!state.isAdmin) {
      requestAdminAccess(tab, projectId);
      return;
    }
    state.adminTab = tab;
    state.editingProjectId = projectId;
    document.getElementById('adminDrawer').classList.add('is-open');
    document.getElementById('adminScrim').classList.add('is-open');
    document.getElementById('adminDrawer').setAttribute('aria-hidden', 'false');
    document.querySelectorAll('.admin-tab').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.tab === tab);
    });
    renderAdminTab();
  }

  function closeAdmin() {
    document.getElementById('adminDrawer').classList.remove('is-open');
    document.getElementById('adminScrim').classList.remove('is-open');
    document.getElementById('adminDrawer').setAttribute('aria-hidden', 'true');
  }

  function renderAdminTab() {
    const body = document.getElementById('adminBody');
    const d = state.data;

    if (state.adminTab === 'projects') {
      body.innerHTML = `
        <button class="admin-add-btn" id="admAddProject" type="button">+ AFEGIR NOU PROJECTE / APP / IDEA</button>
        ${d.projects.map((p, idx) => `
          <div class="admin-card" data-pid="${escHtml(p.id)}">
            <div class="admin-card__head">
              <strong>${escHtml(p.code)} · ${escHtml(p.title)}</strong>
              <div class="admin-item-actions">
                <button class="btn-mini" data-act="up" data-idx="${idx}" type="button" title="Pujar">↑</button>
                <button class="btn-mini" data-act="down" data-idx="${idx}" type="button" title="Baixar">↓</button>
                <button class="btn-mini btn-mini--danger" data-act="del" data-idx="${idx}" type="button">✕</button>
              </div>
            </div>
            <div class="admin-row">
              <div class="admin-field">
                <label>Codi (ex. 01)</label>
                <input type="text" data-pfield="code" data-idx="${idx}" value="${escHtml(p.code)}" />
              </div>
              <div class="admin-field">
                <label>Títol</label>
                <input type="text" data-pfield="title" data-idx="${idx}" value="${escHtml(p.title)}" />
              </div>
            </div>
            <div class="admin-row">
              <div class="admin-field">
                <label>Categoria</label>
                <input type="text" data-pfield="category" data-idx="${idx}" value="${escHtml(p.category)}" />
              </div>
              <div class="admin-field">
                <label>Animació de la targeta</label>
                <select data-pfield="animation" data-idx="${idx}">
                  <option value="likeit-opening" ${p.animation === 'likeit-opening' ? 'selected' : ''}>LikeIt! Entrada Aurora + Vortex</option>
                  <option value="ai-core" ${p.animation === 'ai-core' ? 'selected' : ''}>Nucli IA / RAG Pulsant</option>
                  <option value="kpi-stream" ${p.animation === 'kpi-stream' ? 'selected' : ''}>Gràfics KPI en Temps Real</option>
                  <option value="browser-ext" ${p.animation === 'browser-ext' ? 'selected' : ''}>Extensió Navegador HUD</option>
                  <option value="code-matrix" ${p.animation === 'code-matrix' ? 'selected' : ''}>Flux de Codi / GitHub</option>
                  <option value="custom-image" ${p.animation === 'custom-image' ? 'selected' : ''}>Imatge pròpia (Ken Burns)</option>
                </select>
              </div>
            </div>
            <div class="admin-field">
              <label>URL del projecte</label>
              <input type="url" data-pfield="url" data-idx="${idx}" value="${escHtml(p.url)}" placeholder="https://..." />
            </div>
            <div class="admin-field">
              <label>Subtítol curt (${state.lang.toUpperCase()})</label>
              <input type="text" data-ploc="subtitle" data-idx="${idx}" value="${escHtml(loc(p.subtitle))}" />
            </div>
            <div class="admin-field">
              <label>Descripció completa (${state.lang.toUpperCase()})</label>
              <textarea data-ploc="description" data-idx="${idx}">${escHtml(loc(p.description))}</textarea>
            </div>
            <div class="admin-row">
              <div class="admin-field">
                <label>Etiquetes (separades per coma)</label>
                <input type="text" data-ptags="${idx}" value="${escHtml((p.tags || []).join(', '))}" />
              </div>
              <div class="admin-field">
                <label>Pujar imatge pròpia (opcional)</label>
                <input type="file" accept="image/*" data-pimg="${idx}" />
              </div>
            </div>
          </div>
        `).join('')}
      `;

      document.getElementById('admAddProject').onclick = () => {
        const nextNum = String(d.projects.length + 1).padStart(2, '0');
        d.projects.unshift({
          id: 'proj_' + Date.now(),
          code: nextNum,
          category: 'NEW APP · IDEA',
          title: 'Nou Projecte IA',
          subtitle: { [state.lang]: 'Descripció breu del teu nou projecte o aplicació.' },
          description: { [state.lang]: 'Explica aquí què fa aquest projecte, quin problema resol i quina tecnologia utilitza.' },
          url: 'https://',
          tags: ['AI', 'Web', 'Automation'],
          animation: 'ai-core',
          customImage: '',
          visible: true
        });
        renderProjectsMarquee();
        renderAdminTab();
        saveData(false);
      };

      body.querySelectorAll('[data-pfield]').forEach(el => {
        el.addEventListener('input', () => {
          const i = Number(el.dataset.idx);
          d.projects[i][el.dataset.pfield] = el.value;
          renderProjectsMarquee();
        });
      });

      body.querySelectorAll('[data-ploc]').forEach(el => {
        el.addEventListener('input', () => {
          const i = Number(el.dataset.idx);
          setLoc(d.projects[i], el.dataset.ploc, el.value);
          renderProjectsMarquee();
        });
      });

      body.querySelectorAll('[data-ptags]').forEach(el => {
        el.addEventListener('input', () => {
          const i = Number(el.dataset.ptags);
          d.projects[i].tags = el.value.split(',').map(x => x.trim()).filter(Boolean);
          renderProjectsMarquee();
        });
      });

      body.querySelectorAll('[data-pimg]').forEach(el => {
        el.addEventListener('change', () => {
          const file = el.files && el.files[0];
          if (!file) return;
          const i = Number(el.dataset.pimg);
          const reader = new FileReader();
          reader.onload = () => {
            d.projects[i].customImage = reader.result;
            d.projects[i].animation = 'custom-image';
            renderProjectsMarquee();
            renderAdminTab();
            saveData(false);
          };
          reader.readAsDataURL(file);
        });
      });

      body.querySelectorAll('[data-act]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.idx);
          const act = btn.dataset.act;
          if (act === 'up' && i > 0) {
            [d.projects[i - 1], d.projects[i]] = [d.projects[i], d.projects[i - 1]];
          } else if (act === 'down' && i < d.projects.length - 1) {
            [d.projects[i + 1], d.projects[i]] = [d.projects[i], d.projects[i + 1]];
          } else if (act === 'del') {
            d.projects.splice(i, 1);
          }
          renderProjectsMarquee();
          renderAdminTab();
          saveData(false);
        });
      });

      if (state.editingProjectId) {
        const targetCard = body.querySelector(`[data-pid="${state.editingProjectId}"]`);
        if (targetCard) targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        state.editingProjectId = null;
      }
      return;
    }

    if (state.adminTab === 'hero') {
      body.innerHTML = `
        <div class="admin-card">
          <div class="admin-card__head"><strong>Capçalera Hero (Estil Dr. House)</strong></div>
          <div class="admin-row">
            <div class="admin-field">
              <label>Avantítol (blanc)</label>
              <input type="text" id="admEyebrowL" value="${escHtml(d.hero.eyebrowLight)}" />
            </div>
            <div class="admin-field">
              <label>Avantítol (cian)</label>
              <input type="text" id="admEyebrowA" value="${escHtml(d.hero.eyebrowAccent)}" />
            </div>
          </div>
          <div class="admin-row">
            <div class="admin-field">
              <label>Inicial dins requadre</label>
              <input type="text" id="admInitial" maxlength="2" value="${escHtml(d.hero.initial)}" />
            </div>
            <div class="admin-field">
              <label>Resta del nom</label>
              <input type="text" id="admMainName" value="${escHtml(d.hero.mainName)}" />
            </div>
          </div>
          <div class="admin-row">
            <div class="admin-field">
              <label>Sufix (ex. AI / DEV)</label>
              <input type="text" id="admSuffix" value="${escHtml(d.hero.suffix)}" />
            </div>
            <div class="admin-field">
              <label>Substituir foto Hero</label>
              <input type="file" id="admPortraitFile" accept="image/*" />
            </div>
          </div>
          <div class="admin-field">
            <label>Titular professional (${state.lang.toUpperCase()})</label>
            <input type="text" id="admHeroRole" value="${escHtml(loc(d.hero.role))}" />
          </div>
          <div class="admin-field">
            <label>Descripció Hero (${state.lang.toUpperCase()})</label>
            <textarea id="admHeroDesc">${escHtml(loc(d.hero.desc))}</textarea>
          </div>
        </div>

        <div class="admin-card">
          <div class="admin-card__head"><strong>Secció Qui Sóc & Frase Destacada</strong></div>
          <div class="admin-field">
            <label>Frase destacada inicial (${state.lang.toUpperCase()})</label>
            <textarea id="admAboutLead">${escHtml(loc(d.about.lead))}</textarea>
          </div>
          <div class="admin-field">
            <label>Text biogràfic (${state.lang.toUpperCase()})</label>
            <textarea id="admAboutText">${escHtml(loc(d.about.text))}</textarea>
          </div>
          <div class="admin-field">
            <label>Cita inferior (${state.lang.toUpperCase()})</label>
            <textarea id="admQuoteText">${escHtml(loc(d.quote.text))}</textarea>
          </div>
        </div>
      `;

      const bind = (id, fn) => document.getElementById(id).addEventListener('input', e => { fn(e.target.value); renderHero(); renderAbout(); });
      bind('admEyebrowL', v => d.hero.eyebrowLight = v);
      bind('admEyebrowA', v => d.hero.eyebrowAccent = v);
      bind('admInitial', v => d.hero.initial = v);
      bind('admMainName', v => d.hero.mainName = v);
      bind('admSuffix', v => d.hero.suffix = v);
      bind('admHeroRole', v => setLoc(d.hero, 'role', v));
      bind('admHeroDesc', v => setLoc(d.hero, 'desc', v));
      bind('admAboutLead', v => setLoc(d.about, 'lead', v));
      bind('admAboutText', v => setLoc(d.about, 'text', v));
      bind('admQuoteText', v => setLoc(d.quote, 'text', v));

      document.getElementById('admPortraitFile').addEventListener('change', e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const r = new FileReader();
        r.onload = () => { d.settings.portraitSrc = r.result; renderHero(); saveData(false); };
        r.readAsDataURL(file);
      });
      return;
    }

    if (state.adminTab === 'skills') {
      body.innerHTML = `
        <div class="admin-card">
          <div class="admin-card__head">
            <strong>Barres d'Aptituds (My Skills)</strong>
            <button class="btn-mini" id="admAddSkill" type="button">+ Afegir</button>
          </div>
          ${d.skills.map((sk, idx) => `
            <div class="admin-row" style="align-items:center">
              <div class="admin-field">
                <input type="text" data-skname="${idx}" value="${escHtml(sk.name)}" />
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                <input type="range" min="10" max="100" value="${Number(sk.percent)}" data-skpct="${idx}" style="flex:1" />
                <span style="font-family:var(--font-mono);font-size:.78rem;width:38px" id="skVal${idx}">${Number(sk.percent)}%</span>
                <button class="btn-mini btn-mini--danger" data-skdel="${idx}" type="button">✕</button>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="admin-card">
          <div class="admin-card__head">
            <strong>Dades Clau (Some Facts About Me)</strong>
          </div>
          ${d.facts.map((f, idx) => `
            <div class="admin-row">
              <div class="admin-field">
                <label>Valor</label>
                <input type="text" data-fval="${idx}" value="${escHtml(f.value)}" />
              </div>
              <div class="admin-field">
                <label>Etiqueta (${state.lang.toUpperCase()})</label>
                <input type="text" data-flab="${idx}" value="${escHtml(loc(f.label))}" />
              </div>
            </div>
          `).join('')}
        </div>
      `;

      document.getElementById('admAddSkill').onclick = () => {
        d.skills.push({ name: 'Nova Aptitud', percent: 88 });
        renderCapabilities();
        observeReveals();
        renderAdminTab();
      };

      body.querySelectorAll('[data-skname]').forEach(el => {
        el.addEventListener('input', () => {
          d.skills[Number(el.dataset.skname)].name = el.value;
          renderCapabilities();
          observeReveals();
        });
      });

      body.querySelectorAll('[data-skpct]').forEach(el => {
        el.addEventListener('input', () => {
          const i = Number(el.dataset.skpct);
          d.skills[i].percent = Number(el.value);
          const lbl = document.getElementById(`skVal${i}`);
          if (lbl) lbl.textContent = `${el.value}%`;
          renderCapabilities();
          document.querySelectorAll('#capabilities .skill-fill[data-pct]').forEach(b => {
            b.style.width = `${b.getAttribute('data-pct')}%`;
          });
        });
      });

      body.querySelectorAll('[data-skdel]').forEach(el => {
        el.addEventListener('click', () => {
          d.skills.splice(Number(el.dataset.skdel), 1);
          renderCapabilities();
          observeReveals();
          renderAdminTab();
        });
      });

      body.querySelectorAll('[data-fval]').forEach(el => {
        el.addEventListener('input', () => {
          d.facts[Number(el.dataset.fval)].value = el.value;
          renderCapabilities();
        });
      });

      body.querySelectorAll('[data-flab]').forEach(el => {
        el.addEventListener('input', () => {
          setLoc(d.facts[Number(el.dataset.flab)], 'label', el.value);
          renderCapabilities();
        });
      });
      return;
    }

    if (state.adminTab === 'experience') {
      body.innerHTML = `
        <button class="admin-add-btn" id="admAddExp" type="button">+ AFEGIR NOVA EXPERIÈNCIA</button>
        ${d.experience.map((ex, idx) => `
          <div class="admin-card">
            <div class="admin-card__head">
              <strong>${escHtml(ex.company)}</strong>
              <button class="btn-mini btn-mini--danger" data-exdel="${idx}" type="button">✕</button>
            </div>
            <div class="admin-row">
              <div class="admin-field">
                <label>Càrrec</label>
                <input type="text" data-exf="role" data-idx="${idx}" value="${escHtml(ex.role)}" />
              </div>
              <div class="admin-field">
                <label>Empresa</label>
                <input type="text" data-exf="company" data-idx="${idx}" value="${escHtml(ex.company)}" />
              </div>
            </div>
            <div class="admin-row">
              <div class="admin-field">
                <label>Període</label>
                <input type="text" data-exf="period" data-idx="${idx}" value="${escHtml(ex.period)}" />
              </div>
              <div class="admin-field">
                <label>Ubicació</label>
                <input type="text" data-exf="location" data-idx="${idx}" value="${escHtml(ex.location || '')}" />
              </div>
            </div>
            <div class="admin-field">
              <label>Descripció (${state.lang.toUpperCase()})</label>
              <textarea data-exdesc="${idx}">${escHtml(loc(ex.desc))}</textarea>
            </div>
          </div>
        `).join('')}
      `;

      document.getElementById('admAddExp').onclick = () => {
        d.experience.unshift({
          role: 'Nou Rol / Projecte',
          company: 'Empresa',
          period: '2026 – Actualitat',
          location: 'Barcelona',
          current: true,
          desc: { [state.lang]: 'Descripció de responsabilitats i fites.' }
        });
        renderExperience();
        renderAdminTab();
      };

      body.querySelectorAll('[data-exf]').forEach(el => {
        el.addEventListener('input', () => {
          d.experience[Number(el.dataset.idx)][el.dataset.exf] = el.value;
          renderExperience();
        });
      });

      body.querySelectorAll('[data-exdesc]').forEach(el => {
        el.addEventListener('input', () => {
          setLoc(d.experience[Number(el.dataset.exdesc)], 'desc', el.value);
          renderExperience();
        });
      });

      body.querySelectorAll('[data-exdel]').forEach(el => {
        el.addEventListener('click', () => {
          d.experience.splice(Number(el.dataset.exdel), 1);
          renderExperience();
          renderAdminTab();
        });
      });
      return;
    }

    if (state.adminTab === 'design') {
      const s = d.settings;
      body.innerHTML = `
        <div class="admin-card">
          <div class="admin-card__head"><strong>Animacions & Estètica Vanguardista</strong></div>
          <div class="admin-row">
            <div class="admin-field">
              <label>Color d'accent principal</label>
              <input type="color" id="admAccent" value="${escHtml(s.accentHex || '#38bdf8')}" style="height:40px;width:100%;background:none;border:none" />
            </div>
            <div class="admin-field">
              <label>Velocitat fila projectes (<span id="admSpeedVal">${s.marqueeSpeed}s</span>)</label>
              <input type="range" id="admSpeed" min="14" max="75" value="${Number(s.marqueeSpeed || 38)}" />
            </div>
          </div>
          <div class="admin-row">
            <label style="display:flex;align-items:center;gap:8px;font-size:.84rem;cursor:pointer">
              <input type="checkbox" id="admMarqueeOn" ${s.marqueeEnabled ? 'checked' : ''} />
              Moviment continu de projectes
            </label>
            <label style="display:flex;align-items:center;gap:8px;font-size:.84rem;cursor:pointer">
              <input type="checkbox" id="admPortalsOn" ${s.scrollPortalsEnabled ? 'checked' : ''} />
              Portals de transició estil LikeIt!
            </label>
          </div>
          <div class="admin-field">
            <label>PIN d'accés Administrador (privat)</label>
            <input type="password" id="admPin" value="${escHtml(getAdminPin())}" placeholder="••••" />
          </div>
        </div>

        <div class="admin-card">
          <div class="admin-card__head"><strong>Xarxes Socials & Contacte</strong></div>
          <div class="admin-row">
            <div class="admin-field">
              <label>Correu de contacte</label>
              <input type="text" id="admEmail" value="${escHtml(s.email)}" />
            </div>
            <div class="admin-field">
              <label>LinkedIn Personal</label>
              <input type="url" id="admPersonalLn" value="${escHtml(s.personalLinkedin)}" />
            </div>
          </div>
          ${d.socials.map((soc, idx) => `
            <div class="admin-field">
              <label>${escHtml(soc.label)}</label>
              <input type="url" data-socurl="${idx}" value="${escHtml(soc.url)}" />
            </div>
          `).join('')}
        </div>
      `;

      document.getElementById('admAccent').addEventListener('input', e => {
        s.accentHex = e.target.value;
        applyVisualSettings();
      });
      document.getElementById('admSpeed').addEventListener('input', e => {
        s.marqueeSpeed = Number(e.target.value);
        document.getElementById('admSpeedVal').textContent = `${s.marqueeSpeed}s`;
        applyVisualSettings();
      });
      document.getElementById('admMarqueeOn').addEventListener('change', e => {
        s.marqueeEnabled = e.target.checked;
        applyVisualSettings();
      });
      document.getElementById('admPortalsOn').addEventListener('change', e => {
        s.scrollPortalsEnabled = e.target.checked;
        applyVisualSettings();
      });
      document.getElementById('admPin').addEventListener('input', e => {
        const pin = e.target.value.trim();
        if (pin) {
          s.adminPin = pin;
          localStorage.setItem(ADMIN_PIN_KEY, pin);
        }
      });
      document.getElementById('admEmail').addEventListener('input', e => {
        s.email = e.target.value;
        renderContact();
      });
      document.getElementById('admPersonalLn').addEventListener('input', e => {
        s.personalLinkedin = e.target.value;
        renderHero();
      });
      body.querySelectorAll('[data-socurl]').forEach(el => {
        el.addEventListener('input', () => {
          d.socials[Number(el.dataset.socurl)].url = el.value;
          renderSocials();
        });
      });
    }
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    // Language dropdown
    const langSwitcher = document.getElementById('langSwitcher');
    const langBtn = document.getElementById('langBtn');
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = langSwitcher.classList.toggle('is-open');
      langBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', () => {
      langSwitcher.classList.remove('is-open');
      langBtn.setAttribute('aria-expanded', 'false');
    });

    // Stealth mobile/desktop Admin unlock: 5 quick taps on the [J] COLOMER brand logo
    let brandTaps = 0;
    let brandTapTimer = null;
    document.querySelector('.nav-brand').addEventListener('click', (e) => {
      brandTaps += 1;
      clearTimeout(brandTapTimer);
      brandTapTimer = setTimeout(() => { brandTaps = 0; }, 2200);
      if (brandTaps >= 5) {
        e.preventDefault();
        brandTaps = 0;
        requestAdminAccess('projects');
      }
    });

    // Admin PIN Auth Modal bindings
    document.getElementById('adminAuthClose').addEventListener('click', closeAdminAuth);
    document.getElementById('adminAuthModal').addEventListener('click', (e) => {
      if (e.target.id === 'adminAuthModal') closeAdminAuth();
    });
    document.getElementById('adminAuthForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = (document.getElementById('adminPinInput').value || '').trim();
      if (entered === getAdminPin()) {
        setAdminMode(true);
        closeAdminAuth();
        const pending = state.pendingAdminOpen || { tab: 'projects', projectId: null };
        state.pendingAdminOpen = null;
        openAdmin(pending.tab, pending.projectId);
        showToast('Mode Administrador activat');
      } else {
        document.getElementById('adminAuthError').textContent = 'PIN incorrecte';
      }
    });
    document.getElementById('adminLockBtn').addEventListener('click', () => {
      closeAdmin();
      setAdminMode(false);
      showToast('Mode Administrador ocultat');
    });

    // Mobile nav toggle
    const navLinks = document.getElementById('navLinks');
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      navLinks.classList.toggle('is-open');
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('is-open')));

    // Right side rail smooth scroll
    document.querySelectorAll('.side-rail__dot').forEach(dot => {
      dot.addEventListener('click', () => {
        const target = document.getElementById(dot.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Projects Marquee controls
    document.getElementById('marqueeToggle').addEventListener('click', () => {
      state.marqueePaused = !state.marqueePaused;
      applyVisualSettings();
    });

    const nudgeMarquee = (dir) => {
      const shell = document.getElementById('marqueeShell');
      state.marqueePaused = true;
      applyVisualSettings();
      const track = document.getElementById('marqueeTrack');
      state.marqueeOffset = (state.marqueeOffset + dir * 414);
      if (state.marqueeOffset > 0) state.marqueeOffset = -((track.scrollWidth / 2) - 414);
      if (Math.abs(state.marqueeOffset) > track.scrollWidth / 2) state.marqueeOffset = 0;
      track.style.animation = 'none';
      track.style.transition = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
      track.style.transform = `translate3d(${state.marqueeOffset}px, 0, 0)`;
      shell.classList.add('is-paused');
    };
    document.getElementById('projPrev').addEventListener('click', () => nudgeMarquee(1));
    document.getElementById('projNext').addEventListener('click', () => nudgeMarquee(-1));

    // Resume animation cleanly when unpausing after manual arrows
    document.getElementById('marqueeToggle').addEventListener('click', () => {
      if (!state.marqueePaused) {
        const track = document.getElementById('marqueeTrack');
        track.style.transition = '';
        track.style.transform = '';
        track.style.animation = '';
      }
    });

    // Project modal close
    document.getElementById('projectModalClose').addEventListener('click', closeProjectModal);
    document.getElementById('projectModal').addEventListener('click', (e) => {
      if (e.target.id === 'projectModal') closeProjectModal();
    });

    // Admin Studio triggers
    document.getElementById('adminTrigger').addEventListener('click', () => openAdmin('projects'));
    document.getElementById('openAdminProjects').addEventListener('click', () => openAdmin('projects'));
    document.getElementById('footerAdminBtn').addEventListener('click', () => openAdmin('projects'));
    document.getElementById('adminClose').addEventListener('click', closeAdmin);
    document.getElementById('adminScrim').addEventListener('click', closeAdmin);
    document.getElementById('adminSaveDisk').addEventListener('click', () => saveData(true));

    document.querySelectorAll('.admin-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        state.adminTab = btn.dataset.tab;
        document.querySelectorAll('.admin-tab').forEach(b => b.classList.toggle('is-active', b === btn));
        renderAdminTab();
      });
    });

    // Export JSON
    document.getElementById('adminExportJson').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'jordi-colomer-portfolio.json';
      a.click();
      URL.revokeObjectURL(a.href);
    });

    // Import JSON
    document.getElementById('adminImportInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state.data = mergeDefaults(parsed.data || parsed);
          renderAll();
          renderAdminTab();
          saveData(true);
        } catch (_) {
          showToast('JSON invàlid');
        }
      };
      reader.readAsText(file);
    });

    // Reset defaults
    document.getElementById('adminResetAll').addEventListener('click', async () => {
      if (!confirm('Segur que vols restaurar tots els continguts originals?')) return;
      state.data = deepClone(window.DEFAULT_PORTFOLIO_DATA);
      localStorage.removeItem(STORAGE_KEY);
      try { await fetch('/api/portfolio', { method: 'DELETE' }); } catch (_) {}
      renderAll();
      renderAdminTab();
      showToast(t('admin.resetToast'));
    });

    // Keyboard shortcuts (Ctrl+Shift+E opens Admin Studio; Esc closes modals)
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        if (document.getElementById('adminDrawer').classList.contains('is-open')) closeAdmin();
        else requestAdminAccess('projects');
      } else if (e.key === 'Escape') {
        closeProjectModal();
        closeAdminAuth();
        closeAdmin();
      }
    });
  }

  // ==================== BOOTSTRAP ====================
  async function boot() {
    await loadInitialData();
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) === '1') {
      setAdminMode(true);
    }
    renderAll();
    bindEvents();
    initHeroParticles();
    initScrollEngine();

    // Support private URL trigger: ?admin=1 (cleans URL bar immediately)
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === '1') {
      params.delete('admin');
      const clean = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
      window.history.replaceState({}, '', clean);
      requestAdminAccess('projects');
    }
  }

  boot();
})();
