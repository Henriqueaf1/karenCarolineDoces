/* ==========================================================================
   Karen Caroline Doces — Dados do catálogo (fonte central)
   Renderizado dinamicamente por main.js.

   COMO ATUALIZAR:
   - Para ativar/desativar um produto: altere `isActive` (true/false).
   - Produtos sazonais (Natal, Páscoa) têm `isSeasonal: true` e o campo
     `season`. Mantêm `isActive: false` fora da época; basta ativar quando
     a coleção estiver valendo — sem mexer no HTML.
   - Preço: informe `price` (número, em reais). Use `priceFrom: true` para
     "a partir de". Produtos SEM preço confirmado ficam sem `price`
     (não inventar valores).
   - `featured: true` destaca o produto na página inicial.
   ========================================================================== */

/**
 * @typedef {Object} Product
 * @property {string}  id
 * @property {string}  name
 * @property {string}  [description]
 * @property {number}  [price]        Preço em reais (omitir se não confirmado).
 * @property {boolean} [priceFrom]    "a partir de".
 * @property {string}  [image]        Caminho relativo da foto.
 * @property {string}  category       Id da categoria.
 * @property {boolean} isActive       Aparece no site?
 * @property {boolean} [isSeasonal]   Produto sazonal.
 * @property {string}  [season]       "natal" | "pascoa".
 * @property {boolean} [featured]     Destaque na home.
 */

/* ------------------------------- Categorias ------------------------------ */
const CATEGORIES = [
  { id: "palhas", name: "Palhas italianas", isActive: true, order: 1 },
  { id: "trufas", name: "Trufas", isActive: true, order: 2 },
  { id: "alfajores", name: "Alfajores", isActive: true, order: 3 },
  { id: "bolos", name: "Bolos e potes", isActive: true, order: 4 },
  { id: "especiais", name: "Especiais", isActive: true, order: 5 },
  { id: "natal", name: "Natal", isActive: true, order: 6 },
  { id: "pascoa", name: "Páscoa", isActive: true, order: 7 },
];

