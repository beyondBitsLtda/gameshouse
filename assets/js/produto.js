/* Game House BH — página de produto */
(function () {
  'use strict';
  var GH = window.GH, U = window.GHU;
  if (!GH || !U) return;
  var doc = document;
  var S = GH.store;
  var main = doc.querySelector('[data-pdp]');

  var id = new URLSearchParams(location.search).get('p');
  var p = U.byId[id];

  if (!p) {
    doc.title = 'Produto não encontrado — Game House BH';
    main.innerHTML =
      '<div class="empty empty-page">' +
        '<p class="empty-shapes" aria-hidden="true">' + U.icon('tri') + U.icon('circ') + U.icon('cross') + U.icon('sq') + '</p>' +
        '<h1>Esse cartucho não carregou</h1>' +
        '<p>O produto não está nesta vitrine. Ele pode ter saído da estante.</p>' +
        '<div class="empty-cta"><a class="btn btn-primary" href="colecao.html?c=todos">Ver a estante' + U.icon('arrow') + '</a></div>' +
      '</div>';
    return;
  }

  var TYPE = { console: 'Console', jogo: 'Jogo', acessorio: 'Acessório' };
  var PHOTO = { loja: 'Foto da loja', ilustrativa: 'Ilustrativa', studio: 'Catálogo' };
  var navKeys = ['playstation', 'nintendo', 'xbox', 'jogos', 'acessorios'];
  var primaryCol = (p.cols || []).filter(function (k) { return navKeys.indexOf(k) > -1; })[0] ||
    (p.cond === 'Seminovo' ? 'seminovos' : 'todos');
  var colInfo = GH.collections[primaryCol];
  U.setNav(primaryCol);
  doc.title = p.t + ' — Game House BH';

  var d = U.off(p);
  var isPhoto = p.photo !== 'studio';
  var hasPoster = !!p.cut;
  var total = p.imgs.length + (hasPoster ? 1 : 0);
  var pix = U.pix(p);
  var storeUrl = U.storeProductUrl(p);
  var whats = U.whatsUrl('Olá! Tenho interesse no ' + p.t + (p.cond ? ' (' + p.cond.toLowerCase() + ')' : '') + ': ' + storeUrl);
  var platColor = { PS: 'var(--ps)', NS: 'var(--nin)', XB: 'var(--xbx)' }[p.ptag] || 'var(--violet)';

  /* frete conforme a política da loja: grátis acima de R$ 350, exceto consoles */
  var frete;
  if (p.type === 'console') {
    frete = { b: 'BH', t: 'Frete de console', d: 'Consoles não entram no frete grátis. O valor aparece no checkout.' };
  } else if (p.price >= S.freteGratis) {
    frete = { b: 'R$0', t: 'Frete grátis', d: 'Este item passa de R$ 350 e sai sem frete.' };
  } else {
    frete = { b: 'R$0', t: 'Frete grátis acima de R$ 350', d: 'Faltam ' + U.money(S.freteGratis - p.price) + ' em outros itens (exceto consoles).' };
  }

  var photoNote = p.photo === 'loja'
    ? 'Foto da loja: esta foto foi tirada aqui, na nossa vitrine.'
    : p.photo === 'ilustrativa'
      ? 'Foto ilustrativa: a unidade pode ter diferenças. Peça fotos da peça pelo WhatsApp antes de comprar.'
      : '';

  var ambient = p.art
    ? U.steam(p.art.steam, p.art.file)
    : isPhoto ? U.cdn(p.imgs[0], 300) : '';

  var shapes = ['tri', 'circ', 'cross', 'sq'];
  var parcelas = '';
  for (var n = 1; n <= S.parcelas; n++) {
    parcelas += '<li><span>' + n + 'x</span><b>' + U.money(U.parcela(p, n)) + '</b></li>';
  }

  var related = GH.products
    .filter(function (x) { return x.id !== p.id && !x.soldout; })
    .map(function (x) {
      var score = (x.ptag && x.ptag === p.ptag ? 2 : 0) + (x.type === p.type ? 1 : 0);
      return { x: x, s: score };
    })
    .filter(function (o) { return o.s > 0; })
    .sort(function (a, b) { return b.s - a.s; })
    .slice(0, 8)
    .map(function (o) { return o.x; });

  /* ---------- markup ---------- */
  main.innerHTML =
    (ambient ? '<div class="pdp-ambient" style="background-image:url(\'' + ambient + '\')" aria-hidden="true"></div>'
             : '<div class="pdp-ambient is-tint" style="--c:' + platColor + '" aria-hidden="true"></div>') +

    '<nav class="crumbs" aria-label="Você está em">' +
      '<a href="index.html">Início</a><span class="sep" aria-hidden="true">/</span>' +
      '<a href="' + U.colUrl(primaryCol) + '">' + U.esc(colInfo.t) + '</a><span class="sep" aria-hidden="true">/</span>' +
      '<span aria-current="page">' + U.esc(p.t) + '</span>' +
    '</nav>' +

    '<div class="pdp">' +
      '<section class="gallery" aria-label="Fotos do produto">' +
        '<div class="stage' + (isPhoto ? ' is-photo' : '') + (hasPoster ? ' show-poster' : '') + '" data-stage' + (hasPoster ? ' data-parallax' : '') + ' tabindex="0" aria-label="Galeria do produto. Use as setas para trocar.">' +
          (hasPoster
            ? '<div class="stage-poster" aria-hidden="true">' +
                '<p class="t sp-back pl" style="--d:8;--fs:' + Math.min(40, 170 / p.word.length).toFixed(1) + 'cqw">' + U.esc(p.word) + '</p>' +
                '<img class="cut-ghost sp-ghost pl" src="assets/img/cut/' + p.cut + '" alt="" style="--d:22;--go:.26">' +
                '<img class="cut sp-cut pl" src="assets/img/cut/' + p.cut + '" alt="" style="--d:-14">' +
                '<p class="t t-front t-stencil sp-front pl" style="--d:-26;--ff:' + Math.min(22, 92 / p.front.length).toFixed(1) + 'cqw">' + U.esc(p.front) + '</p>' +
                '<span class="sp-meta">Game House BH — ' + U.esc(p.plat || TYPE[p.type]) + ' — ' + U.money(pix) + ' no PIX</span>' +
              '</div>'
            : '') +
          '<img data-stage-img src="' + U.cdn(p.imgs[0], 900) + '" srcset="' + U.srcset(p.imgs[0], [600, 900, 1200]) + '" sizes="(max-width: 1023px) 100vw, 52vw" alt="' + U.esc(p.t) + '" fetchpriority="high">' +
          '<div class="stage-flags">' + (d ? '<span class="flag flag-off">-' + d + '%</span>' : '') + U.photoFlag(p) + '</div>' +
          (total > 1
            ? '<span class="flag stage-count" data-stage-count>1 / ' + total + '</span>' +
              '<button class="icon-btn stage-nav stage-prev" type="button" aria-label="Imagem anterior" data-stage-dir="-1">' + U.icon('chev-l') + '</button>' +
              '<button class="icon-btn stage-nav stage-next" type="button" aria-label="Próxima imagem" data-stage-dir="1">' + U.icon('chev-r') + '</button>'
            : '') +
        '</div>' +
        (total > 1
          ? '<div class="thumbs" role="tablist" aria-label="Escolher imagem">' +
              (hasPoster
                ? '<button class="thumb thumb-poster" type="button" role="tab" aria-selected="true" aria-label="Pôster" data-thumb="0"><img src="assets/img/cut/' + p.cut + '" alt="" loading="lazy"></button>'
                : '') +
              p.imgs.map(function (f, i) {
                var k = i + (hasPoster ? 1 : 0);
                return '<button class="thumb' + (isPhoto ? ' is-photo' : '') + '" type="button" role="tab" aria-selected="' + (k === 0) + '" aria-label="Foto ' + (i + 1) + '" data-thumb="' + k + '">' +
                  '<img src="' + U.cdn(f, 200) + '" alt="" loading="lazy"></button>';
              }).join('') +
            '</div>'
          : '') +
      '</section>' +

      '<section class="buy" aria-labelledby="pdp-title">' +
        '<p class="buy-tags">' + U.ptag(p.ptag) + '<span>' + U.esc([p.plat, TYPE[p.type]].filter(Boolean).join(' · ')) + '</span>' +
          (p.cond ? '<span class="flag">' + U.esc(p.cond) + '</span>' : '') + '</p>' +
        '<h1 class="buy-title" id="pdp-title">' + U.esc(p.t) + '</h1>' +
        '<p class="buy-stock">' + (p.soldout
          ? '<span class="sign sign-off">Esgotado</span><span>Sem estoque no momento</span>'
          : '<span class="sign sign-ok">Disponível</span><span>Entrega Full em BH e região</span>') + '</p>' +

        (p.soldout ? '' :
        '<div class="buy-price">' +
          (d ? '<p class="buy-was"><s>' + U.money(p.was) + '</s><span class="flag flag-off">-' + d + '%</span></p>' : '') +
          '<p class="buy-pix"><strong>' + U.money(pix) + '</strong><span>no PIX</span></p>' +
          '<p class="buy-save">Você economiza <b>' + U.money(p.price - pix) + '</b> pagando no PIX</p>' +
          '<p class="buy-card">ou <b>' + U.money(p.price) + '</b> no cartão em até <b>12x de ' + U.money(U.parcela(p)) + '</b> sem juros</p>' +
          '<details class="parcelas"><summary>Ver parcelamento' + U.icon('chev-d') + '</summary><ol>' + parcelas + '</ol></details>' +
        '</div>') +

        '<div class="buy-cta" data-buy-cta>' +
          (p.soldout
            ? '<span class="btn btn-block btn-disabled" aria-disabled="true">Esgotado</span>' +
              '<a class="btn btn-block btn-ghost" href="' + U.whatsUrl('Olá! Quando o ' + p.t + ' voltar, me avisa? ' + storeUrl) + '" target="_blank" rel="noopener">' + U.icon('chat') + 'Me avisa quando voltar</a>'
            : '<a class="btn btn-block btn-primary" href="' + U.checkoutUrl(p) + '">Comprar agora' + U.icon('arrow') + '</a>' +
              '<a class="btn btn-block btn-ghost" href="' + whats + '" target="_blank" rel="noopener">' + U.icon('chat') + 'Tirar dúvida no WhatsApp</a>') +
        '</div>' +
        (p.soldout ? '' : '<p class="buy-secure">Você finaliza no checkout da própria loja.</p>') +

        '<ul class="buy-perks">' +
          '<li>' + U.badge('BH') + '<span class="perk-text"><strong>Entrega Full</strong><span>Para Belo Horizonte e região</span></span></li>' +
          '<li>' + U.badge(frete.b) + '<span class="perk-text"><strong>' + U.esc(frete.t) + '</strong><span>' + U.esc(frete.d) + '</span></span></li>' +
        '</ul>' +
        (photoNote ? '<p class="photo-note">' + U.icon('camera') + '<span>' + U.esc(photoNote) + '</span></p>' : '') +
        '<p class="buy-policies">' +
          '<a href="' + S.url + '/pages/politica-de-garantia-game-house">Garantia</a>' +
          '<a href="' + S.url + '/pages/politica-de-troca-e-devolucao">Trocas e devoluções</a>' +
          '<a href="' + storeUrl + '">Ver na loja</a>' +
        '</p>' +
      '</section>' +
    '</div>' +

    '<section class="block about" aria-labelledby="t-about" data-reveal>' +
      '<div>' +
        '<p class="kicker">Sobre este item</p>' +
        '<h2 class="sec-title" id="t-about">Destaques</h2>' +
        '<ul class="hl">' + (p.hl || []).map(function (h, i) {
          return '<li>' + U.icon(shapes[i % 4], 'hl-mark') + '<span>' + U.esc(h) + '</span></li>';
        }).join('') + '</ul>' +
      '</div>' +
      '<div>' +
        '<h3 class="spec-title">Ficha</h3>' +
        '<dl class="spec">' +
          (p.plat ? '<div><dt>Plataforma</dt><dd>' + U.esc(p.plat) + '</dd></div>' : '') +
          '<div><dt>Categoria</dt><dd>' + TYPE[p.type] + '</dd></div>' +
          (p.cond ? '<div><dt>Condição</dt><dd>' + U.esc(p.cond) + '</dd></div>' : '') +
          '<div><dt>Foto</dt><dd>' + PHOTO[p.photo] + '</dd></div>' +
          '<div><dt>Pagamento</dt><dd>PIX −10% · 12x sem juros</dd></div>' +
        '</dl>' +
      '</div>' +
    '</section>' +

    (related.length
      ? '<section class="block" aria-labelledby="t-rel" data-reveal>' +
          '<header class="sec-head"><div><p class="kicker">Combina com isso</p><h2 class="sec-title" id="t-rel">Na mesma estante</h2></div>' +
            '<div class="sec-actions"><a class="link-more" href="' + U.colUrl(primaryCol) + '">' + U.esc(colInfo.t) + U.icon('arrow') + '</a>' +
            '<div class="arrows" data-arrows="s-rel">' +
              '<button class="icon-btn" type="button" aria-label="Voltar" data-dir="-1">' + U.icon('chev-l') + '</button>' +
              '<button class="icon-btn" type="button" aria-label="Avançar" data-dir="1">' + U.icon('chev-r') + '</button>' +
            '</div></div>' +
          '</header>' +
          '<div class="scroller" id="s-rel">' + related.map(U.card).join('') + '</div>' +
        '</section>'
      : '');

  /* ---------- barra de compra fixa (celular) ---------- */
  var bar = doc.querySelector('[data-buybar]');
  if (bar && !p.soldout) {
    bar.innerHTML =
      '<img src="' + U.cdn(p.imgs[0], 120) + '" alt="" class="' + (isPhoto ? 'is-photo' : '') + '">' +
      '<span class="buybar-info"><strong>' + U.esc(p.t) + '</strong><span><b>' + U.money(pix) + '</b> no PIX</span></span>' +
      '<a class="btn btn-primary" href="' + U.checkoutUrl(p) + '" tabindex="-1">Comprar</a>';
    var cta = doc.querySelector('[data-buy-cta]');
    if ('IntersectionObserver' in window && cta) {
      new IntersectionObserver(function (entries) {
        var en = entries[0];
        var show = !en.isIntersecting && en.boundingClientRect.top < 0;
        bar.classList.toggle('is-on', show);
        bar.setAttribute('aria-hidden', String(!show));
        bar.querySelector('a').tabIndex = show ? 0 : -1;
      }).observe(cta);
    }
  }

  /* ---------- galeria ---------- */
  var stage = doc.querySelector('[data-stage]');
  var stageImg = doc.querySelector('[data-stage-img]');
  var countEl = doc.querySelector('[data-stage-count]');
  var thumbs = [].slice.call(doc.querySelectorAll('[data-thumb]'));
  var cur = 0;

  function show(i) {
    if (total < 2) return;
    i = (i + total) % total;
    if (i === cur) return;
    cur = i;
    var posterView = hasPoster && i === 0;
    stage.classList.toggle('show-poster', posterView);
    stage.classList.remove('is-zoom');
    thumbs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); });
    if (countEl) countEl.textContent = (i + 1) + ' / ' + total;
    if (posterView) return;
    var file = p.imgs[i - (hasPoster ? 1 : 0)];
    if (stageImg.getAttribute('src') === U.cdn(file, 900)) return;
    stage.classList.add('is-swapping');
    var next = new Image();
    next.onload = next.onerror = function () {
      stageImg.src = U.cdn(file, 900);
      stageImg.srcset = U.srcset(file, [600, 900, 1200]);
      requestAnimationFrame(function () { stage.classList.remove('is-swapping'); });
    };
    next.src = U.cdn(file, 900);
  }

  thumbs.forEach(function (t) {
    t.addEventListener('click', function () { show(parseInt(t.getAttribute('data-thumb'), 10)); });
  });
  doc.querySelectorAll('[data-stage-dir]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      show(cur + parseInt(b.getAttribute('data-stage-dir'), 10));
    });
  });
  stage.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { show(cur + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { show(cur - 1); e.preventDefault(); }
  });

  // zoom que segue o mouse (só em mouse/trackpad)
  if (U.finePointer) {
    stage.addEventListener('pointerenter', function (e) {
      if (stage.classList.contains('show-poster')) return;
      if (e.target.closest && e.target.closest('.stage-nav')) return;
      stage.classList.add('is-zoom');
    });
    stage.addEventListener('pointermove', function (e) {
      if (stage.classList.contains('show-poster')) return;
      if (e.target.closest('.stage-nav')) { stage.classList.remove('is-zoom'); return; }
      stage.classList.add('is-zoom');
      var r = stage.getBoundingClientRect();
      stage.style.setProperty('--zx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      stage.style.setProperty('--zy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
    stage.addEventListener('pointerleave', function () { stage.classList.remove('is-zoom'); });
  } else {
    var x0 = null;
    stage.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    stage.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    });
  }
})();
