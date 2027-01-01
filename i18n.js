/* i18n do portfólio — mesmo mecanismo do SONORA.
   PT-BR é o padrão (texto já está no HTML e é capturado como dicionário "pt").
   EN fica neste arquivo. Botão: [data-lang-switch] com <span data-lang="pt|en">. */
(function () {
  'use strict';
  var KEY = 'portfolio.lang';
  var CHANGE_EVENT = 'portfolio:langchange';
  var LANGS = ['pt', 'en'];
  var HTML_LANG = { pt: 'pt-BR', en: 'en' };

  var dict = { pt: {}, en: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.certs": "Certifications",
    "nav.contact": "Contact",
    "ano1.t": "Systems Development",
    "ano1.o": "Senac Hub Academy",
    "ano1.d": "First contact with programming, in Campo Grande (MS). That same year, Cisco Python Essentials 1 and Cybersecurity Essentials.",
    "ano2.t": "Hub Fábricas project",
    "ano2.o": "Senac Hub Academy",
    "ano2.d": "Finished the course by delivering Hub Fábricas, a web system in PHP and MySQL.",
    "ano3.t": "Computer Networks",
    "ano3.o": "Estácio, 2023 to 2025",
    "ano3.d": "Technology degree completed on July 3, 2025, with an intermediate certification in Network Administration.",
    "ano4.t": "Back, fully focused",
    "ano4.o": "Own projects",
    "ano4.d": "SONORA, ASTER, LIFE, VERBUM and AFTERCODE online, and the postgraduate degree in Software Engineering completed.",
    "ano5.t": "Going deeper",
    "ano5.o": "Unopar and own projects",
    "ano5.d": "Finishing the postgraduate degree in Back-end with AI and starting the next one, studying English and cybersecurity, and putting new projects online.",
    "nota.htmlecss": "Used in projects.",
    "tech.htmlecss": "HTML and CSS",
    "nota.javascript": "Used in projects.",
    "nota.typescript": "Used in projects.",
    "nota.react": "Still learning, already used in ASTER and LIFE.",
    "nota.reactnative": "VERBUM app, built with Expo, for web and mobile.",
    "nota.nodejs": "Used in projects.",
    "nota.express": "Store API.",
    "nota.php": "Used in projects.",
    "nota.python": "Still learning. Cisco Python Essentials 1 certificate.",
    "nota.postgresql": "Database.",
    "nota.mysql": "Database.",
    "nota.sqlite": "On-device database.",
    "nota.supabase": "Sign-in and sync.",
    "nota.threejs": "3D ring that reacts to scrolling.",
    "nota.gsap": "Animation.",
    "nota.vite": "Build tool.",
    "nota.bootstrap": "Interface.",
    "nota.chartjs": "Charts.",
    "nota.stripe": "Payments in test mode.",
    "nota.gitegithub": "Code open to browse.",
    "tech.gitegithub": "Git and GitHub",
    "tile.sonora": "Online store",
    "tile.aster": "Social network",
    "tile.life": "Personal organization",
    "tile.verbum": "Bible reading",
    "tile.aftercode": "Digital experience",
    "tile.hub": "Final course project",
    "sonora.alt": "SONORA home page",
    "sonora.t": "Node.js, Express, PostgreSQL, WebGL, Stripe (test)",
    "sonora.k": "Featured project, 2026",
    "sonora.d": "Full stack concept eyewear store with catalog, cart, checkout and admin panel, in Portuguese and English. Stripe payments in test mode.",
    "btn.open": "Open project",
    "btn.code": "View code",
    "aster.alt": "ASTER home page",
    "aster.k": "Social network, study",
    "aster.d": "Social network with feed, posts, profiles and avatar upload. It is a learning project.",
    "life.alt": "LIFE home page",
    "life.k": "Personal organization, 2026",
    "life.d": "Tasks, habits, goals, finances and health in one place. Installs on your phone as an app and works offline, with sync. Try the demo with made-up data, no account needed.",
    "verbum.alt": "VERBUM home page",
    "verbum.k": "Bible reading app, 2026",
    "verbum.d": "Bible reading, daily devotional and spiritual journal, with search and full use without an account. Runs in the browser and can be installed on Android and iPhone.",
    "aftercode.alt": "AFTERCODE home page",
    "aftercode.k": "Digital experience, 2026",
    "aftercode.d": "Experimental digital publication about code as a creative material, with a 3D ring that changes shape as you scroll.",
    "form1.t": "Postgraduate degree in Back-end Development with AI",
    "form1.d": "Unopar, in progress, August 12, 2026 to June 8, 2027 (expected)",
    "form2.t": "Postgraduate degree in Software Engineering",
    "form2.d": "Unopar, completed August 16, 2026",
    "form3.t": "Technology degree in Computer Networks",
    "form3.d": "Estácio, completed July 3, 2025",
    "cert1.d": "Cisco Networking Academy, April 26, 2026",
    "cert2.d": "Cisco Networking Academy, April 26, 2026",
    "cert3.t": "Intermediate certification in Network Administration",
    "cert3.d": "Estácio, 320 h, July 4, 2025",
    "cert4.d": "Cisco Networking Academy, October 2, 2023",
    "cert5.d": "Cisco Networking Academy, via Senac MS, May 17, 2023",
    "hero.alt": "Pixel art portrait of Hentony Almeida, wearing glasses and a black jacket",
    "skip": "Skip to content",
    "hero.tagline": "Building<br>Modern Digital<br>Experiences.",
    "hero.sub": "Full Stack developer in training, from Campo Grande (MS), Brazil. I build complete projects, from the first screen to the server.",
    "hero.btn": "View projects",
    "btn.cv": "Résumé (PT)",
    "about.h": "About me and my journey",
    "about.p1": "I'm Hentony Almeida, a Full Stack developer in training, focused on web applications that combine functionality, design and user experience.",
    "about.p2": "After a period spent exploring other areas and deepening my interest in design, I resumed my studies in 2026, focused on my own projects. Five of them are online today, built from scratch.",
    "about.p3": "I also have an infrastructure background, with a degree in Computer Networks, to understand how applications work behind the screen.",
    "skills.h": "Skills",
    "skills.p": "Pick a technology to see which projects use it.",
    "projects.h": "Projects",
    "certs.h": "Certifications and education",
    "certs.h1": "Education",
    "certs.h2": "Certifications",
    "contact.h": "Let's<br>talk.",
    "contact.p": "Open to opportunities and to good conversations about projects. The best way to reach me is through LinkedIn or GitHub.",
    "footer.rights": "All rights reserved."
  }};

  function get() {
    try { var v = localStorage.getItem(KEY); if (LANGS.indexOf(v) > -1) return v; } catch (e) {}
    return 'pt';
  }
  var current = get();

  function capturePT() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) { dict.pt[el.getAttribute('data-i18n')] = el.textContent; });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { dict.pt[el.getAttribute('data-i18n-html')] = el.innerHTML; });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':'); if (p.length < 2) return;
        dict.pt[p[1].trim()] = el.getAttribute(p[0].trim()) || '';
      });
    });
  }

  function t(key, vars) {
    var s = (dict[current] && dict[current][key]);
    if (s == null) s = dict.pt[key];
    if (s == null) return key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]); });
    return s;
  }

  function translateDom() {
    document.documentElement.lang = HTML_LANG[current];
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':'); if (p.length < 2) return;
        el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    document.querySelectorAll('[data-lang-switch]').forEach(function (b) {
      b.querySelectorAll('[data-lang]').forEach(function (s) { s.classList.toggle('is-active', s.getAttribute('data-lang') === current); });
    });
    var m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute('content', current === 'en'
      ? 'Portfolio of Hentony Almeida, Full Stack developer in training: SONORA, ASTER, LIFE, VERBUM and AFTERCODE projects, education and certifications.'
      : 'Portfólio de Hentony Almeida, desenvolvedor Full Stack em formação: projetos SONORA, ASTER, LIFE, VERBUM e AFTERCODE, formação e certificações.');
    document.title = current === 'en'
      ? 'Hentony Almeida — Full Stack developer in training'
      : 'Hentony Almeida — Desenvolvedor Full Stack em formação';
  }

  function setLang(l, silent) {
    if (LANGS.indexOf(l) < 0) return;
    current = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    translateDom();
    if (!silent) document.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { lang: l } }));
  }
  function toggle() { setLang(current === 'pt' ? 'en' : 'pt'); }

  function init() {
    capturePT();
    translateDom();
    document.querySelectorAll('[data-lang-switch]').forEach(function (b) { b.addEventListener('click', toggle); });
  }
  window.addEventListener('storage', function (e) { if (e.key === KEY && LANGS.indexOf(e.newValue) > -1) { current = e.newValue; translateDom(); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.I18N = { t: t, setLang: setLang, toggle: toggle, get: function () { return current; }, CHANGE_EVENT: CHANGE_EVENT };
})();