/* -------------------------------- Produtos ------------------------------- */
const PRODUCTS = [
  // ---- Palhas italianas ----
  {
    id: "palha-tradicional",
    name: "Palha italiana tradicional",
    description: "A clássica, com chocolate e biscoito. Macia na medida certa.",
    price: 6.5,
    image: "assets/images/products/palha-tradicional.jpg",
    category: "palhas",
    isActive: true,
    featured: true,
    order: 1,
  },
  {
    id: "palha-ninho",
    name: "Palha italiana de ninho",
    description: "Versão delicada com leite Ninho, bem cremosa.",
    price: 6.5,
    image: "assets/images/products/palha-ninho.jpg",
    category: "palhas",
    isActive: true,
    order: 2,
  },
  {
    id: "palha-chocolatudo",
    name: "Palha italiana chocolatudo",
    description: "Para quem ama chocolate: intensa e irresistível.",
    price: 9.5,
    image: "assets/images/products/palha-chocolatudo.jpg",
    category: "palhas",
    isActive: true,
    featured: true,
    order: 3,
  },

  // ---- Trufas ----
  {
    id: "trufas",
    name: "Trufas artesanais",
    description:
      "Trufas recheadas e cobertas com chocolate. Sabores: brigadeiro, ninho com Nutella e prestígio.",
    price: 5.0,
    image: "assets/images/products/trufas.jpg",
    category: "trufas",
    isActive: true,
    featured: true,
    order: 1,
  },

  // ---- Alfajores ----
  {
    id: "alfajores",
    name: "Alfajores",
    description:
      "Alfajores artesanais. Sabores: doce de leite, brigadeiro e ninho com Nutella.",
    price: 10.0,
    image: "assets/images/products/alfajores.jpg",
    category: "alfajores",
    isActive: true,
    featured: true,
    order: 1,
  },

  // ---- Bolos e potes ----
  {
    id: "bolo-pote",
    name: "Bolo de pote",
    description: "Camadas de bolo, creme e recheio num pote prático e generoso.",
    price: 15.0,
    image: "assets/images/products/bolo-pote.jpg",
    category: "bolos",
    isActive: true,
    featured: true,
    order: 1,
  },
  {
    id: "copo-felicidade",
    name: "Copo da felicidade",
    description: "Sobremesa em camadas no copo, cremosa e cheia de sabor.",
    price: 15.0,
    priceFrom: true,
    image: "assets/images/products/sobremesa.jpg",
    category: "bolos",
    isActive: true,
    order: 2,
  },

  // ---- Especiais ----
  {
    id: "brownies",
    name: "Brownies",
    description: "Brownie denso e úmido, com aquele topo craquelado.",
    price: 8.0,
    priceFrom: true,
    image: "assets/images/products/brownies.jpg",
    category: "especiais",
    isActive: true,
    featured: true,
    order: 1,
  },
  {
    id: "bombom-coracao",
    name: "Bombom de coração",
    description: "Bombom em formato de coração, perfeito para presentear.",
    price: 9.0,
    image: "assets/images/products/bombom-coracao.jpg",
    category: "especiais",
    isActive: true,
    order: 2,
  },
  {
    id: "mousse-maracuja",
    name: "Mousse de maracujá",
    description: "Mousse leve e refrescante de maracujá.",
    price: 12.0,
    image: "assets/images/products/sobremesa.jpg",
    category: "especiais",
    isActive: true,
    order: 3,
  },
  {
    id: "bombom-aberto-morango",
    name: "Bombom aberto de morango",
    description: "Casquinha de chocolate com recheio cremoso e morango.",
    // Sem preço confirmado no briefing — não inventar.
    image: "assets/images/products/bombom-aberto.jpg",
    category: "especiais",
    isActive: true,
    order: 4,
  },
  {
    id: "doces-finos",
    name: "Doces finos para festa",
    description:
      "Seleção de docinhos finos para festas e eventos. Valores por encomenda.",
    image: "assets/images/products/doces-finos.jpg",
    category: "especiais",
    isActive: true,
    featured: true,
    order: 5,
  },
  {
    id: "morango-do-amor",
    name: "Morango do amor",
    description: "Morango coberto por casquinha crocante de brigadeiro.",
    // Sem preço confirmado — não inventar.
    image: "assets/images/products/morango-do-amor.jpg",
    category: "especiais",
    isActive: true,
    order: 6,
  },

  /* ---- Coleção de NATAL (ativa na época; dados do cardápio oficial) ----
     Todas as sobremesas de 1L servem de 4 a 6 pessoas. */
  {
    id: "natal-chocotone",
    name: "Chocotones trufados",
    description:
      "Sabores: Ferrero Rocher, Kinder Bueno, Ouro Branco, Maracujá com Nutella, Brigadeiro Gourmet e Brigadeiro de Ninho. Pequeno 350g, Médio 700g e Grande 1kg.",
    price: 45.9,
    priceFrom: true,
    image: "assets/images/seasonal/natal-chocotone.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    featured: true,
    order: 1,
  },
  {
    id: "natal-ferrero",
    name: "Delícia de Ferrero Rocher",
    description:
      "Creme Ferrero com base de Nutella, pedaços de Ferrero, biscoito champanhe, castanhas de caju e brigadeiro gourmet ao leite (1L).",
    price: 135.9,
    image: "assets/images/seasonal/natal-ferrero.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    featured: true,
    order: 2,
  },
  {
    id: "natal-delicia-abacaxi",
    name: "Delícia de Abacaxi",
    description:
      "Camadas de creme aerado de Ninho, geleia caseira de abacaxi, biscoito champanhe e chantininho com coco tostado (opcional) (1L).",
    price: 125.9,
    image: "assets/images/seasonal/natal-abacaxi.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    order: 3,
  },
  {
    id: "natal-ouro-branco",
    name: "Delícia de Ouro Branco",
    description:
      "Creme aerado de brigadeiro gourmet branco trufado com brigadeiro 33% cacau, biscoito champanhe e chantininho com ouro branco (1L).",
    price: 115.9,
    image: "assets/images/seasonal/natal-ouro-branco.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    order: 4,
  },
  {
    id: "natal-maracuja-trufado",
    name: "Maracujá Trufado",
    description:
      "Mousse aerado de maracujá com merengue suíço, camadas de brigadeiro gourmet 33% cacau e brigadeiro ao leite (1L).",
    price: 110.0,
    image: "assets/images/seasonal/natal-maracuja.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    order: 5,
  },
  {
    id: "natal-torta-limao",
    name: "Torta de limão",
    description:
      "Base de farofa crocante de biscoitos, mousse de limão em merengue suíço e chantininho com raspas de limão (1L).",
    price: 85.9,
    image: "assets/images/seasonal/natal-torta-limao.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    order: 6,
  },
  {
    id: "natal-bombom-uva",
    name: "Bombom aberto de Uva",
    description:
      "Uvas frescas em creme de brigadeiro gourmet branco, finalizadas com ganache de chocolate blend (1L).",
    price: 85.9,
    image: "assets/images/seasonal/natal-bombom-morango.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    order: 7,
  },
  {
    id: "natal-bombom-morango-brigadeiro",
    name: "Bombom aberto de Morango com Brigadeiro",
    description:
      "Morangos frescos com brigadeiro gourmet 33% cacau e cobertura de ganache e brigadeiro ao leite (1L).",
    price: 85.9,
    image: "assets/images/seasonal/natal-bombom-morango.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    order: 8,
  },
  {
    id: "natal-bombom-morango-ninho",
    name: "Bombom aberto de Morango com Ninho",
    description:
      "Morangos frescos em cremoso brigadeiro gourmet de Ninho, finalizados com chantininho (1L).",
    price: 85.9,
    image: "assets/images/seasonal/natal-bombom-morango.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    order: 9,
  },
  {
    id: "natal-lembranca-alfajor",
    name: "Alfajores (lembrancinha)",
    description:
      "Sabores: brigadeiro 33% cacau, brigadeiro ao leite, ninho com Nutella e doce de leite. Preço por unidade — promocional a partir de 30 un.",
    price: 12.0,
    image: "assets/images/seasonal/natal-alfajor.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    order: 10,
  },
  {
    id: "natal-lembranca-brownie",
    name: "Brownie recheado (lembrancinha)",
    description:
      "Sabores: brigadeiro gourmet, brigadeiro Ninho e ninho com Nutella. Preço por unidade — promocional a partir de 30 un.",
    price: 15.0,
    image: "assets/images/seasonal/natal-brownie.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    order: 11,
  },
  {
    id: "natal-lembranca-bombons",
    name: "Bombons (lembrancinha)",
    description:
      "Sabores: brigadeiro 33% cacau, ao leite, ninho com Nutella, doce de leite, maracujá com Nutella e dois amores. Preço por unidade — promocional a partir de 30 un.",
    price: 15.0,
    image: "assets/images/seasonal/natal-bombom-morango.jpg",
    category: "natal",
    isSeasonal: true,
    season: "natal",
    isActive: true,
    order: 12,
  },

  /* ---- Coleção de PÁSCOA ----
     ATIVADA TEMPORARIAMENTE para pré-visualização (fora de época real).
     Para ocultar, marque estes itens como isActive: false. */
  {
    id: "pascoa-ovo-colher",
    name: "Ovo de colher",
    description:
      "Casca de chocolate recheada com creme no sabor escolhido. Cremoso e para comer de colher.",
    image: "assets/images/seasonal/pascoa-ovo-colher.jpg",
    category: "pascoa",
    isSeasonal: true,
    season: "pascoa",
    isActive: true,
    featured: true,
    order: 1,
  },
  {
    id: "pascoa-ovo-tradicional",
    name: "Ovo de Páscoa tradicional",
    description:
      "Ovo de chocolate ao leite, embalado com laço. Opção com brinde para presentear as crianças.",
    image: "assets/images/seasonal/pascoa-ovo-tradicional.jpg",
    category: "pascoa",
    isSeasonal: true,
    season: "pascoa",
    isActive: true,
    featured: true,
    order: 2,
  },
  {
    id: "pascoa-ovo-gourmet",
    name: "Ovo gourmet",
    description:
      "Ovo artesanal com acabamento especial e recheios gourmet. Detalhes e sabores combinados pelo WhatsApp.",
    image: "assets/images/seasonal/pascoa-ovo-gourmet.jpg",
    category: "pascoa",
    isSeasonal: true,
    season: "pascoa",
    isActive: true,
    order: 3,
  },
];

