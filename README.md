# Karen Caroline Doces

Site institucional da **Karen Caroline Doces Artesanais** — confeitaria
artesanal em Belo Horizonte - MG. Vitrine de produtos com conversão por
WhatsApp.

Projeto **100% estático**: HTML5, CSS3 e JavaScript puro. Sem frameworks,
sem build, sem backend.

---

## Tecnologias

- **HTML5** — estrutura semântica.
- **CSS3** — Grid, Flexbox, media queries, custom properties.
- **JavaScript puro (Vanilla)** — interações, catálogo dinâmico e medição.

Nenhuma dependência externa além das **fontes do Google** (Playfair Display
e Inter), carregadas via `<link>`.

---

## Estrutura de pastas

```
/
├── index.html            # página principal
├── 404.html              # página de erro
├── css/
│   └── styles.css        # toda a apresentação (tokens, componentes, responsivo)
├── js/
│   ├── main.js           # interações, renderização do catálogo e eventos
│   ├── products.js       # CATÁLOGO: categorias e produtos (fonte de dados)
│   ├── business.js       # DADOS COMERCIAIS: contato, endereço, horários
│   └── analytics.js      # medição de eventos (pronto para GA4)
├── assets/
│   ├── images/
│   │   ├── brand/        # logo, favicon-base, og-image
│   │   ├── hero/
│   │   ├── products/     # fotos dos produtos
│   │   └── gallery/      # fotos da galeria
│   └── icons/            # favicon, apple-touch-icon, ícone PWA
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── netlify.toml · vercel.json · .nojekyll   # configs de publicação
└── .kiro/steering/       # documentação (product.md, tech.md, design.md)
```

---

## Como executar localmente

O site é estático. Há duas formas:

1. **Abrir direto:** dê duplo-clique em `index.html`. Funciona, mas alguns
   navegadores restringem recursos via `file://`.
2. **Com um servidor local (recomendado):** use a extensão **Live Server**
   do VS Code, ou qualquer servidor estático. O projeto inclui um utilitário
   opcional: `node serve.js` → abre em `http://localhost:8080`
   (`serve.js` NÃO faz parte do site; é só para visualização).

Não há `npm install` nem build.

---

## Como atualizar os PRODUTOS

Edite **`js/products.js`** (nenhuma mudança de HTML é necessária).

### Adicionar um produto

Inclua um objeto no array `PRODUCTS`:

```js
{
  id: "brigadeiro-gourmet",        // único
  name: "Brigadeiro gourmet",
  description: "Descrição curta e apetitosa.",
  price: 4.0,                       // número em reais; omita se não houver
  priceFrom: false,                 // true = "a partir de"
  image: "assets/images/products/brigadeiro.jpg",
  category: "trufas",               // id de uma categoria existente
  isActive: true,                   // aparece no site?
  featured: false,                  // destaque na home?
  order: 2                          // ordem dentro da categoria
}
```

### Ativar / desativar um produto

Troque `isActive: true` por `false` (ou vice-versa). O produto some/aparece
sem mexer no HTML.

### Produto sem preço confirmado

Não informe `price`. O card mostra **"Sob consulta"** automaticamente.
**Nunca invente preços.**

### Produtos sazonais (Natal, Páscoa)

Use `isSeasonal: true` e `season: "natal"` (ou `"pascoa"`), mantendo
`isActive: false` fora da época. Quando a coleção estiver valendo, troque
para `isActive: true`. Ex.: os Ovos de Páscoa e o Chocotone já estão assim.

### Categorias

Para criar uma categoria, adicione ao array `CATEGORIES`:

```js
{ id: "bombons", name: "Bombons", isActive: true, order: 7 }
```

Categorias só aparecem como filtro quando têm ao menos um produto ativo.

---

## Como substituir / adicionar IMAGENS

1. Coloque o arquivo na pasta certa dentro de `assets/images/`
   (`products/`, `gallery/`, `brand/`, `hero/`).
2. Aponte o caminho no `js/products.js` (produtos) ou em `js/main.js`
   (galeria, no array `GALLERY`).
3. **Otimize antes de subir:** use imagens de no máximo ~1000 px no maior
   lado e peso baixo (ideal < 200 KB). Ferramentas: Squoosh
   (squoosh.app), TinyPNG ou similar. Isso mantém o site rápido no celular.
4. Sempre deixe um `alt` descritivo (no catálogo, o `alt` usa o nome do
   produto; na galeria, o campo `alt` de cada item).

> O acervo original completo de fotos fica em `images/` (fora do Git, por
> ser pesado). As fotos efetivamente usadas ficam em `assets/images/`.

---

## Como alterar as INFORMAÇÕES COMERCIAIS

Edite **`js/business.js`** — é a fonte única de verdade. Mudando ali, o
contato, endereço, horários, WhatsApp, Instagram e mapa se atualizam em
todo o site (seção de contato, rodapé, botões e links).

Campos: `whatsapp` (display + e164 + url), `instagram`, `address`
(incluindo `mapsUrl`), `hours`, `payments`, `delivery`, `serviceAreas`.

---

## Antes de publicar: ajustes pendentes

Dois valores estão como **placeholder** e devem ser trocados quando
definidos:

1. **Domínio** — hoje `https://www.karencarolinedoces.com.br`. Aparece em:
   `index.html` (canonical, Open Graph, Schema.org), `sitemap.xml` e
   `robots.txt`. Troque pelo domínio real.
2. **Google Analytics 4** — falta o ID de medição. Para ativar, adicione no
   `<head>` do `index.html` o snippet do gtag com o seu `G-XXXXXXX` (ver
   instruções no topo de `js/analytics.js`). Os eventos já estão prontos.

---

## Como publicar (hospedagem estática)

O site não precisa de build. Escolha uma opção:

### GitHub Pages
1. Faça o push do repositório para o GitHub.
2. Em **Settings → Pages**, selecione a branch (ex.: `main`) e a pasta
   **root (`/`)**.
3. O arquivo `.nojekyll` (já incluído) garante que todas as pastas sejam
   servidas corretamente.

### Netlify
1. "Add new site" → conecte o repositório (ou arraste a pasta em
   *Deploys*).
2. A pasta de publicação já está definida como a raiz em `netlify.toml`
   (sem comando de build).

### Vercel
1. "Add New Project" → importe o repositório.
2. Framework preset: **Other** (sem build). Output: raiz.
   `vercel.json` já está incluído.

> Após publicar, atualize o domínio nos arquivos (ver seção acima) e, se
> usar domínio próprio, configure-o no painel da plataforma.

---

## Manutenção futura (recomendações)

- Mantenha `js/business.js` e `js/products.js` como as **únicas** fontes de
  conteúdo — evite escrever dados direto no HTML.
- Sempre otimize imagens antes de adicionar.
- Ao iniciar uma temporada (Páscoa/Natal), ative os sazonais; ao fim,
  desative.
- Revise `sitemap.xml` se novas páginas forem criadas.
- Não publique nem configure domínio sem autorização do cliente.

---

## Backup

A implementação anterior (Next.js/React/TypeScript) está arquivada em
`backup-nextjs-implementation.zip`, caso precise de consulta.
