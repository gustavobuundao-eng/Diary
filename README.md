# Diario Visual de Arcadia

Primeira base de um site estilo diario/scrapbook, inspirado por fotografia, rabiscos, colagens, papel rasgado e tipografia manuscrita.

## Como abrir localmente

Abra `index.html` no navegador. O site e estatico por enquanto, entao nao precisa instalar dependencias.

## Onde trocar imagens e cursor

- O cursor temporario esta em `styles.css`, na variavel `--cursor-url`.
- Para usar um icone hospedado fora, coloque a URL em `siteAssets.cursorUrl` dentro de `script.js`.
- As imagens atuais usam URLs externas do Unsplash e podem ser substituidas por imagens geradas por IA hospedadas em Cloudinary, GitHub, S3 ou outro CDN.

## Pensado para deploy

Essa estrutura pode ir direto para GitHub Pages, Netlify, Vercel ou Render Static Site. Para Render, o publish directory pode ser a raiz do projeto.