/* ---------------------- Conteúdo estrutural (seções) --------------------- */
const FEATURES = [
  {
    icon: "hands",
    title: "Produção artesanal",
    text: "Cada doce é feito à mão, em pequenas porções, com atenção aos detalhes.",
  },
  {
    icon: "heart",
    title: "Preparo cuidadoso",
    text: "Ingredientes selecionados e receitas feitas com carinho de verdade.",
  },
  {
    icon: "sparkles",
    title: "Variedade de sabores",
    text: "Opções para todos os gostos, do tradicional ao mais especial.",
  },
  {
    icon: "gift",
    title: "Perfeito para presentear",
    text: "Encomendas pensadas para festas, datas especiais e lembranças.",
  },
];

const ORDER_TYPES = [
  "Bolos",
  "Docinhos para festas",
  "Mousses",
  "Pavês",
  "Sobremesas",
  "Personalizados para datas especiais",
];

const GALLERY = [
  { image: "assets/images/gallery/g1.jpg", alt: "Trufas artesanais da Karen Caroline" },
  { image: "assets/images/gallery/g2.jpg", alt: "Bandeja de doces finos para festa" },
  { image: "assets/images/gallery/g3.jpg", alt: "Bombons de coração de chocolate" },
  { image: "assets/images/gallery/g4.jpg", alt: "Sobremesa decorada com chantilly" },
  { image: "assets/images/gallery/g5.jpg", alt: "Bolo de aniversário artesanal" },
  { image: "assets/images/gallery/g6.jpg", alt: "Brownies artesanais" },
  { image: "assets/images/gallery/g7.jpg", alt: "Morangos do amor" },
  { image: "assets/images/gallery/g8.jpg", alt: "Bolos de pote em camadas" },
];

