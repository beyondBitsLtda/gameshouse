# Game House BH — redesign da loja

Protótipo navegável do novo site da [Game House BH](https://gamehousebh.com.br): home, coleções, busca e página de produto, com banners de divulgação prontos para redes sociais.

Site estático (HTML, CSS e JavaScript puros), sem build e sem dependências para instalar.

## Publicar no GitHub Pages

1. No repositório, abra **Settings → Pages**.
2. Em **Build and deployment**, escolha **Source: Deploy from a branch**.
3. Selecione a branch **`main`** e a pasta **`/ (root)`** e clique em **Save**.
4. Em um ou dois minutos o site fica em `https://beyondbitsltda.github.io/gameshouse/`.

> Em contas de organização no plano gratuito, o Pages só funciona com o repositório **público**.

O arquivo `.nojekyll` avisa o Pages para servir os arquivos como estão, sem processamento.

## Ver no computador

Abra `index.html` no navegador. Para testar como no Pages, sirva a pasta por HTTP, por exemplo com a extensão *Live Server* do VS Code.

## Estrutura

| Caminho | O que é |
|---|---|
| `index.html` | Home: hero com 7 banners, vitrines, seminovos, ofertas, a loja física |
| `colecao.html` | Coleções (`?c=playstation`, `nintendo`, `xbox`, `jogos`, `acessorios`, `seminovos`, `ofertas`) e busca (`?q=`) |
| `produto.html` | Página de produto (`?p=<id>`): galeria, PIX, parcelamento, frete, checkout |
| `assets/js/data.js` | Produtos, preços e coleções — **é aqui que se atualiza a vitrine** |
| `assets/js/core.js` | Menu, topo, rodapé e comportamentos comuns |
| `assets/js/aurora.js` | Fundo em vidro canelado (WebGL) atrás dos menus e do conteúdo |
| `assets/js/home.js`, `colecao.js`, `produto.js` | Lógica de cada página |
| `assets/css/style.css` | Todo o visual |
| `assets/img/` | Logo, recortes dos produtos e camadas das cenas do hero |
| `divulgacao/` | Banners de divulgação (feed, stories e capa) — PNGs prontos em `divulgacao/png/` |
| `prints/` | Capturas de todas as telas, desktop e celular |

## Como funciona a compra

O botão **Comprar agora** leva ao checkout da loja oficial na Shopify (`gamehousebh.com.br/cart/<variante>:1`). Este site não processa pagamento nem guarda dados de clientes.

## Pontos de atenção

- **Preços e estoque** são um retrato de 30/11/2026, salvos em `data.js`. Para ficarem ao vivo, o caminho é converter o protótipo em tema Shopify.
- **Imagens:** fotos de produtos vêm do CDN da Shopify da loja; artes de jogos, dos CDNs da Steam e da Rockstar. Para uso comercial, prefira kits de imprensa oficiais ou fotos próprias.
- **GTA VI:** o banner cita a data oficial anunciada pela Rockstar (19/11/2026). Revise conforme o lançamento e o estoque.
- **Fontes:** Pixelify Sans e Anybody, carregadas do Google Fonts (licença livre).
