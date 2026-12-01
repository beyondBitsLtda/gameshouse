/* Game House BH — home */
(function () {
  'use strict';
  var GH = window.GH, U = window.GHU;
  if (!GH || !U) return;
  var doc = document;
  var sec = GH.sections;

  function game(p) {
    var art = p.id === 're9' ? p.art : null; // lançamento usa a arte oficial; seminovo usa a foto da loja
    var img = art
      ? '<img src="' + U.steam(art.steam, art.file) + '" alt="' + U.esc(p.t) + '" loading="lazy" decoding="async" style="object-position:' + art.pos + '">'
      : U.productImg(p, [300, 450, 600], '(max-width: 480px) 58vw, (max-width: 760px) 46vw, 212px');
    var flag = art ? '<span class="flag flag-amber">Lançamento</span>' : U.photoFlag(p);
    var sub = (p.cond ? p.cond + ' · ' : '') + (p.soldout ? 'sem estoque no momento' : U.money(p.price) + ' em 12x');
    return '<article class="game' + (p.soldout ? ' is-soldout' : '') + '">' + img +
      '<div class="game-top">' + U.ptag(p.ptag) + (p.plat && p.ptag ? '<span class="flag">' + U.esc(p.plat) + '</span>' : '') + flag + '</div>' +
      '<div class="game-info">' +
        '<h3><a class="stretched" href="' + U.productUrl(p) + '">' + U.esc(p.t) + '</a></h3>' +
        (p.soldout
          ? '<p class="game-price is-out">Esgotado</p>'
          : '<p class="game-price"><strong>' + U.money(U.pix(p)) + '</strong><span>no PIX</span></p>') +
        '<p class="game-sub">' + U.esc(sub) + '</p>' +
      '</div>' +
      (p.soldout ? '<span class="stamp" aria-hidden="true">Esgotado</span>' : '') +
    '</article>';
  }

  function tile(p, i) {
    var d = U.off(p);
    var xl = i === 0;
    return '<article class="tile' + (xl ? ' tile-xl' : '') + '">' +
      U.productImg(p, xl ? [600, 900, 1200] : [400, 600, 800], xl ? '(max-width: 760px) 100vw, 50vw' : '(max-width: 760px) 50vw, 25vw') +
      '<div class="tile-top">' + (p.cond ? '<span class="flag">' + U.esc(p.cond) + '</span>' : '') + U.photoFlag(p) + '</div>' +
      '<div class="tile-info">' +
        '<p class="tile-plat">' + U.ptag(p.ptag) + '<span>' + U.esc(p.plat) + '</span></p>' +
        '<h3><a class="stretched" href="' + U.productUrl(p) + '">' + U.esc(p.t) + '</a></h3>' +
        '<p class="tile-price"><strong>' + U.money(U.pix(p)) + '</strong><span>no PIX</span>' + (d ? '<s>' + U.money(p.was) + '</s>' : '') + '</p>' +
      '</div>' +
      '<span class="tile-go" aria-hidden="true">Ver peça' + U.icon('arrow') + '</span>' +
    '</article>';
  }

  function poster(g) {
    var q = encodeURIComponent(g.q || g.n);
    return '<a class="poster" href="' + GH.store.url + '/search?type=product&q=' + q + '" data-tilt>' +
      '<span class="poster-art"><img src="' + U.steam(g.id, 'library_600x900_2x.jpg') + '" alt="" loading="lazy" decoding="async" width="600" height="900"><i class="poster-sheen"></i></span>' +
      '<span class="poster-name">' + U.esc(g.n) + '</span>' +
      '<span class="poster-cta">Buscar na loja' + U.icon('arrow') + '</span>' +
    '</a>';
  }

  function deal(p) {
    var d = U.off(p);
    var isPhoto = p.photo !== 'studio';
    var meta = [p.plat, p.cond].filter(Boolean).join(' · ');
    return '<article class="deal">' +
      '<div class="deal-media' + (isPhoto ? ' is-photo' : '') + '">' + U.productImg(p, [180, 260], '88px') + '</div>' +
      '<div class="deal-info">' +
        (meta ? '<p class="deal-meta">' + U.esc(meta) + '</p>' : '') +
        '<h3><a class="stretched" href="' + U.productUrl(p) + '">' + U.esc(p.t) + '</a></h3>' +
        '<p class="deal-price"><s>' + U.money(p.was) + '</s><b>' + U.money(p.price) + '</b></p>' +
        '<p class="deal-pix">' + U.money(U.pix(p)) + ' no PIX</p>' +
      '</div>' +
      '<p class="deal-off"><span class="sr-only">' + d + '% de desconto</span><span aria-hidden="true">-' + d + '</span><small aria-hidden="true">%</small></p>' +
    '</article>';
  }

  function platform(x) {
    return '<a class="plat" href="' + U.colUrl(x.col) + '" style="--c:' + x.c + '">' +
      '<span class="plat-num" aria-hidden="true">' + x.n + '</span>' +
      '<span class="ptag ptag-lg" style="--c:' + x.c + '">' + x.tag + '</span>' +
      '<span class="plat-name">' + U.esc(x.name) + '</span>' +
      '<span class="plat-meta">' + x.n + ' itens · ' + U.esc(x.meta) + '</span>' +
      '<span class="plat-go" aria-hidden="true">' + U.icon('arrow') + '</span>' +
    '</a>';
  }

  function render(name, html) {
    doc.querySelectorAll('[data-render="' + name + '"]').forEach(function (el) { el.innerHTML = html; });
  }

  render('platforms', GH.platforms.map(platform).join(''));
  render('top', U.pick(sec.top).map(U.card).join(''));
  render('games', U.pick(sec.games).map(game).join(''));
  render('unique', U.pick(sec.unique).map(tile).join(''));
  render('posters', GH.posters.map(poster).join(''));
  render('acc', U.pick(sec.acc).map(U.card).join(''));
  render('perks-strip', U.perksHTML());
  render('deals', GH.products
    .filter(function (p) { return U.off(p) > 0 && !p.soldout; })
    .sort(function (a, b) { return U.off(b) - U.off(a); })
    .slice(0, 6).map(deal).join(''));

  // faixa: separadores com os símbolos do controle (fonte stencil)
  var shapes = ['tri', 'circ', 'cross', 'sq'];
  var words = ['10% off no PIX', '12x sem juros', 'Entrega Full em BH e região', 'Frete grátis acima de R$ 350 (exceto consoles)', 'Do PS1 ao PS5', 'Seminovo com foto da loja'];
  var run = '<div class="tape-run">' + words.map(function (t, i) {
    return '<span>' + U.esc(t) + '</span>' + U.icon(shapes[i % 4], 'tape-mark');
  }).join('') + '</div>';
  render('tape', run + run);

  /* ---------- hero: abas com nome + progresso ---------- */
  var hero = doc.querySelector('[data-hero]');
  if (!hero) return;
  var slides = [].slice.call(hero.querySelectorAll('.slide'));
  var tabsBox = hero.querySelector('[data-tabs]');
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  tabsBox.innerHTML = slides.map(function (s, k) {
    return '<button class="htab' + (k === 0 ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + (k === 0) + '" data-go="' + k + '">' +
      '<i class="htab-bar"><b></b></i><span class="htab-n">' + pad(k + 1) + '</span><span class="htab-t">' + U.esc(s.getAttribute('data-tab') || s.getAttribute('aria-label')) + '</span></button>';
  }).join('');
  var tabs = [].slice.call(tabsBox.querySelectorAll('.htab'));
  var cur = 0;

  slides.forEach(function (s, k) { if (k !== cur) { s.setAttribute('aria-hidden', 'true'); s.inert = true; } });

  function go(n) {
    n = (n + slides.length) % slides.length;
    if (n === cur) return;
    slides[cur].classList.remove('is-active');
    slides[cur].setAttribute('aria-hidden', 'true');
    slides[cur].inert = true;
    tabs[cur].classList.remove('is-active');
    tabs[cur].setAttribute('aria-selected', 'false');
    cur = n;
    slides[cur].classList.add('is-active');
    slides[cur].removeAttribute('aria-hidden');
    slides[cur].inert = false;
    tabs[cur].classList.add('is-active');
    tabs[cur].setAttribute('aria-selected', 'true');
    hero.setAttribute('data-theme', slides[cur].getAttribute('data-theme') || 'dark');
    // mantém a aba ativa visível quando a barra rola (celular)
    var t = tabs[cur];
    tabsBox.scrollTo({ left: t.offsetLeft - (tabsBox.clientWidth - t.offsetWidth) / 2, behavior: U.reduce ? 'auto' : 'smooth' });
  }

  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () { go(k); });
    // o fim da barra de progresso avança o banner: pausar a animação pausa o carrossel
    t.querySelector('b').addEventListener('animationend', function () { if (k === cur) go(cur + 1); });
  });

  hero.addEventListener('mouseenter', function () { hero.classList.add('is-paused'); });
  hero.addEventListener('mouseleave', function () { if (!hero.contains(doc.activeElement)) hero.classList.remove('is-paused'); });
  hero.addEventListener('focusin', function () { hero.classList.add('is-paused'); });
  hero.addEventListener('focusout', function (e) { if (!hero.contains(e.relatedTarget)) hero.classList.remove('is-paused'); });
  hero.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { go(cur + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { go(cur - 1); e.preventDefault(); }
  });

  // ?cena=3 abre direto num banner (revisão e links de campanha)
  var cena = parseInt(new URLSearchParams(location.search).get('cena'), 10);
  if (cena > 1 && cena <= slides.length) go(cena - 1);

  var x0 = null;
  hero.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' && !e.target.closest('.hero-tabs')) x0 = e.clientX; });
  hero.addEventListener('pointerup', function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 48) go(cur + (dx < 0 ? 1 : -1));
  });
  hero.addEventListener('pointercancel', function () { x0 = null; });
})();
