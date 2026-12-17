# Técnico — Karen Caroline Doces

## Stack

- **HTML5** — estrutura semântica.
- **CSS3** — toda a apresentação visual (Grid, Flexbox, media queries,
  custom properties).
- **JavaScript puro (Vanilla JS)** — interações e comportamentos.

Sem frameworks, sem bibliotecas externas, sem TypeScript.

## Restrições (arquitetura)

- **Sem frameworks JS:** nada de React, Vue, Angular, Next.js ou similares.
- **Sem frameworks CSS:** nada de Tailwind, Bootstrap, etc.
- **Sem Node.js, npm, bundlers ou build** como dependência do site.
- **Sem bibliotecas JS externas** para o que pode ser feito em JS puro.
- **Sem backend** na primeira versão.
- **Sem banco de dados.**
- **Sem checkout ou carrinho.**

O site funciona abrindo `index.html` diretamente no navegador, sem
servidor de desenvolvimento nem processo de build.

## Organização do código

- O **HTML** contém a estrutura semântica.
- O **CSS** concentra toda a apresentação (em `css/styles.css`).
- O **JavaScript** controla interações (`js/main.js`) e dados do catálogo
  (`js/products.js`).
- Evitar CSS e JS inline, salvo justificativa técnica.
- Caminhos **relativos** para todos os arquivos.
- Evitar duplicação de código.
- Nomes de classe claros e consistentes.
- Comentar quando necessário.

## Estrutura de diretórios

```
/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js          # interações, renderização e medição de eventos
│   ├── products.js      # fonte central de dados do catálogo
│   ├── business.js      # dados comerciais (fonte única de verdade)
│   └── analytics.js     # camada de medição (GA4-ready, sem ID ainda)
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   ├── products/
│   │   ├── gallery/
│   │   └── brand/
│   └── icons/
├── README.md
└── .kiro/
    └── steering/
        ├── product.md
        ├── tech.md
        └── design.md
```

## Qualidade

- Responsividade para celulares, tablets e computadores.
- Compatibilidade com navegadores modernos.
- Acessibilidade (HTML semântico, foco visível, contraste, teclado,
  `alt` em todas as imagens, `title` no iframe, 1 único `<h1>`).
- Desempenho: imagens redimensionadas (máx. 1000px) e comprimidas
  (~40 MB → ~3,6 MB), `loading="lazy"` fora da primeira dobra,
  `width`/`height` definidos, poucas requisições externas (só as fontes).

## SEO

- `title`, meta description, canonical, `theme-color`.
- Open Graph + Twitter Card com imagem 1200×630 (`og-image.jpg`).
- Favicon + apple-touch-icon + `site.webmanifest`.
- `robots.txt` e `sitemap.xml`.
- Dados estruturados Schema.org (`Bakery`) com endereço, horário,
  pagamento, área atendida e Instagram.

## Analytics

- `js/analytics.js` expõe `window.KCD.track(evento, params)`, pronto para
  GA4. Enquanto não há ID de medição, loga no console (debug).
- Eventos medidos: `click_whatsapp`, `click_instagram`, `click_maps`,
  `click_product_order`, `view_section`.

> Domínio e ID de medição (GA4) são placeholders até serem definidos:
> `https://www.karencarolinedoces.com.br` e `G-XXXX`.

## Convenções de nomenclatura

- **Classes CSS:** padrão tipo BEM leve (`bloco__elemento--modificador`),
  minúsculas com hífen (ex.: `placeholder__title`).
- **Arquivos:** minúsculas (`styles.css`, `main.js`, `products.js`).
- **Constantes JS globais:** `UPPER_SNAKE_CASE` (ex.: `PRODUCTS`).
- **Funções JS:** `camelCase` (ex.: `renderCatalog`).
- **Namespace global:** `window.KCD` para evitar poluir o escopo global.
