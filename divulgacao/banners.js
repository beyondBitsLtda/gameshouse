/* Game House BH — banners de divulgação
   Cada item descreve as camadas (fundo → palavra atrás → produto → palavra na frente)
   e o bloco de texto. banner.html?b=<id> monta um banner no tamanho exato. */
(function () {
  'use strict';
  var GH = window.GH, U = window.GHU;
  var CUT = '../assets/img/cut/', IMG = 'img/';
  var WA = '(31) 98214-0981';
  var SITE = 'gamehousebh.com.br';

  var BANNERS = [
    /* ================= FEED 4:5 ================= */
    { id: 'feed-gta-vi', fmt: 'feed', group: 'Feed 1080×1350', theme: 'dark', label: 'GTA VI',
      bg: 'linear-gradient(180deg, #4E3F8E 0%, #7A62B4 22%, #8E6CC0 30%)',
      scene: { name: 'gta', op: '57% 0%', inset: '24% 0 0 0' },
      back: { t: 'VICE CITY', s: 'left:5cqw;top:9.5cqh;font-size:15.4cqw;color:var(--amber);text-shadow:0 14px 50px rgba(60,10,90,.35)' },
      info: { pill: 'Lançamento', plat: 'PS5 · Xbox Series', logo: 'gta-logo.png',
        copy: 'Data oficial da Rockstar: 19/11/2026. Estoque e reserva? Chama no Whats.',
        cta: 'Chama no Whats', icon: 'chat', sub: WA } },

    { id: 'feed-god-of-war', fmt: 'feed', group: 'Feed 1080×1350', theme: 'light', label: 'God of War Ragnarök',
      scene: { name: 'gow', op: '61% 30%' },
      back: { t: 'RAGNARÖK', s: 'left:50%;top:10cqh;transform:translateX(-50%);font-size:16cqw;color:#1C1222' },
      info: { pill: 'Ação', pillCls: 'pill-ink', plat: 'PS4 · PS5', logo: 'gow-logo.png', logoCls: 'gow',
        copy: 'Kratos e Atreus contra o fim dos tempos nórdicos. Confere a mídia física na estante.',
        cta: 'Consulte no Whats', icon: 'chat', sub: WA } },

    { id: 'feed-resident-evil', fmt: 'feed', group: 'Feed 1080×1350', theme: 'dark', label: 'Resident Evil Requiem',
      flute: { n: 14, gx: '66%', gy: '40%' },
      back: { t: 'REQUIEM', s: 'left:5cqw;top:10cqh;font-size:21cqw;color:var(--text)' },
      cut: { src: CUT + 're9.png', s: 'right:8cqw;top:25cqh;height:37cqh;transform:perspective(1400px) rotateY(-24deg) rotateZ(3deg);border-radius:4px;filter:drop-shadow(-30px 44px 50px rgba(0,0,0,.7))', ghost: 'right:26cqw;top:25cqh;height:37cqh;transform:perspective(1400px) rotateY(-24deg) rotateZ(3deg)' },
      front: { t: 'SURVIVAL HORROR', s: 'left:5cqw;top:calc(10cqh + 21cqw * .86);font-size:9cqw;color:var(--amber)' },
      info: { pill: 'Lançamento', plat: 'PS5 · Mídia física', name: 'Resident Evil Requiem',
        price: 'R$ 378,00', inst: 'ou R$ 420,00 em até 12x de R$ 35,00 sem juros',
        cta: 'Compre no site', icon: 'arrow', sub: SITE } },

    { id: 'feed-ps5-pro', fmt: 'feed', group: 'Feed 1080×1350', theme: 'dark', label: 'PS5 Pro',
      flute: { cls: 'flute--plat', n: 16, gx: '64%', gy: '42%', c: 'var(--ps)' },
      back: { t: 'PRO', s: 'left:4cqw;top:8cqh;font-size:46cqw;color:var(--text)' },
      cut: { src: IMG + 'ps5pro.png', s: 'right:7cqw;top:8cqh;height:49cqh;transform:rotate(-5deg);filter:drop-shadow(-24px 40px 46px rgba(0,0,0,.7))', ghost: 'right:23cqw;top:8cqh;height:49cqh;transform:rotate(-5deg)' },
      front: { t: '2TB', s: 'left:5cqw;top:calc(8cqh + 46cqw * .8);font-size:20cqw;color:var(--amber)' },
      info: { pill: 'Console', plat: 'PS5 Pro · Digital', name: 'PlayStation 5 Pro 2TB',
        was: 'R$ 9.999,00', price: 'R$ 7.739,10', off: '-14%', inst: 'ou R$ 8.599,00 em até 12x de R$ 716,58 sem juros',
        cta: 'Compre no site', icon: 'arrow', sub: SITE } },

    { id: 'feed-switch-2', fmt: 'feed', group: 'Feed 1080×1350', theme: 'dark', label: 'Switch 2 + Mario Kart',
      flute: { cls: 'flute--plat', n: 14, gx: '62%', gy: '44%', c: 'var(--nin)' },
      back: { t: 'SWITCH 2', s: 'left:5cqw;top:9cqh;font-size:17cqw;color:var(--text)' },
      cut: { src: CUT + 'sw2mk.png', s: 'right:6cqw;top:21cqh;width:54cqw;transform:perspective(1200px) rotateY(-18deg) rotateZ(4deg);filter:drop-shadow(-24px 40px 46px rgba(0,0,0,.7))', ghost: 'right:22cqw;top:21cqh;width:54cqw;transform:perspective(1200px) rotateY(-18deg) rotateZ(4deg)' },
      front: { t: 'KART', s: 'left:5cqw;top:45cqh;font-size:18cqw;color:var(--amber)' },
      info: { pill: 'Importado', pillCls: 'pill-violet', plat: 'Switch 2 · Bundle', name: 'Switch 2 + Mario Kart World',
        was: 'R$ 5.999,00', price: 'R$ 4.499,10', off: '-17%', inst: 'ou R$ 4.999,00 em até 12x de R$ 416,58 sem juros',
        cta: 'Compre no site', icon: 'arrow', sub: SITE } },

    { id: 'feed-dualsense-edge', fmt: 'feed', group: 'Feed 1080×1350', theme: 'dark', label: 'DualSense Edge',
      flute: { n: 16, gx: '60%', gy: '42%' },
      back: { t: 'EDGE', s: 'left:4cqw;top:8cqh;font-size:36cqw;color:var(--text)' },
      cut: { src: CUT + 'edge.png', s: 'right:2cqw;top:23cqh;width:80cqw;transform:perspective(1200px) rotateX(16deg) rotateZ(-8deg);filter:drop-shadow(0 44px 44px rgba(0,0,0,.75))', ghost: 'right:18cqw;top:23cqh;width:80cqw;transform:perspective(1200px) rotateX(16deg) rotateZ(-8deg)' },
      front: { t: 'MIDNIGHT', s: 'left:5cqw;top:41cqh;font-size:13cqw;color:var(--amber)' },
      info: { pill: 'Controle', pillCls: 'pill-violet', plat: 'DualSense Edge · PS5', name: 'DualSense Edge — Midnight Black',
        price: 'R$ 1.304,10', inst: 'ou R$ 1.449,00 em até 12x de R$ 120,75 sem juros',
        cta: 'Compre no site', icon: 'arrow', sub: SITE } },

    { id: 'feed-mortal-kombat', fmt: 'feed', group: 'Feed 1080×1350', theme: 'light', label: 'Mortal Kombat 1',
      bg: '#F1F0EE', scene: { name: 'mk1', op: '50% 30%', inset: '19% 0 0 0' },
      back: { t: 'KOMBAT', s: 'left:50%;top:12.5cqh;transform:translateX(-50%);font-size:21cqw;color:#1C1222' },
      info: { pill: 'Na estante', pillCls: 'pill-ink', plat: 'Nintendo Switch', name: 'Mortal Kombat 1',
        copy: 'Pede as fotos da unidade no Whats antes de levar.',
        cta: 'Chama no Whats', icon: 'chat', sub: WA } },

    { id: 'feed-silent-hill-2', fmt: 'feed', group: 'Feed 1080×1350', theme: 'light', label: 'Silent Hill 2',
      scene: { name: 'sh2', op: '50% 34%' },
      back: { t: 'SILENT HILL', s: 'left:50%;top:9cqh;transform:translateX(-50%);font-size:13.4cqw;color:#2A1E24' },
      info: { pill: 'Terror', pillCls: 'pill-ink', plat: 'PS5 · Remake', name: 'Silent Hill 2',
        copy: 'A neblina voltou. Pra jogar com a luz apagada.',
        cta: 'Consulte no Whats', icon: 'chat', sub: WA } },

    /* ================= STORIES 9:16 ================= */
    { id: 'story-gta-vi', fmt: 'story', group: 'Stories 1080×1920', theme: 'dark', label: 'GTA VI',
      bg: 'linear-gradient(180deg, #4E3F8E 0%, #7A62B4 20%, #8E6CC0 30%)',
      scene: { name: 'gta', op: '56% 0%', inset: '27% 0 0 0' },
      back: { t: 'VICE<br>CITY', s: 'left:6cqw;top:12cqh;font-size:28cqw;line-height:.8;color:var(--amber);text-shadow:0 14px 50px rgba(60,10,90,.35)' },
      info: { pill: 'Lançamento', plat: 'PS5 · Xbox Series', logo: 'gta-logo.png',
        copy: 'Data oficial da Rockstar: 19/11/2026. Estoque e reserva? Chama no Whats.',
        cta: 'Chama no Whats', icon: 'chat', sub: WA } },

    { id: 'story-ps5-pro', fmt: 'story', group: 'Stories 1080×1920', theme: 'dark', label: 'PS5 Pro',
      flute: { cls: 'flute--plat', n: 14, gx: '62%', gy: '36%', c: 'var(--ps)' },
      back: { t: 'PRO', s: 'left:4cqw;top:11cqh;font-size:50cqw;color:var(--text)' },
      cut: { src: IMG + 'ps5pro.png', s: 'right:10cqw;top:15cqh;height:48cqh;transform:rotate(-5deg);filter:drop-shadow(-24px 40px 46px rgba(0,0,0,.7))', ghost: 'right:28cqw;top:15cqh;height:48cqh;transform:rotate(-5deg)' },
      front: { t: '2TB', s: 'left:5cqw;top:calc(11cqh + 50cqw * .8);font-size:22cqw;color:var(--amber)' },
      info: { pill: 'Console', plat: 'PS5 Pro · Digital', name: 'PlayStation 5 Pro 2TB',
        was: 'R$ 9.999,00', price: 'R$ 7.739,10', off: '-14%', inst: 'ou R$ 8.599,00 em até 12x de R$ 716,58 sem juros',
        cta: 'Compre no site', icon: 'arrow', sub: SITE } },

    { id: 'story-resident-evil', fmt: 'story', group: 'Stories 1080×1920', theme: 'dark', label: 'Resident Evil Requiem',
      flute: { n: 14, gx: '62%', gy: '38%' },
      back: { t: 'REQUIEM', s: 'left:5cqw;top:11cqh;font-size:21cqw;color:var(--text)' },
      cut: { src: CUT + 're9.png', s: 'right:9cqw;top:25cqh;height:36cqh;transform:perspective(1400px) rotateY(-24deg) rotateZ(3deg);border-radius:4px;filter:drop-shadow(-30px 44px 50px rgba(0,0,0,.7))', ghost: 'right:28cqw;top:25cqh;height:36cqh;transform:perspective(1400px) rotateY(-24deg) rotateZ(3deg)' },
      front: { t: 'SURVIVAL HORROR', s: 'left:5cqw;top:calc(11cqh + 21cqw * .86);font-size:9cqw;color:var(--amber)' },
      info: { pill: 'Lançamento', plat: 'PS5 · Mídia física', name: 'Resident Evil Requiem',
        price: 'R$ 378,00', inst: 'ou R$ 420,00 em até 12x de R$ 35,00 sem juros',
        cta: 'Compre no site', icon: 'arrow', sub: SITE } },

    { id: 'story-switch-2', fmt: 'story', group: 'Stories 1080×1920', theme: 'dark', label: 'Switch 2 + Mario Kart',
      flute: { cls: 'flute--plat', n: 14, gx: '58%', gy: '40%', c: 'var(--nin)' },
      back: { t: 'SWITCH<br>2', s: 'left:5cqw;top:11cqh;font-size:24cqw;line-height:.82;color:var(--text)' },
      cut: { src: CUT + 'sw2mk.png', s: 'right:6cqw;top:27cqh;width:72cqw;transform:perspective(1200px) rotateY(-18deg) rotateZ(4deg);filter:drop-shadow(-24px 40px 46px rgba(0,0,0,.7))', ghost: 'right:24cqw;top:27cqh;width:72cqw;transform:perspective(1200px) rotateY(-18deg) rotateZ(4deg)' },
      front: { t: 'KART', s: 'left:5cqw;top:50cqh;font-size:22cqw;color:var(--amber)' },
      info: { pill: 'Importado', pillCls: 'pill-violet', plat: 'Switch 2 · Bundle', name: 'Switch 2 + Mario Kart World',
        was: 'R$ 5.999,00', price: 'R$ 4.499,10', off: '-17%', inst: 'ou R$ 4.999,00 em até 12x de R$ 416,58 sem juros',
        cta: 'Compre no site', icon: 'arrow', sub: SITE } },

    /* ================= CAPA 16:9 ================= */
    { id: 'capa-consoles', fmt: 'wide', group: 'Capa 1920×1080', theme: 'dark', label: 'Consoles',
      flute: { n: 22, gx: '62%', gy: '46%' },
      back: { t: 'CONSOLES', s: 'left:4cqw;top:12cqh;font-size:15cqw;color:var(--text)' },
      cuts: [
        { src: IMG + 'ps5pro.png', s: 'left:46cqw;top:9cqh;height:74cqh;transform:rotate(-4deg);filter:drop-shadow(-24px 40px 46px rgba(0,0,0,.7))', ghost: 'left:39cqw;top:9cqh;height:74cqh;transform:rotate(-4deg)' },
        { src: CUT + 'sw2mk.png', s: 'left:60cqw;top:22cqh;width:20cqw;transform:perspective(1200px) rotateY(-18deg) rotateZ(5deg);filter:drop-shadow(-20px 36px 40px rgba(0,0,0,.7))' },
        { src: CUT + 'edge.png', s: 'left:33cqw;top:52cqh;width:23cqw;transform:perspective(1200px) rotateX(16deg) rotateZ(-9deg);filter:drop-shadow(0 30px 34px rgba(0,0,0,.75))' }
      ],
      front: { t: 'NA ESTANTE', s: 'left:4cqw;top:calc(12cqh + 15cqw * .84);font-size:6.6cqw;color:var(--amber)' },
      info: { pill: 'Consoles', plat: 'Novo e seminovo', name: 'Do PS1 ao PS5',
        copy: 'PIX com 10% off, 12x sem juros e Entrega Full em BH.',
        cta: 'Ver consoles', icon: 'arrow', sub: SITE, w: '600px' },
      lineup: [['PS5 Pro 2TB', 'ps5pro'], ['Switch 2 + Mario Kart', 'sw2mk'], ['DualSense Edge', 'edge']] },

    { id: 'capa-seminovos', fmt: 'wide', group: 'Capa 1920×1080', theme: 'dark', label: 'Seminovos',
      flute: { cls: 'flute--amber', n: 22, gx: '68%', gy: '42%' },
      back: { t: 'SEMINOVO', s: 'left:4cqw;top:11cqh;font-size:14cqw;color:var(--text)' },
      snaps: [['deck', 'left:44cqw;top:22cqh;transform:rotate(-6deg)'], ['ps1', 'left:61cqw;top:15cqh;transform:rotate(4deg)'], ['3ds', 'left:78cqw;top:25cqh;transform:rotate(-3deg)']],
      front: { t: 'COM FOTO DA LOJA', s: 'left:4cqw;top:calc(11cqh + 14cqw * .84);font-size:5.6cqw;color:var(--amber)' },
      info: { pill: 'Seminovo', plat: 'Garimpo da casa', name: 'Peças únicas, revisadas na loja',
        copy: 'Quando aparece “Foto da loja”, a foto foi tirada aqui, na nossa vitrine.',
        cta: 'Ver seminovos', icon: 'arrow', sub: SITE, w: '640px' } }
  ];
  window.GH_BANNERS = BANNERS;

  /* ---------- montagem ---------- */
  function esc(s) { return U ? U.esc(s) : String(s); }
  function icon(id) { return '<svg aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }

  function layers(b) {
    var h = '';
    if (b.flute) {
      h += '<div class="flute ' + (b.flute.cls || '') + '" data-n="' + b.flute.n + '" style="--gx:' + b.flute.gx + ';--gy:' + b.flute.gy +
        (b.flute.c ? ';--c:' + b.flute.c : '') + ';--ph:' + (b.flute.ph || 0.15) + '"></div>';
    }
    if (b.scene) {
      h += '<div class="sc" style="--op:' + b.scene.op + (b.scene.inset ? ';inset:' + b.scene.inset : '') + '"><img src="' + IMG + b.scene.name + '-bg.jpg" alt=""></div>';
    }
    if (b.back) h += '<p class="t t-back" style="' + b.back.s + '">' + b.back.t + '</p>';
    if (b.scene) {
      h += '<div class="sc sc-front" style="--op:' + b.scene.op + (b.scene.inset ? ';inset:' + b.scene.inset : '') + '"><img src="' + IMG + b.scene.name + '-fg.png" alt=""></div>';
    }
    var cuts = b.cuts || (b.cut ? [b.cut] : []);
    cuts.forEach(function (c) {
      if (c.ghost) h += '<img class="cut-ghost" src="' + c.src + '" alt="" style="' + c.ghost + '">';
    });
    cuts.forEach(function (c) { h += '<img class="cut" src="' + c.src + '" alt="" style="' + c.s + '">'; });
    (b.snaps || []).forEach(function (sn) {
      var p = U.byId[sn[0]];
      h += '<div class="snap" style="' + sn[1] + '"><img src="' + U.cdn(p.imgs[0], 700) + '" alt=""><span class="flag flag-photo">' + icon('camera') + 'Foto da loja</span>' +
        '<b>' + esc(p.t) + '</b><span class="price">' + U.money(U.pix(p)) + ' no PIX</span></div>';
    });
    if (b.front) h += '<p class="t t-front" style="' + b.front.s + '">' + b.front.t + '</p>';
    return h;
  }

  function info(b) {
    var i = b.info;
    return '<div class="bn-info"' + (i.w ? ' style="width:' + i.w + '"' : '') + '>' +
      '<p class="eyebrow"><span class="pill ' + (i.pillCls || '') + '">' + esc(i.pill) + '</span><span>' + esc(i.plat) + '</span></p>' +
      (i.logo ? '<img class="bn-logo ' + (i.logoCls || '') + '" src="' + IMG + i.logo + '" alt="">' : '') +
      (i.name ? '<p class="bn-name">' + esc(i.name) + '</p>' : '') +
      (i.copy ? '<p class="bn-copy">' + esc(i.copy) + '</p>' : '') +
      (i.price ? '<div class="bn-price">' + (i.was ? '<s>' + esc(i.was) + '</s>' : '') + '<strong>' + esc(i.price) + '</strong><em>no PIX</em>' +
        (i.off ? '<span class="off">' + esc(i.off) + '</span>' : '') + '</div>' : '') +
      (i.inst ? '<p class="bn-inst">' + esc(i.inst) + '</p>' : '') +
      '<div class="bn-cta"><b>' + (i.icon === 'chat' ? icon('chat') : '') + esc(i.cta) + (i.icon === 'arrow' ? icon('arrow') : '') + '</b><span>' + esc(i.sub) + '</span></div>' +
    '</div>';
  }

  function lineup(b) {
    if (!b.lineup) return '';
    return '<ul class="lineup">' + b.lineup.map(function (l) {
      var p = U.byId[l[1]];
      return '<li><span>' + esc(l[0]) + '</span><b>' + U.money(U.pix(p)) + '</b></li>';
    }).join('') + '<li><span>Preços no PIX · 12x sem juros no cartão</span></li></ul>';
  }

  function chrome(b) {
    return '<div class="veil-top"></div><div class="veil"></div>' +
      '<div class="bn-top"><img src="../assets/img/logo-gamehouse.png" alt="Game House BH">' +
        '<span class="mid">Loja de games · Belo Horizonte</span><span class="end">@gameshousebh</span></div>' +
      '<div class="bn-foot"><ul>' +
        '<li><span class="badge"><span>10%</span></span>OFF no PIX</li>' +
        '<li><span class="badge"><span>12×</span></span>sem juros</li>' +
        '<li><span class="badge"><span>BH</span></span>Entrega Full</li>' +
      '</ul><p class="addr">Rua dos Tupis, 457 · Centro BH<br>' + WA + '</p></div>';
  }

  window.GH_renderBanner = function (el, id) {
    var b = BANNERS.filter(function (x) { return x.id === id; })[0] || BANNERS[0];
    el.className = 'poster f-' + b.fmt;
    el.setAttribute('data-theme', b.theme);
    if (b.bg) el.style.background = b.bg;
    el.innerHTML = layers(b) + chrome(b) + info(b) + lineup(b);
    document.title = b.label + ' — banner Game House BH';
    return b;
  };
})();
