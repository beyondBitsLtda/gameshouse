/* Game House BH — coleção e busca */
(function () {
  'use strict';
  var GH = window.GH, U = window.GHU;
  if (!GH || !U) return;
  var doc = document;
  var S = GH.store;

  var params = new URLSearchParams(location.search);
  var q = (params.get('q') || '').trim();
  var cParam = params.get('c');
  var c = q ? null : (GH.collections[cParam] ? cParam : 'todos');
  var col = c ? GH.collections[c] : null;

  var TYPES = { console: 'Consoles', jogo: 'Jogos', acessorio: 'Acessórios' };
  var state = {
    tipo: TYPES[params.get('tipo')] ? params.get('tipo') : 'all',
    semi: params.get('semi') === '1',
    sort: ['destaque', 'menor', 'maior', 'desconto'].indexOf(params.get('ordem')) > -1 ? params.get('ordem') : 'destaque'
  };

  /* ---------- base ---------- */
  function matches(p, tokens) {
    var hay = U.norm([p.t, p.plat, p.ptag, p.cond, TYPES[p.type], (p.hl || []).join(' ')].join(' '));
    return tokens.every(function (t) { return hay.indexOf(t) > -1; });
  }
  var base;
  if (q) {
    var tokens = U.norm(q).split(/\s+/).filter(Boolean);
    base = GH.products.filter(function (p) { return matches(p, tokens); });
  } else {
    base = GH.products.filter(function (p) { return U.inCol(p, c); });
  }

  /* ---------- cabeçalho ---------- */
  var storeLink = q
    ? S.url + '/search?type=product&q=' + encodeURIComponent(q)
    : S.url + col.store;
  var title = q ? '“' + q + '”' : col.t;
  doc.title = (q ? 'Busca: ' + q : col.t) + ' — Game House BH';
  U.setNav(c || '');

  doc.querySelector('[data-crumbs]').innerHTML =
    '<a href="index.html">Início</a><span class="sep" aria-hidden="true">/</span>' +
    (q ? '<span>Busca</span><span class="sep" aria-hidden="true">/</span>' : '') +
    '<span aria-current="page">' + U.esc(title) + '</span>';

  var otherCols = ['playstation', 'nintendo', 'xbox', 'jogos', 'acessorios', 'seminovos', 'ofertas']
    .filter(function (k) { return k !== c; });
  var hero = doc.querySelector('[data-col-hero]');
  hero.style.setProperty('--c', col ? col.c : 'var(--violet)');
  var cutP = col && col.cut ? U.byId[col.cut] : null;
  if (cutP) { hero.classList.add('has-cut'); hero.setAttribute('data-parallax', ''); }
  hero.innerHTML =
    (col && col.n ? '<span class="col-num pl" style="--d:10" aria-hidden="true">' + col.n + '</span>' : '') +
    (cutP
      ? '<img class="cut-ghost col-ghost pl" src="assets/img/cut/' + cutP.cut + '" alt="" style="--d:24;--go:.22">' +
        '<a class="col-cut pl" style="--d:-16" href="' + U.productUrl(cutP) + '" aria-label="' + U.esc(cutP.t) + '"><img src="assets/img/cut/' + cutP.cut + '" alt=""></a>'
      : '') +
    '<p class="kicker">' + U.esc(q ? 'Resultado da busca' : col.k) + '</p>' +
    '<h1 class="col-title">' + (col && col.tag ? U.ptag(col.tag) : '') + '<span>' + U.esc(title) + '</span></h1>' +
    '<p class="col-sub">' + U.esc(q
      ? (base.length ? 'O que encontramos na vitrine para essa busca.' : 'Nada com esse nome nesta vitrine. Vale procurar no catálogo completo ou perguntar no WhatsApp.')
      : col.d) + '</p>' +
    '<p class="col-meta"><span>' + base.length + (base.length === 1 ? ' item' : ' itens') + ' nesta prévia</span>' +
      '<a href="' + storeLink + '">' + (col && col.n ? col.n + ' no catálogo completo' : 'Ver no catálogo completo') + U.icon('arrow') + '</a></p>' +
    '<nav class="col-links" aria-label="Outras estantes">' +
      otherCols.map(function (k) {
        var x = GH.collections[k];
        return '<a href="' + U.colUrl(k) + '">' + (x.tag ? U.ptag(x.tag) : '') + U.esc(x.t) + '</a>';
      }).join('') +
    '</nav>';

  /* ---------- filtros ---------- */
  var typesEl = doc.querySelector('[data-types]');
  var semiBtn = doc.querySelector('[data-semi]');
  var sortEl = doc.querySelector('[data-sort]');
  var counts = {};
  base.forEach(function (p) { counts[p.type] = (counts[p.type] || 0) + 1; });
  var presentTypes = Object.keys(TYPES).filter(function (t) { return counts[t]; });
  if (presentTypes.indexOf(state.tipo) < 0) state.tipo = 'all';

  if (presentTypes.length > 1) {
    typesEl.innerHTML = '<button class="chip" type="button" data-tipo="all">Tudo <b>' + base.length + '</b></button>' +
      presentTypes.map(function (t) {
        return '<button class="chip" type="button" data-tipo="' + t + '">' + TYPES[t] + ' <b>' + counts[t] + '</b></button>';
      }).join('');
  }
  var semiCount = base.filter(function (p) { return p.cond === 'Seminovo'; }).length;
  if (semiCount && semiCount < base.length && c !== 'seminovos') {
    semiBtn.hidden = false;
    semiBtn.innerHTML = 'Só seminovos <b>' + semiCount + '</b>';
  } else {
    state.semi = false;
  }
  sortEl.value = state.sort;

  /* ---------- render ---------- */
  var grid = doc.querySelector('[data-grid]');
  var countEl = doc.querySelector('[data-count]');

  function sorted(list) {
    var l = list.slice();
    var by = {
      menor: function (a, b) { return a.price - b.price; },
      maior: function (a, b) { return b.price - a.price; },
      desconto: function (a, b) { return U.off(b) - U.off(a); }
    }[state.sort];
    if (by) l.sort(by);
    // esgotado sempre no fim
    return l.filter(function (p) { return !p.soldout; }).concat(l.filter(function (p) { return p.soldout; }));
  }

  function syncUrl() {
    var sp = new URLSearchParams();
    if (q) sp.set('q', q); else sp.set('c', c);
    if (state.tipo !== 'all') sp.set('tipo', state.tipo);
    if (state.semi) sp.set('semi', '1');
    if (state.sort !== 'destaque') sp.set('ordem', state.sort);
    try { history.replaceState(null, '', '?' + sp.toString()); } catch (e) { /* file:// em alguns navegadores */ }
  }

  function draw() {
    typesEl.querySelectorAll('[data-tipo]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-tipo') === state.tipo));
    });
    semiBtn.setAttribute('aria-pressed', String(state.semi));

    var list = base.filter(function (p) {
      return (state.tipo === 'all' || p.type === state.tipo) && (!state.semi || p.cond === 'Seminovo');
    });
    list = sorted(list);

    countEl.textContent = list.length
      ? 'Mostrando ' + list.length + (list.length === 1 ? ' produto' : ' produtos')
      : '';

    grid.innerHTML = list.length
      ? list.map(U.card).join('')
      : '<div class="empty">' +
          '<p class="empty-shapes" aria-hidden="true">' + U.icon('tri') + U.icon('circ') + U.icon('cross') + U.icon('sq') + '</p>' +
          '<h2>Nada por aqui</h2>' +
          '<p>' + (base.length ? 'Nenhum produto com esses filtros.' : 'Essa estante está vazia nesta prévia.') + '</p>' +
          '<div class="empty-cta">' +
            (base.length ? '<button class="btn btn-ghost" type="button" data-reset>Limpar filtros</button>' : '') +
            '<a class="btn btn-primary" href="' + storeLink + '">Ver no catálogo completo' + U.icon('arrow') + '</a>' +
          '</div>' +
        '</div>';
    syncUrl();
  }

  typesEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tipo]');
    if (!b) return;
    state.tipo = b.getAttribute('data-tipo');
    draw();
  });
  semiBtn.addEventListener('click', function () { state.semi = !state.semi; draw(); });
  sortEl.addEventListener('change', function () { state.sort = sortEl.value; draw(); });
  grid.addEventListener('click', function (e) {
    if (!e.target.closest('[data-reset]')) return;
    state.tipo = 'all'; state.semi = false; state.sort = 'destaque'; sortEl.value = 'destaque';
    draw();
  });

  doc.querySelector('[data-col-foot]').innerHTML =
    '<p>Esta vitrine mostra uma seleção. Não achou o que queria?</p>' +
    '<div class="col-foot-cta">' +
      '<a class="btn btn-ghost" href="' + U.whatsUrl('Olá! Estou procurando ' + (q ? '"' + q + '"' : 'um produto') + ' na Game House.') + '" target="_blank" rel="noopener">' + U.icon('chat') + 'Perguntar no WhatsApp</a>' +
      '<a class="btn btn-primary" href="' + storeLink + '">Catálogo completo' + U.icon('arrow') + '</a>' +
    '</div>';

  draw();
})();
