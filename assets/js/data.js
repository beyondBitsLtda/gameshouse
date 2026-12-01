/*
 * Game House BH — dados da vitrine (protótipo)
 * Fonte: gamehousebh.com.br (Shopify), coletado em 30/11/2026.
 * - Preços, fotos e IDs de variante (v) vêm da própria loja.
 * - "v" alimenta o checkout real: https://gamehousebh.com.br/cart/{v}:1
 * - Em produção (tema Shopify), tudo isto vem ao vivo do Liquid.
 *
 * ptag: PS | NS | XB | PC | MULTI      type: console | jogo | acessorio
 * photo: "studio" = catálogo em fundo branco · "loja" = foto na vitrine · "ilustrativa"
 */
window.GH = {
  store: {
    url: "https://gamehousebh.com.br",
    cdn: "https://cdn.shopify.com/s/files/1/0989/3242/5026/files/",
    steam: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/",
    whats: "5531982140981",
    whatsLabel: "(31) 98214-0981",
    email: "gameshousebh1@gmail.com",
    pixOff: 0.10,
    parcelas: 12,
    freteGratis: 350
  },

  products: [
    { id: "ps5std", v: "52830121001282", h: "console-playstation-5-standard-1tb-sony", t: "PlayStation 5 Standard 1TB", plat: "PS5", ptag: "PS", type: "console", cols: ["playstation"], price: 5299, was: 5499, photo: "studio",
      imgs: ["D_NQ_NP_2X_840337-MLA91948625687_092025-F.webp?v=1775061694", "D_NQ_NP_2X_931600-MLA108889370620_032026-F.webp?v=1775061699"],
      hl: ["Versão Standard, com leitor de disco", "1TB de armazenamento"] },
    { id: "ps5bundle", v: "52129984414018", h: "console-playstation%C2%AE5-1tb-slim-disk-pacote-astro-bot-e-gran-turismo-7-branco", t: "PS5 Slim 1TB + Astro Bot e Gran Turismo 7", plat: "PS5", ptag: "PS", type: "console", cols: ["playstation"], price: 5699, was: 5999, photo: "studio",
      imgs: ["playstation_5_fisico.webp?v=1772804320", "ps5_com_2_jogos.webp?v=1772804337"],
      hl: ["Modelo Slim com leitor de disco", "1TB de armazenamento", "Pacote com Astro Bot e Gran Turismo 7", "Cor branca"] },
    { id: "ps5pro", v: "52952848826690", h: "sony-playstation-5-pro-cfi-7014-2tb-digital-cor-branco", t: "PlayStation 5 Pro 2TB Digital", plat: "PS5", ptag: "PS", type: "console", cols: ["playstation"], price: 8599, was: 9999, photo: "studio",
      imgs: ["D_NQ_NP_2X_979570-MLA79964264587_102024-F.webp?v=1776875511", "D_NQ_NP_2X_941010-MLA79714213722_102024-F.webp?v=1776875517"],
      hl: ["Modelo CFI-7014", "2TB de armazenamento", "Edição digital, sem leitor de disco", "Cor branca"] },
    { id: "sw2", v: "52127707922754", h: "console-nintendo-switch-2-edicao-uk-tomada-com-adaptador-nacional", t: "Nintendo Switch 2 — edição UK com adaptador", plat: "Switch 2", ptag: "NS", type: "console", cols: ["nintendo"], price: 4799, photo: "studio",
      imgs: ["NINTENDO_SWITCH_2_SEM_JOGO.webp?v=1772745614", "D_NQ_NP_2X_626521-MLA83975543181_042025-F.webp?v=1772745735"],
      hl: ["Edição do Reino Unido", "Acompanha adaptador para a tomada brasileira"] },
    { id: "sw2mk", cut: "sw2mk.png", word: "KART", front: "Switch 2", v: "52814340882754", h: "nintendo-switch%E2%84%A2-2-mario-kart-world-bundle-modelo-importado", t: "Switch 2 + Mario Kart World", plat: "Switch 2", ptag: "NS", type: "console", cols: ["nintendo"], cond: "Importado", price: 4999, was: 5999, photo: "studio",
      imgs: ["71z-2awg0sL._AC_SX679.jpg?v=1774617577", "615ir3fm25L._AC_SX679.jpg?v=1774617582"],
      hl: ["Bundle com Mario Kart World", "Modelo importado"] },
    { id: "ps5fat", v: "54965840675138", h: "playstation-5-fat-825gb-midia-fisica-semi-novo", t: "PlayStation 5 Fat 825GB mídia física", plat: "PS5", ptag: "PS", type: "console", cols: ["playstation"], cond: "Seminovo", price: 4399, was: 4699, photo: "loja",
      imgs: ["BD82A7A6-5060-412F-A094-C45A49EE2359.jpg?v=1783530433", "840737BC-EA9F-4286-9F79-1E065BA8CC85.jpg?v=1783530433"],
      hl: ["Modelo Fat, a primeira versão do PS5", "825GB de armazenamento", "Com leitor de disco"] },
    { id: "re9", cut: "re9.png", word: "REQUIEM", front: "PS5", v: "52940592677186", h: "resident-evil-requiem-ps5-fisico-playstation-5", t: "Resident Evil Requiem", plat: "PS5", ptag: "PS", type: "jogo", cols: ["playstation", "jogos"], price: 420, photo: "studio",
      imgs: ["D_NQ_NP_2X_659174-MLA103494123100_012026-F.webp?v=1776522599", "D_NQ_NP_2X_781655-MLA103494182622_012026-F.webp?v=1776522626"],
      art: { steam: 3764200, file: "library_hero.jpg", pos: "56% 40%" },
      hl: ["Mídia física", "Para PlayStation 5"] },

    { id: "witcher", v: "54485703164226", h: "witcher-3-wild-hunt-complete-edition-nintendo-switch-seminovo", t: "The Witcher 3: Wild Hunt — Complete Edition", plat: "Switch", ptag: "NS", type: "jogo", cols: ["nintendo", "jogos"], cond: "Seminovo", price: 259, photo: "loja",
      imgs: ["E728C401-70C1-4A15-A71A-EC251189A20C.jpg?v=1780428085", "95CD74E7-C344-4764-8A4C-3E571F382670.jpg?v=1780428085"],
      art: { steam: 292030, file: "library_hero.jpg", pos: "72% 30%" },
      hl: ["Complete Edition", "Mídia física para Nintendo Switch"] },
    { id: "sotc", v: "54985130737986", h: "jogo-shadow-of-the-colossus-ps2-seminovo", t: "Shadow of the Colossus", plat: "PS2", ptag: "PS", type: "jogo", cols: ["playstation", "jogos"], cond: "Seminovo", price: 319, photo: "loja",
      imgs: ["IMG-4017.heic?v=1784047814", "IMG-4018.heic?v=1784047814"],
      hl: ["Mídia física para PlayStation 2"] },
    { id: "thpg", v: "54985132212546", h: "tony-hawks-proving-ground-ps2-seminovo", t: "Tony Hawk's Proving Ground", plat: "PS2", ptag: "PS", type: "jogo", cols: ["playstation", "jogos"], cond: "Seminovo", price: 199, photo: "loja",
      imgs: ["IMG-4019.heic?v=1784047814", "IMG-4020.heic?v=1784047814"],
      hl: ["Mídia física para PlayStation 2"] },
    { id: "pes09", v: "54985129623874", h: "jogo-pro-evolution-soccer-2009-pes-09-ps2-seminovo", t: "Pro Evolution Soccer 2009", plat: "PS2", ptag: "PS", type: "jogo", cols: ["playstation", "jogos"], cond: "Seminovo", price: 319, photo: "loja",
      imgs: ["IMG-4014.heic?v=1784047814", "IMG-4015.heic?v=1784047814"],
      hl: ["Mídia física para PlayStation 2"] },
    { id: "smug", v: "54985128247618", h: "jogo-smugglers-run-ps2-semi-novo", t: "Smuggler's Run", plat: "PS2", ptag: "PS", type: "jogo", cols: ["playstation", "jogos"], cond: "Seminovo", price: 139, photo: "loja",
      imgs: ["IMG-4012.heic?v=1784047814", "IMG-4013.heic?v=1784047814"],
      hl: ["Mídia física para PlayStation 2"] },
    { id: "fifa18", v: "52829692297538", h: "fifa-18-standard-edition-semi-novo", t: "FIFA 18 Standard Edition", plat: "", ptag: "", type: "jogo", cols: ["jogos"], cond: "Seminovo", price: 110, was: 150, photo: "loja",
      imgs: ["5B58E538-DCB1-4DD0-873B-35174109868D.jpg?v=1775050367", "E50C7863-2BA5-4E33-B899-25E81B656C12.jpg?v=1775050376"],
      hl: ["Standard Edition", "Mídia física"] },
    { id: "fifa16", v: "52830716920130", h: "jogo-ps4-fifa-16-seminovo", t: "FIFA 16", plat: "PS4", ptag: "PS", type: "jogo", cols: ["playstation", "jogos"], cond: "Seminovo", price: 90, photo: "loja",
      imgs: ["372BEF31-5C46-43D3-A79B-AB28C3F5FD94.jpg?v=1775077616", "328C3875-EA62-4BE6-86DB-A2C4DA42DB8B.jpg?v=1775077623"],
      hl: ["Mídia física para PlayStation 4"] },
    { id: "gow3", v: "52978261983554", h: "jogo-god-of-war-iii-ps3-seminovo", t: "God of War III", plat: "PS3", ptag: "PS", type: "jogo", cols: ["playstation", "jogos"], cond: "Seminovo", price: 0, soldout: true, photo: "loja",
      imgs: ["5A574D01-86FE-4740-A49C-40410068DBB6.jpg?v=1777396290"],
      hl: ["Mídia física para PlayStation 3"] },

    { id: "edge", cut: "edge.png", word: "EDGE", front: "Midnight", v: "52929314521410", h: "controle-sem-fio-dualsense-edge-midnight-black-ps5", t: "DualSense Edge — Midnight Black", plat: "PS5", ptag: "PS", type: "acessorio", cols: ["playstation", "acessorios"], price: 1449, photo: "studio",
      imgs: ["D_NQ_NP_2X_960092-MLA99984773865_112025-F.webp?v=1776279210", "D_NQ_NP_2X_967873-MLA91558374408_092025-F.webp?v=1776279210"],
      hl: ["Controle sem fio", "Cor Midnight Black", "Para PlayStation 5"] },
    { id: "cronus", cut: "cronus.png", word: "ZEN", front: "Cronus", v: "52978311987522", h: "cronus-zen-adaptador-p-ps5-ps4-ps3-xbox-one-x-s-pc", t: "Cronus Zen — PS5, PS4, Xbox e PC", plat: "Multi", ptag: "MULTI", type: "acessorio", cols: ["acessorios"], price: 1499, was: 1999, photo: "studio",
      imgs: ["D_NQ_NP_2X_678583-MLA108555468555_032026-F.webp?v=1777396492", "D_NQ_NP_2X_762576-MLA108556692561_032026-F.webp?v=1777396514"],
      hl: ["Adaptador de controle", "Compatível com PS5, PS4, PS3, Xbox One, Xbox Series X|S e PC"] },
    { id: "8bitdo", cut: "8bitdo.png", word: "8BITDO", front: "Ultimate", v: "52929367015746", h: "controle-sem-fio-8bitdo-ultimate-2-wireless-com-dock-cor-preto-novo-com-caixa-aberta", t: "8BitDo Ultimate 2 Wireless com dock", plat: "Controle", ptag: "", type: "acessorio", cols: ["acessorios"], cond: "Caixa aberta", price: 389, photo: "studio",
      imgs: ["D_NQ_NP_2X_762111-MLA99948372193_112025-F.webp?v=1776281001", "D_NQ_NP_2X_781772-MLA91573459526_092025-F.webp?v=1776281004"],
      hl: ["Controle sem fio", "Acompanha dock", "Cor preta", "Novo, com caixa aberta"] },
    { id: "procon", cut: "procon.png", word: "PRO", front: "Controller", v: "52811304796482", h: "controle-pro-nintendo-switch-pro-controller-preto", t: "Pro Controller — Nintendo Switch", plat: "Switch", ptag: "NS", type: "acessorio", cols: ["nintendo", "acessorios"], price: 499, photo: "studio",
      imgs: ["D_NQ_NP_2X_901414-MLA99504976988_112025-F.webp?v=1774530547", "D_NQ_NP_2X_993926-MLU77883182049_072024-F.webp?v=1774530555"],
      hl: ["Pro Controller para Nintendo Switch", "Cor preta"] },
    { id: "disco", v: "52978275156290", h: "unidade-de-disco-playstation-5-slim-cor-branco", t: "Leitor de disco para PS5 Slim", plat: "PS5", ptag: "PS", type: "acessorio", cols: ["playstation", "acessorios"], price: 799, was: 899, photo: "studio",
      imgs: ["D_NQ_NP_2X_668724-MLA100007892529_122025-F.webp?v=1777396277", "D_NQ_NP_2X_990488-MLU75133463573_032024-F.webp?v=1777396303"],
      hl: ["Unidade de disco para PS5 Slim", "Cor branca"] },

    { id: "deck", v: "54985109635394", h: "steam-deck-seminovo", t: "Steam Deck 1TB LCD", plat: "PC portátil", ptag: "PC", type: "console", cols: [], cond: "Seminovo", price: 4199, was: 4599, photo: "loja",
      imgs: ["IMG-4031.heic?v=1784047814", "IMG-4032.heic?v=1784047814"],
      hl: ["1TB de armazenamento", "Tela LCD"] },
    { id: "ps1", v: "54062955102530", h: "playstation-1-baby-semi-novo", t: "PlayStation 1 Baby", plat: "PS1", ptag: "PS", type: "console", cols: ["playstation"], cond: "Seminovo", price: 1249, was: 1499, photo: "loja",
      imgs: ["B79E2EE4-1718-4BE9-9C01-B4889B473461.jpg?v=1779712995", "3B554C4F-E8EB-43EA-A0DF-FAF2BAC98C04.jpg?v=1779712995"],
      hl: ["Modelo Baby (PSone)"] },
    { id: "3ds", v: "54985109340482", h: "nintendo-3ds-seminovo", t: "Nintendo 3DS", plat: "3DS", ptag: "NS", type: "console", cols: ["nintendo"], cond: "Seminovo", price: 1199, was: 1499, photo: "loja",
      imgs: ["IMG-4027.heic?v=1784047814", "IMG-4028.heic?v=1784047814"],
      hl: ["Portátil Nintendo 3DS"] },
    { id: "ps5slim", v: "54223687024962", h: "playstation-5-slim-midia-fisica-semi-novo-foto-ilustrativa", t: "PlayStation 5 Slim mídia física", plat: "PS5", ptag: "PS", type: "console", cols: ["playstation"], cond: "Seminovo", price: 4599, was: 5499, photo: "ilustrativa",
      imgs: ["E8CB299F-834F-43D4-9B3B-9569980C8F1D.jpg?v=1780066270", "ACA62A1C-C653-4281-B499-EE63C5ABD3FA.jpg?v=1780066269"],
      hl: ["Modelo Slim", "Com leitor de disco"] },
    { id: "xss", v: "52130088517954", h: "xbox-series-s-512gb-semi-novo-com-caixa-foto-ilustrativa", t: "Xbox Series S 512GB com caixa", plat: "Xbox", ptag: "XB", type: "console", cols: ["xbox"], cond: "Seminovo", price: 3899, photo: "ilustrativa",
      imgs: ["WhatsApp_Image_2026-03-06_at_11.51.12_1.jpg?v=1772808717", "WhatsApp_Image_2026-03-06_at_11.51.11.jpg?v=1772808728"],
      hl: ["512GB de armazenamento", "Acompanha a caixa"] },
    { id: "ps4slim", v: "52130027110722", h: "playstation-4-slim-1tb-semi-novo-2-controles-1-jogo-variavel", t: "PS4 Slim 1TB + 2 controles + 1 jogo", plat: "PS4", ptag: "PS", type: "console", cols: ["playstation"], cond: "Seminovo", price: 1949, was: 2099, photo: "ilustrativa",
      imgs: ["WhatsApp_Image_2026-02-26_at_11.00.13.jpg?v=1772806778", "WhatsApp_Image_2026-03-06_at_11.41.03.jpg?v=1772808462"],
      hl: ["1TB de armazenamento", "2 controles", "1 jogo (o título varia)"] }
  ],

  // vitrines da home
  sections: {
    top: ["ps5std", "ps5bundle", "ps5pro", "sw2", "sw2mk", "ps5fat", "re9"],
    games: ["re9", "witcher", "sotc", "thpg", "pes09", "smug", "fifa18", "fifa16", "gow3"],
    acc: ["edge", "cronus", "8bitdo", "procon", "disco"],
    unique: ["deck", "ps1", "3ds", "ps5slim", "xss"],
    arrivals: ["deck", "3ds", "sotc", "thpg", "ps5fat"]
  },

  // coleções locais (n = total no catálogo da loja)
  collections: {
    todos:       { t: "Tudo",        k: "A estante inteira",            d: "Consoles, jogos e acessórios, do lançamento ao retrô.", store: "/collections/all",         c: "var(--violet)" },
    playstation: { t: "PlayStation", k: "Do PS1 ao PS5",                d: "Console, jogo e controle da família PlayStation, novo e seminovo.", n: 240, store: "/collections/playstation", c: "var(--ps)",  tag: "PS", cut: "edge" },
    nintendo:    { t: "Nintendo",    k: "Switch 2, OLED, Lite e 3DS",   d: "Do portátil de bolso ao Switch 2, com jogo em cartucho.", n: 71,  store: "/collections/nintendo",    c: "var(--nin)", tag: "NS", cut: "procon" },
    xbox:        { t: "Xbox",        k: "Series e clássicos",           d: "Series S, Series X e os clássicos da Microsoft.", n: 39,  store: "/collections/xbox",        c: "var(--xbx)", tag: "XB" },
    jogos:       { t: "Jogos",       k: "Jogo bom é jogo na estante",   d: "Mídia física, do lançamento ao garimpo de PS2.", n: 277, store: "/collections/jogos",       c: "var(--violet)", cut: "re9" },
    acessorios:  { t: "Acessórios",  k: "Pra fechar o setup",           d: "Controles, adaptadores e leitores de disco.", n: 40,  store: "/collections/acessorios",  c: "var(--amber)", cut: "8bitdo" },
    seminovos:   { t: "Seminovos",   k: "Garimpo da casa",              d: "Peças únicas. Quando aparece “Foto da loja”, a foto foi tirada na nossa vitrine.", store: "/search?q=seminovo&type=product", c: "var(--amber)" },
    ofertas:     { t: "Ofertas",     k: "Preço riscado de verdade",     d: "Tudo que está com preço abaixo do anterior.", n: 17,  store: "/collections/ofertas",     c: "var(--violet)", cut: "cronus" }
  },

  platforms: [
    { col: "playstation", name: "PlayStation", n: 240, meta: "Do PS1 ao PS5", c: "var(--ps)", tag: "PS" },
    { col: "nintendo", name: "Nintendo", n: 71, meta: "Switch 2, OLED, Lite e 3DS", c: "var(--nin)", tag: "NS" },
    { col: "xbox", name: "Xbox", n: 39, meta: "Series e clássicos", c: "var(--xbx)", tag: "XB" },
    { col: "acessorios", name: "Acessórios", n: 40, meta: "Controles e adaptadores", c: "var(--amber)", tag: "AC" }
  ],

  // "conquistas" — placa tipográfica no lugar de ícone
  perks: [
    { b: "10%", t: "10% OFF no PIX", d: "Desconto à vista em todo o catálogo" },
    { b: "12×", t: "12x sem juros", d: "No cartão de crédito" },
    { b: "BH", t: "Entrega Full", d: "BH e região" },
    { b: "R$0", t: "Frete grátis", d: "Acima de R$ 350 (exceto consoles)" }
  ],

  // títulos com arte via CDN da Steam — abrem a busca da loja
  posters: [
    { n: "Elden Ring", id: 1245620 },
    { n: "God of War Ragnarök", id: 2322010 },
    { n: "Marvel's Spider-Man 2", id: 2651280, q: "Spider-Man 2" },
    { n: "Ghost of Tsushima", id: 2215430 },
    { n: "Red Dead Redemption 2", id: 1174180 },
    { n: "Clair Obscur: Expedition 33", id: 1903340, q: "Clair Obscur" },
    { n: "Resident Evil 4", id: 2050650 },
    { n: "Silent Hill 2", id: 2124490 },
    { n: "Black Myth: Wukong", id: 2358720, q: "Black Myth Wukong" },
    { n: "Cyberpunk 2077", id: 1091500 },
    { n: "Mortal Kombat 1", id: 1971870 },
    { n: "Hogwarts Legacy", id: 990080 }
  ]
};
