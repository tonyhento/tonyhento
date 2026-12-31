(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)');

  var ano = $('#year');
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- menu no celular ---------- */
  var burger = $('#burger'), nav = $('#menu');
  function menu(aberto) {
    burger.setAttribute('aria-expanded', aberto);
    nav.classList.toggle('is-open', aberto);
  }
  burger.addEventListener('click', function () { menu(burger.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.topbar')) menu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { menu(false); burger.focus(); }
  });

  /* ---------- competências: mostra onde cada tecnologia foi usada ---------- */
  var techs = $$('.tech'), tiles = $$('.tile'), nome = $('#usoNome'), nota = $('#usoNota');
  function escolher(b) {
    var usados = (b.dataset.projetos || '').split(' ');
    techs.forEach(function (t) { t.setAttribute('aria-pressed', t === b); });
    tiles.forEach(function (t) { t.classList.toggle('is-on', usados.indexOf(t.dataset.projeto) > -1); });
    nome.textContent = b.textContent;
    nota.textContent = b.dataset.nota;
  }
  techs.forEach(function (b) { b.addEventListener('click', function () { escolher(b); }); });
  function atual() { return $('.tech[aria-pressed=true]') || techs[0]; }
  if (window.I18N) document.addEventListener(window.I18N.CHANGE_EVENT, function () { escolher(atual()); });
  // o i18n traduz a página no DOMContentLoaded; espera isso para ler o texto no idioma certo
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { escolher(atual()); });
  else escolher(atual());

  if ('IntersectionObserver' in window) {
    /* ---------- item ativo do menu ---------- */
    var links = {};
    $$('#menu a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var secoes = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var a = links[e.target.id];
        if (!a) return;
        a.classList.toggle('is-active', e.isIntersecting);
        if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -54% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) secoes.observe(s); });

    /* ---------- entrada ao rolar ---------- */
    // nada começa escondido no CSS: se o script falhar, o conteúdo continua visível
    var entrada = new IntersectionObserver(function (es) {
      var linha = 0;
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        entrada.unobserve(e.target);
        if (calmo.matches || !e.target.animate) return;
        if (e.target.classList.contains('ano__l')) {
          e.target.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
            { duration: 500, delay: 450 * linha++, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' });
        } else {
          e.target.animate([{ opacity: 0, transform: 'translateY(36px)' }, { opacity: 1, transform: 'none' }],
            { duration: 700, easing: 'cubic-bezier(.2,.9,.25,1)' });
        }
      });
    });
    $$('.h2, .sobre > *, .ano__l, .comp__top p, .certs li, .contato__in > p').forEach(function (n) { entrada.observe(n); });
  }

  /* ---------- retrato em pixels ----------
     A foto (832 x 1024) é cortada em blocos de 16 px. Cada bloco tem uma mola que o puxa
     para o lugar; o mouse ou o dedo empurra os que estão perto. Parado, volta a ser a imagem. */
  var hero = $('#home'), img = $('#retrato'), tela = $('#pixels'), titulo = $('.hero__name');
  function pixels() {
    if (calmo.matches) return;
    var g = tela.getContext('2d'), L = 16, FOLGA = 160, RAIO = 120, blocos = [], rodando = false, m = null;
    if (!g) return;
    g.imageSmoothingEnabled = false;
    for (var y = 0; y < 64; y++) for (var x = 0; x < 52; x++) {
      var a = Math.random() * 6.28, r = 60 + Math.random() * 190;
      blocos.push({ x: x * L, y: y * L, dx: Math.cos(a) * r, dy: Math.sin(a) * r + 90, vx: 0, vy: 0, espera: (64 - y) * 0.55 + Math.random() * 14 });
    }
    function mostrar(canvas) {
      tela.style.visibility = canvas ? 'visible' : 'hidden';
      img.style.visibility = canvas ? 'hidden' : 'visible';
    }
    function quadro() {
      var vivo = false;
      if (calmo.matches) {
        blocos.forEach(function (b) { b.dx = b.dy = b.vx = b.vy = b.espera = 0; });
        mostrar(false); rodando = false; return;
      }
      g.clearRect(0, 0, tela.width, tela.height);
      for (var i = 0; i < blocos.length; i++) {
        var b = blocos[i];
        if (b.espera > 0) { b.espera--; vivo = true; continue; }
        if (m) {
          var ax = b.x + b.dx + 8 - m.x, ay = b.y + b.dy + 8 - m.y, d = Math.hypot(ax, ay) || 1;
          if (d < RAIO) { var f = (1 - d / RAIO) * 5; b.vx += ax / d * f; b.vy += ay / d * f; }
        }
        b.vx = (b.vx - b.dx * 0.07) * 0.76; b.vy = (b.vy - b.dy * 0.07) * 0.76;
        b.dx += b.vx; b.dy += b.vy;
        if (Math.abs(b.dx) + Math.abs(b.dy) + Math.abs(b.vx) + Math.abs(b.vy) < 0.4) b.dx = b.dy = b.vx = b.vy = 0;
        else vivo = true;
        g.drawImage(img, b.x, b.y, L, L, Math.round(FOLGA + b.x + b.dx), Math.round(FOLGA + b.y + b.dy), L, L);
      }
      if (vivo) requestAnimationFrame(quadro);
      else { rodando = false; mostrar(false); }
    }
    function ligar() { if (!rodando) { rodando = true; mostrar(true); quadro(); } }
    function mover(e) {
      if (calmo.matches) return;
      var c = img.getBoundingClientRect(), k = 832 / c.width, h = hero.getBoundingClientRect();
      m = { x: (e.clientX - c.left) * k, y: (e.clientY - c.top) * k };
      titulo.style.transform = 'translateX(' + ((0.5 - (e.clientX - h.left) / h.width) * 22).toFixed(1) + 'px)';
      if (m.x > -60 && m.x < 892 && m.y > -60 && m.y < 1084) ligar();
    }
    function sair() { m = null; titulo.style.transform = ''; }
    hero.addEventListener('pointermove', mover);
    hero.addEventListener('pointerdown', mover);
    hero.addEventListener('pointerleave', sair);
    hero.addEventListener('pointercancel', sair);
    hero.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') sair(); });
    ligar();
  }
  if (img.complete && img.naturalWidth) pixels(); else img.addEventListener('load', pixels, { once: true });
})();
