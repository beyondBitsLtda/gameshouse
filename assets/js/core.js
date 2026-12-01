/* Game House BH — núcleo compartilhado: estrutura, helpers, card e comportamentos */
(function () {
  'use strict';

  var GH = window.GH;
  if (!GH) return;
  var S = GH.store;
  var doc = document;
  var body = doc.body;

  /* ================= helpers ================= */
  var byId = {};
  GH.products.forEach(function (p) { byId[p.id] = p; });

  var BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  var U = {
    byId: byId,
    reduce: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    finePointer: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    pick: function (ids) { return ids.map(function (id) { return byId[id]; }).filter(Boolean); },
    money: function (n) { return BRL.format(n).replace(/ /g, ' '); },
    pix: function (p) { return Math.round(p.price * (1 - S.pixOff) * 100) / 100; },
    parcela: function (p, n) { return Math.round((p.price / (n || S.parcelas)) * 100) / 100; },
    off: function (p) { return p.was && p.was > p.price ? Math.round((1 - p.price / p.was) * 100) : 0; },
    esc: function (s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    },
    norm: function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); },
    productUrl: function (p) { return 'produto.html?p=' + encodeURIComponent(p.id); },
    storeProductUrl: function (p) { return S.url + '/products/' + p.h; },
    checkoutUrl: function (p) { return S.url + '/cart/' + p.v + ':1'; },
    colUrl: function (c) { return 'colecao.html?c=' + encodeURIComponent(c); },
    whatsUrl: function (text) { return 'https://wa.me/' + S.whats + (text ? '?text=' + encodeURIComponent(text) : ''); },
    cdn: function (file, w) { return S.cdn + file + (file.indexOf('?') > -1 ? '&' : '?') + 'width=' + w; },
    srcset: function (file, ws) { return ws.map(function (w) { return U.cdn(file, w) + ' ' + w + 'w'; }).join(', '); },
    steam: function (id, file) { return S.steam + id + '/' + file; },
    icon: function (id, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true"><use href="#i-' + id + '"/></svg>'; },
    inCol: function (p, c) {
      if (c === 'todos') return true;
      if (c === 'ofertas') return U.off(p) > 0 && !p.soldout;
      if (c === 'seminovos') return p.cond === 'Seminovo';
      return (p.cols || []).indexOf(c) > -1;
    }
  };

  U.ptag = function (tag) {
    if (!tag || tag === 'MULTI') return '';
    return '<span class="ptag" data-p="' + U.esc(tag) + '">' + U.esc(tag) + '</span>';
  };
  U.photoFlag = function (p) {
    if (p.photo === 'loja') return '<span class="flag flag-photo">' + U.icon('camera') + 'Foto da loja</span>';
    if (p.photo === 'ilustrativa') return '<span class="flag flag-muted">Foto ilustrativa</span>';
    return '';
  };
  U.productImg = function (p, ws, sizes, i) {
    var file = p.imgs[i || 0];
    return '<img src="' + U.cdn(file, ws[1] || ws[0]) + '" srcset="' + U.srcset(file, ws) + '" sizes="' + sizes +
      '" alt="' + U.esc(p.t) + '" loading="lazy" decoding="async">';
  };
  U.badge = function (txt) { return '<span class="badge" aria-hidden="true"><span>' + U.esc(txt) + '</span></span>'; };

  /* card de produto (home, coleção, relacionados) */
  U.card = function (p) {
    var d = U.off(p);
    var isPhoto = p.photo !== 'studio';
    return '<article class="card' + (p.soldout ? ' is-soldout' : '') + '">' +
      '<div class="card-media' + (isPhoto ? ' is-photo' : '') + '">' +
        U.productImg(p, [300, 480, 640], '(max-width: 480px) 72vw, (max-width: 760px) 64vw, 240px') +
        (d ? '<span class="flag flag-off">-' + d + '%</span>' : '') +
        (p.cond ? '<span class="flag">' + U.esc(p.cond) + '</span>' : '') +
        (p.soldout ? '<span class="stamp" aria-hidden="true">Esgotado</span>' : '') +
      '</div>' +
      '<div class="card-body">' +
        '<p class="card-plat">' + U.ptag(p.ptag) + '<span>' + U.esc(p.plat) + '</span></p>' +
        '<h3 class="card-title"><a class="stretched" href="' + U.productUrl(p) + '">' + U.esc(p.t) + '</a></h3>' +
        '<div class="card-price">' +
          (p.soldout
            ? '<p class="out">Sem estoque no momento</p>'
            : (d ? '<s>' + U.money(p.was) + '</s>' : '') +
              '<p class="pix"><strong>' + U.money(U.pix(p)) + '</strong><span>no PIX</span></p>' +
              '<p class="inst">' + U.money(p.price) + ' no cartão<br>em até 12x de ' + U.money(U.parcela(p)) + '</p>') +
        '</div>' +
      '</div>' +
      '<span class="card-go" aria-hidden="true">' + U.icon('arrow') + '</span>' +
    '</article>';
  };

  window.GHU = U;

  /* ================= estrutura (uma fonte só para todas as páginas) ================= */
  var SPRITE =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.6"/><path d="m15.7 15.7 4.6 4.6"/></symbol>' +
    '<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.4" r="3.9"/><path d="M4.6 20.2c.9-3.6 3.9-5.6 7.4-5.6s6.5 2 7.4 5.6"/></symbol>' +
    '<symbol id="i-bag" viewBox="0 0 24 24"><path d="M5.2 8h13.6l-1 12.2H6.2L5.2 8Z"/><path d="M8.8 8V6.8a3.2 3.2 0 0 1 6.4 0V8"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></symbol>' +
    '<symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>' +
    '<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4.5 12h15M13.5 6l6 6-6 6"/></symbol>' +
    '<symbol id="i-chev-l" viewBox="0 0 24 24"><path d="m14.5 6-6 6 6 6"/></symbol>' +
    '<symbol id="i-chev-r" viewBox="0 0 24 24"><path d="m9.5 6 6 6-6 6"/></symbol>' +
    '<symbol id="i-chev-d" viewBox="0 0 24 24"><path d="m6 9.5 6 6 6-6"/></symbol>' +
    '<symbol id="i-chat" viewBox="0 0 24 24"><path d="M12 3.6a8.4 8.4 0 0 0-7.3 12.6L3.6 20.4l4.3-1.1A8.4 8.4 0 1 0 12 3.6Z"/><path d="M9.3 8.6c.4 2.9 2.9 5.4 5.8 5.8l.9-1.5-1.8-.9-.9.8a4.6 4.6 0 0 1-2.2-2.2l.8-.9-.9-1.8-1.7.7Z"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-6.5-6.1-6.5-11.3a6.5 6.5 0 0 1 13 0C18.5 14.9 12 21 12 21Z"/><circle cx="12" cy="9.6" r="2.4"/></symbol>' +
    '<symbol id="i-camera" viewBox="0 0 24 24"><path d="M4 8.3h3.3L9 5.8h6l1.7 2.5H20v11H4v-11Z"/><circle cx="12" cy="13.5" r="3.3"/></symbol>' +
    '<symbol id="i-insta" viewBox="0 0 24 24"><rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4.8"/><circle cx="12" cy="12" r="3.9"/><circle cx="17.1" cy="6.9" r=".6"/></symbol>' +
    '<symbol id="i-tiktok" viewBox="0 0 24 24"><path d="M14.2 3.5v11.3a3.6 3.6 0 1 1-3.6-3.6"/><path d="M14.2 3.5c.4 2.6 2.2 4.4 5.1 4.6"/></symbol>' +
    '<symbol id="i-fb" viewBox="0 0 24 24"><path d="M14.6 21v-7.6h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H9v3h2.6V21"/></symbol>' +
    // símbolos do controle — separadores da faixa e marcadores
    '<symbol id="i-tri" viewBox="0 0 24 24"><path d="M12 4.6 20 18.4H4L12 4.6Z"/></symbol>' +
    '<symbol id="i-circ" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.4"/></symbol>' +
    '<symbol id="i-cross" viewBox="0 0 24 24"><path d="m5.6 5.6 12.8 12.8M18.4 5.6 5.6 18.4"/></symbol>' +
    '<symbol id="i-sq" viewBox="0 0 24 24"><rect x="5.2" y="5.2" width="13.6" height="13.6"/></symbol>' +
    // motion blur só na horizontal — o rastro de velocidade dos pôsteres
    '<filter id="fx-motion" x="-40%" y="-5%" width="180%" height="110%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="26 0"/></filter>' +
    '<filter id="fx-motion-soft" x="-20%" y="-5%" width="140%" height="110%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="14 0"/></filter>' +
    '</defs></svg>';

  var navLoja = [
    ['inicio', 'Início', 'index.html'],
    ['jogos', 'Jogos', U.colUrl('jogos')],
    ['seminovos', 'Seminovos', U.colUrl('seminovos')],
    ['ofertas', 'Ofertas', U.colUrl('ofertas')],
    ['acessorios', 'Acessórios', U.colUrl('acessorios')],
    ['todos', 'Tudo', U.colUrl('todos')]
  ];
  var navPlat = [['playstation', 'PlayStation', 'PS'], ['nintendo', 'Nintendo', 'NS'], ['xbox', 'Xbox', 'XB']];
  var helpLinks = [
    ['Garantia', '/pages/politica-de-garantia-game-house'],
    ['Trocas e devoluções', '/pages/politica-de-troca-e-devolucao'],
    ['Privacidade', '/pages/politica-de-privacidade']
  ];
  var whatsHello = U.whatsUrl('Olá, vim pelo site da Game House!');

  function sidebarHTML() {
    return '<div class="glass-panel" data-rib="31" aria-hidden="true"></div>' +
      '<div class="sidebar-head">' +
        '<a class="brand" href="index.html" aria-label="Game House BH — início"><img src="assets/img/logo-gamehouse.png" alt="Game House BH" width="466" height="373"></a>' +
        '<button class="icon-btn drawer-close" type="button" aria-label="Fechar menu" data-drawer-close>' + U.icon('close') + '</button>' +
      '</div>' +
      '<nav class="menu" aria-label="Loja"><p class="nav-label">Loja</p>' +
        navLoja.map(function (n, i) {
          return '<a class="menu-item" data-nav="' + n[0] + '" href="' + n[2] + '"><span class="menu-n">0' + (i + 1) + '</span><span>' + n[1] + '</span></a>';
        }).join('') +
      '</nav>' +
      '<nav class="menu" aria-label="Plataformas"><p class="nav-label">Plataformas</p>' +
        navPlat.map(function (n) {
          return '<a class="menu-item" data-nav="' + n[0] + '" href="' + U.colUrl(n[0]) + '">' + U.ptag(n[2]) + '<span>' + n[1] + '</span></a>';
        }).join('') +
      '</nav>' +
      '<nav class="menu menu-help" aria-label="Ajuda"><p class="nav-label">Ajuda</p>' +
        helpLinks.map(function (n) { return '<a class="menu-item" href="' + S.url + n[1] + '">' + n[0] + '</a>'; }).join('') +
      '</nav>' +
      '<div class="status-card" data-status>' +
        '<div class="status-top">' +
          '<img class="status-avatar" src="https://gamehousebh.com.br/cdn/shop/files/favicon_game_house_bh.png?width=96" alt="" width="40" height="40">' +
          '<span class="status-text"><strong>Game House BH</strong><span>Rua dos Tupis, 457 · Centro</span></span>' +
        '</div>' +
        '<p class="status-line"><span class="sign" data-status-sign>Seg–sáb</span><span data-status-label>8h às 18h</span></p>' +
        '<a class="btn btn-whats" href="' + whatsHello + '" target="_blank" rel="noopener">' + U.icon('chat') + 'Chamar no WhatsApp</a>' +
      '</div>';
  }

  function topbarHTML(q) {
    return '<button class="icon-btn menu-btn" type="button" aria-label="Abrir menu" aria-controls="sidebar" aria-expanded="false" data-drawer-open>' + U.icon('menu') + '</button>' +
      '<a class="topbar-logo" href="index.html" aria-label="Game House BH — início"><img src="assets/img/logo-gamehouse.png" alt="" width="466" height="373"></a>' +
      '<form class="search" action="colecao.html" method="get" role="search">' +
        U.icon('search') +
        '<input type="search" name="q" value="' + U.esc(q || '') + '" placeholder="Buscar jogos, consoles, controles…" aria-label="Buscar na loja" autocomplete="off" data-search>' +
        '<kbd aria-hidden="true">/</kbd>' +
      '</form>' +
      '<nav class="quick" aria-label="Estantes">' +
        [['playstation', 'PlayStation'], ['nintendo', 'Nintendo'], ['xbox', 'Xbox'], ['seminovos', 'Seminovos'], ['ofertas', 'Ofertas']]
          .map(function (c) { return '<a href="' + U.colUrl(c[0]) + '"' + (body.getAttribute('data-nav') === c[0] ? ' aria-current="page"' : '') + '>' + c[1] + '</a>'; }).join('') +
      '</nav>' +
      '<div class="top-actions">' +
        '<a class="icon-btn" href="' + S.url + '/account" aria-label="Minha conta">' + U.icon('user') + '</a>' +
        '<a class="icon-btn" href="' + S.url + '/cart" aria-label="Carrinho">' + U.icon('bag') + '</a>' +
      '</div>';
  }

  function footerHTML() {
    return '<div class="footer-grid">' +
        '<div class="footer-brand">' +
          '<img src="assets/img/logo-gamehouse.png" alt="Game House BH" width="466" height="373" loading="lazy">' +
          '<p>Consoles, jogos e acessórios, do lançamento ao retrô. Rua dos Tupis, 457, sala 1203, Centro, Belo Horizonte.</p>' +
          '<div class="socials">' +
            '<a class="icon-btn" href="https://www.instagram.com/gameshousebh/" target="_blank" rel="noopener" aria-label="Instagram">' + U.icon('insta') + '</a>' +
            '<a class="icon-btn" href="https://www.tiktok.com/@game.house.bh" target="_blank" rel="noopener" aria-label="TikTok">' + U.icon('tiktok') + '</a>' +
            '<a class="icon-btn" href="https://www.facebook.com/profile.php?id=61557473755004" target="_blank" rel="noopener" aria-label="Facebook">' + U.icon('fb') + '</a>' +
          '</div>' +
        '</div>' +
        '<nav aria-label="Categorias"><h3>Loja</h3>' +
          ['playstation', 'nintendo', 'xbox', 'jogos', 'acessorios', 'seminovos'].map(function (c) {
            return '<a href="' + U.colUrl(c) + '">' + GH.collections[c].t + '</a>';
          }).join('') +
        '</nav>' +
        '<nav aria-label="Institucional"><h3>Institucional</h3>' +
          helpLinks.map(function (n) { return '<a href="' + S.url + n[1] + '">' + n[0] + '</a>'; }).join('') +
          '<a href="' + S.url + '/account">Minha conta</a>' +
        '</nav>' +
        '<form class="news" method="post" action="' + S.url + '/contact#newsletter" accept-charset="UTF-8">' +
          '<h3>Novidades</h3>' +
          '<p>Entra na lista e fica por dentro das ofertas e das peças que chegam.</p>' +
          '<input type="hidden" name="form_type" value="customer"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="contact[tags]" value="newsletter">' +
          '<div class="news-field"><input type="email" name="contact[email]" placeholder="seu@email.com" aria-label="Seu e-mail" required autocomplete="email"><button class="btn btn-primary" type="submit">Assinar</button></div>' +
        '</form>' +
      '</div>' +
      '<div class="footer-bottom"><span>© 2026 Game House BH</span><span>PIX com 10% off · Cartão em até 12x sem juros · Entrega Full em BH e região</span></div>';
  }

  function railHTML() {
    var arrivals = U.pick(GH.sections.arrivals).map(function (p) {
      return '<li><a href="' + U.productUrl(p) + '">' +
        '<img class="av" src="' + U.cdn(p.imgs[0], 120) + '" alt="" loading="lazy" width="44" height="44">' +
        '<span class="av-text"><strong>' + U.esc(p.t) + '</strong><span>' + U.ptag(p.ptag) + U.esc(p.cond || p.plat) + ' · <b>' + U.money(p.price) + '</b></span></span>' +
      '</a></li>';
    }).join('');
    return '<div class="glass-panel" data-flip data-rib="31" aria-hidden="true"></div>' +
      '<section class="rail-block">' +
        '<header class="rail-head"><h2>Chegou na casa</h2><a href="' + U.colUrl('todos') + '">Ver tudo ' + U.icon('chev-r') + '</a></header>' +
        '<ul class="arrivals">' + arrivals + '</ul>' +
      '</section>' +
      '<section class="rail-block">' +
        '<header class="rail-head"><h2>Vantagens desbloqueadas</h2><span class="rail-count">' + GH.perks.length + '/' + GH.perks.length + '</span></header>' +
        '<ul class="achievements">' + U.perksHTML() + '</ul>' +
      '</section>' +
      '<section class="rail-block rail-social">' +
        '<p class="rail-social-title">Segue a casa</p>' +
        '<a href="https://www.instagram.com/gameshousebh/" target="_blank" rel="noopener">' + U.icon('insta') + '<span>@gameshousebh</span>' + U.icon('arrow', 'go') + '</a>' +
        '<a href="https://www.tiktok.com/@game.house.bh" target="_blank" rel="noopener">' + U.icon('tiktok') + '<span>@game.house.bh</span>' + U.icon('arrow', 'go') + '</a>' +
      '</section>';
  }

  U.perksHTML = function () {
    return GH.perks.map(function (x) {
      return '<li class="ach">' + U.badge(x.b) +
        '<span class="ach-text"><em>Desbloqueado</em><strong>' + U.esc(x.t) + '</strong><span>' + U.esc(x.d) + '</span></span></li>';
    }).join('');
  };

  U.setNav = function (key) {
    doc.querySelectorAll('.menu-item[data-nav]').forEach(function (a) {
      var on = a.getAttribute('data-nav') === key;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  };

  var params = new URLSearchParams(location.search);
  body.insertAdjacentHTML('afterbegin', SPRITE);
  var slot;
  if ((slot = doc.querySelector('[data-shell="sidebar"]'))) slot.innerHTML = sidebarHTML();
  if ((slot = doc.querySelector('[data-shell="topbar"]'))) slot.innerHTML = topbarHTML(params.get('q'));
  if ((slot = doc.querySelector('[data-shell="footer"]'))) slot.innerHTML = footerHTML();
  if ((slot = doc.querySelector('[data-shell="rail"]'))) slot.innerHTML = railHTML();
  U.setNav(body.getAttribute('data-nav') || '');

  /* ================= status da loja: seg–sáb, 8h–18h (Brasília) ================= */
  function storeStatus() {
    var parts = {};
    try {
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date()).forEach(function (x) { parts[x.type] = x.value; });
    } catch (err) { return null; }
    var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
    var mins = (parseInt(parts.hour, 10) % 24) * 60 + parseInt(parts.minute, 10);
    var workday = wd >= 1 && wd <= 6;
    if (workday && mins >= 480 && mins < 1080) {
      var left = 1080 - mins;
      return { open: true, sign: 'Aberto', label: left <= 60 ? 'fecha em ' + left + ' min' : 'até as 18h' };
    }
    var when = workday && mins < 480 ? 'hoje às 8h' : (wd === 6 ? 'segunda às 8h' : 'amanhã às 8h');
    return { open: false, sign: 'Fechado', label: 'abre ' + when };
  }
  function paintStatus() {
    var st = storeStatus();
    if (!st) return;
    doc.querySelectorAll('[data-status]').forEach(function (el) {
      el.classList.toggle('is-open', st.open);
      el.classList.toggle('is-closed', !st.open);
      var sign = el.querySelector('[data-status-sign]');
      var label = el.querySelector('[data-status-label]');
      if (sign) sign.textContent = st.sign;
      if (label) label.textContent = st.label;
    });
  }

  /* ================= comportamentos (rodam depois que a página renderiza) ================= */
  function bindArrows() {
    doc.querySelectorAll('[data-arrows]').forEach(function (wrap) {
      var sc = doc.getElementById(wrap.getAttribute('data-arrows'));
      if (!sc || wrap.dataset.bound) return;
      wrap.dataset.bound = '1';
      var btns = wrap.querySelectorAll('[data-dir]');
      var ticking = false;
      function update() {
        ticking = false;
        var max = sc.scrollWidth - sc.clientWidth - 2;
        btns[0].disabled = sc.scrollLeft <= 2;
        btns[1].disabled = sc.scrollLeft >= max;
      }
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          var dir = parseInt(b.getAttribute('data-dir'), 10);
          sc.scrollBy({ left: dir * sc.clientWidth * 0.85, behavior: U.reduce ? 'auto' : 'smooth' });
        });
      });
      sc.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      window.addEventListener('resize', update);
      window.addEventListener('load', update);
      update();
    });
  }

  function bindTilt() {
    if (!U.finePointer || U.reduce) return;
    doc.querySelectorAll('[data-tilt]').forEach(function (el) {
      var art = el.querySelector('.poster-art');
      if (!art) return;
      var raf = 0;
      el.addEventListener('pointermove', function (e) {
        var r = art.getBoundingClientRect();
        var x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        var y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          el.classList.add('is-tilting');
          el.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
          el.style.setProperty('--ry', ((x - 0.5) * 12).toFixed(2) + 'deg');
          el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
          el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        });
      });
      el.addEventListener('pointerleave', function () {
        cancelAnimationFrame(raf);
        el.classList.remove('is-tilting');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  function bindReveal() {
    var els = doc.querySelectorAll('[data-reveal]:not(.is-in)');
    if ('IntersectionObserver' in window && !U.reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
      els.forEach(function (el) { io.observe(el); });
    } else {
      els.forEach(function (el) { el.classList.add('is-in'); });
    }
  }
  /* profundidade: camadas .pl se movem conforme o --d de cada uma (texto atrás, recorte, texto na frente) */
  function bindParallax() {
    if (!U.finePointer || U.reduce) return;
    doc.querySelectorAll('[data-parallax]').forEach(function (box) {
      if (box.dataset.pxBound) return;
      box.dataset.pxBound = '1';
      var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
      function step() {
        cx += (tx - cx) * 0.09;
        cy += (ty - cy) * 0.09;
        box.style.setProperty('--mx', cx.toFixed(4));
        box.style.setProperty('--my', cy.toFixed(4));
        raf = (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) ? requestAnimationFrame(step) : 0;
      }
      box.addEventListener('pointermove', function (e) {
        var r = box.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
        if (!raf) raf = requestAnimationFrame(step);
      });
      box.addEventListener('pointerleave', function () {
        tx = 0; ty = 0;
        if (!raf) raf = requestAnimationFrame(step);
      });
    });
  }

  /* vidro canelado: cada faixa recebe seu índice; a refração é feita no CSS.
     Só anima o que está na tela. */
  var fluteIO = 'IntersectionObserver' in window && !U.reduce
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { en.target.classList.toggle('is-live', en.isIntersecting); });
      })
    : null;
  function buildFlutes() {
    doc.querySelectorAll('.flute:not([data-built])').forEach(function (el) {
      el.setAttribute('data-built', '');
      el.setAttribute('aria-hidden', 'true');
      var n = parseInt(el.getAttribute('data-n'), 10) || 14;
      el.style.setProperty('--n', n);
      var html = '';
      for (var i = 0; i < n; i++) {
        // deslocamento estático (para navegadores sem sin() no CSS)
        html += '<i style="--i:' + i + ';--o:' + (Math.sin(i * 0.78) * 5).toFixed(2) + '"></i>';
      }
      el.innerHTML = html;
      // vidro de verdade (WebGL); se não houver suporte, ficam as faixas em CSS
      if (window.GHGlass && window.GHGlass.attach(el)) return;
      if (fluteIO) fluteIO.observe(el);
    });
  }

  U.bindArrows = bindArrows;
  U.bindTilt = bindTilt;
  U.bindParallax = bindParallax;
  U.buildFlutes = buildFlutes;

  function bindDrawer() {
    var sidebar = doc.getElementById('sidebar');
    var openBtn = doc.querySelector('[data-drawer-open]');
    if (!sidebar || !openBtn) return;
    var mq = window.matchMedia('(max-width: 1023px)');
    function drawer(open) {
      body.classList.toggle('drawer-open', open);
      openBtn.setAttribute('aria-expanded', String(open));
      if (open) {
        var first = sidebar.querySelector('a, button');
        if (first) setTimeout(function () { first.focus(); }, 60);
      } else if (sidebar.contains(doc.activeElement)) {
        openBtn.focus();
      }
    }
    openBtn.addEventListener('click', function () { drawer(true); });
    doc.querySelectorAll('[data-drawer-close]').forEach(function (b) { b.addEventListener('click', function () { drawer(false); }); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && body.classList.contains('drawer-open')) drawer(false); });
    mq.addEventListener('change', function (e) { if (!e.matches) drawer(false); });
  }

  function bindGlobal() {
    // imagem quebrada vira bloco neutro
    doc.addEventListener('error', function (e) {
      var t = e.target;
      if (!t || t.tagName !== 'IMG') return;
      var box = t.closest('.card-media, .game, .tile, .poster-art, .deal-media, .casa-photo, .hero, .stage, .thumb');
      if (box) box.classList.add('img-failed');
      t.style.visibility = 'hidden';
    }, true);

    // "/" foca a busca
    var search = doc.querySelector('[data-search]');
    doc.addEventListener('keydown', function (e) {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || !search) return;
      var t = e.target;
      if (t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]')) return;
      e.preventDefault();
      search.focus();
    });

    // borda do topo ao rolar
    var topbar = doc.querySelector('.topbar');
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return;
      tick = true;
      requestAnimationFrame(function () {
        tick = false;
        if (topbar) topbar.classList.toggle('is-stuck', window.scrollY > 8);
      });
    }, { passive: true });
  }

  bindGlobal();
  bindDrawer();
  paintStatus();
  setInterval(paintStatus, 60000);
  doc.addEventListener('DOMContentLoaded', function () {
    paintStatus();
    buildFlutes();
    bindArrows();
    bindTilt();
    bindParallax();
    bindReveal();
  });
})();