/* ----------------------- Coleções sazonais (config) ----------------------
   Cada estação define rótulo, texto, PDF do catálogo e mensagem de
   WhatsApp. A seção só aparece quando há produtos ativos daquela estação.
   Ordem define a prioridade quando mais de uma estiver ativa. */
const SEASONS = [
  {
    id: "natal",
    eyebrow: "✦ Coleção de Natal ✦",
    title: "Cardápio de Natal",
    lead:
      "Encomendas natalinas abertas! Sobremesas de 1L servem de 4 a 6 pessoas. Garanta a sua pelo WhatsApp.",
    pdf: "assets/catalogs/catalogo-natal.pdf",
    orderMessage:
      "Olá! Gostaria de fazer uma encomenda do cardápio de Natal da Karen Caroline Doces.",
    order: 1,
  },
  {
    id: "pascoa",
    eyebrow: "✦ Coleção de Páscoa ✦",
    title: "Cardápio de Páscoa",
    lead:
      "Ovos e delícias de Páscoa artesanais. Faça sua encomenda pelo WhatsApp e baixe o catálogo completo.",
    pdf: "assets/catalogs/catalogo-pascoa.pdf",
    orderMessage:
      "Olá! Gostaria de fazer uma encomenda do cardápio de Páscoa da Karen Caroline Doces.",
    order: 2,
  },
];

/* ------------------------------ Seletores -------------------------------- */
function activeProducts() {
  return PRODUCTS.filter(function (p) {
    return p.isActive;
  }).sort(function (a, b) {
    return (a.order || 0) - (b.order || 0);
  });
}

// Produtos do catálogo regular (exclui sazonais — estes têm seção própria).
function regularProducts() {
  return activeProducts().filter(function (p) {
    return !p.isSeasonal;
  });
}

function featuredProducts() {
  return regularProducts().filter(function (p) {
    return p.featured;
  });
}

function productsByCategory(categoryId) {
  return activeProducts().filter(function (p) {
    return p.category === categoryId;
  });
}

// Produtos sazonais ativos de uma estação (ex.: "natal").
function seasonalProducts(season) {
  return activeProducts().filter(function (p) {
    return p.isSeasonal && p.season === season;
  });
}

function activeCategories() {
  // Categorias do catálogo regular que têm ao menos um produto ativo
  // (as sazonais aparecem na seção dedicada, não nos filtros).
  const withProducts = new Set(regularProducts().map(function (p) {
    return p.category;
  }));
  return CATEGORIES.filter(function (c) {
    return c.isActive && withProducts.has(c.id);
  }).sort(function (a, b) {
    return a.order - b.order;
  });
}

// Exposição global (sem módulos/bundler).
window.KCD = window.KCD || {};
window.KCD.data = {
  CATEGORIES: CATEGORIES,
  PRODUCTS: PRODUCTS,
  FEATURES: FEATURES,
  ORDER_TYPES: ORDER_TYPES,
  GALLERY: GALLERY,
  SEASONS: SEASONS,
};
window.KCD.catalog = {
  activeProducts: activeProducts,
  regularProducts: regularProducts,
  featuredProducts: featuredProducts,
  productsByCategory: productsByCategory,
  seasonalProducts: seasonalProducts,
  activeCategories: activeCategories,
};
