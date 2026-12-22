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
 * @property {string}  [waMessage]    Mensagem personalizada do WhatsApp ao
 *                                    clicar em "Encomendar". Se ausente, usa
 *                                    uma mensagem padrão com o nome.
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar a Palha italiana tradicional. 🍫",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar a Palha italiana de ninho. 🥛",
    image: "assets/images/products/palha-ninho.jpg",
    category: "palhas",
    isActive: true,
    featured: true,
    order: 2,
  },
  {
    id: "palha-chocolatudo",
    name: "Palha italiana chocolatudo",
    description: "Para quem ama chocolate: intensa e irresistível.",
    price: 9.5,
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar a Palha italiana chocolatudo. 🍫",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar as Trufas artesanais. Quais sabores estão disponíveis? 🍬",
    image: "assets/images/products/trufas 2.jpg",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar os Alfajores artesanais. Quais sabores estão disponíveis?",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar o Bolo de pote. Quais sabores tem?",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar o Copo da felicidade. 🥤",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar os Brownies. 🍫",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar o Bombom de coração. ❤️",
    image: "assets/images/products/bombom-coracao.jpg",
    category: "especiais",
    isActive: true,
    featured: true,
    order: 2,
  },
  {
    id: "mousse-maracuja",
    name: "Mousse de maracujá",
    description: "Mousse leve e refrescante de maracujá.",
    price: 12.0,
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar a Mousse de maracujá.",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de saber mais sobre o Bombom aberto de morango. 🍓",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de um orçamento de Doces finos para festa. Vou precisar de [quantidade] para [data].",
    image: "assets/images/products/doces-finos.jpg",
    category: "especiais",
    isActive: true,
    order: 5,
  },
  {
    id: "morango-do-amor",
    name: "Morango do amor",
    description: "Morango coberto por casquinha crocante de brigadeiro.",
    // Sem preço confirmado — não inventar.
    waMessage:
      "Olá! Vim pelo site e gostaria de saber mais sobre o Morango do amor. 🍓",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar um Chocotone trufado de Natal. Qual sabor e tamanho (350g, 700g ou 1kg)? 🎄",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar a Delícia de Ferrero Rocher do cardápio de Natal (1L). 🎄",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar a Delícia de Abacaxi do cardápio de Natal (1L). 🎄",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar a Delícia de Ouro Branco do cardápio de Natal (1L). 🎄",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar o Maracujá Trufado do cardápio de Natal (1L). 🎄",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar a Torta de limão do cardápio de Natal (1L). 🎄",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar o Bombom aberto de Uva do cardápio de Natal (1L). 🍇🎄",
    image: "assets/images/products/bombom aberto uva.jpg",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar o Bombom aberto de Morango com Brigadeiro do cardápio de Natal (1L). 🍓🎄",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar o Bombom aberto de Morango com Ninho do cardápio de Natal (1L). 🍓🎄",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar Alfajores de Natal (lembrancinha). Vou precisar de [quantidade]. 🎄",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar Brownies recheados de Natal (lembrancinha). Vou precisar de [quantidade]. 🎄",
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
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar Bombons de Natal (lembrancinha). Vou precisar de [quantidade]. 🎄",
    image: "assets/images/seasonal/natal-bombom-lembrancinha.jpg",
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
    id: "pascoa-ovo-tradicional",
    name: "Ovo tradicional",
    description:
      "Ovo de chocolate ao leite, embalado com laço. Clássico para presentear.",
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar um Ovo tradicional de Páscoa. Qual tamanho (250g, 350g ou 500g)? 🐰",
    sizes: [
      { label: "250g", price: 35.0 },
      { label: "350g", price: 50.0 },
      { label: "500g", price: 70.0 },
    ],
    image: "assets/images/seasonal/Ovo tradicional.jpg",
    category: "pascoa",
    isSeasonal: true,
    season: "pascoa",
    isActive: true,
    featured: true,
    order: 1,
  },
  {
    id: "pascoa-ovo-colher",
    name: "Ovo de colher",
    description:
      "Casca de chocolate recheada com creme no sabor escolhido. Cremoso e para comer de colher.",
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar um Ovo de colher de Páscoa. Quais sabores e tamanhos tem? 🐰",
    sizes: [
      { label: "250g", price: 55.0 },
      { label: "350g", price: 70.0 },
      { label: "500g", price: 95.0 },
      { label: "700g", price: 115.0 },
      { label: "1kg", price: 145.0 },
    ],
    image: "assets/images/seasonal/Ovo de páscoa de colher.jpg",
    category: "pascoa",
    isSeasonal: true,
    season: "pascoa",
    isActive: true,
    featured: true,
    order: 2,
  },
  {
    id: "pascoa-ovo-trufas",
    name: "Ovo com trufas",
    description:
      "Ovo de chocolate acompanhado de trufas artesanais. Para quem quer um presente mais completo.",
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar um Ovo com trufas de Páscoa. Qual tamanho? 🐰",
    sizes: [
      { label: "250g", price: 45.0 },
      { label: "350g", price: 60.0 },
      { label: "500g", price: 85.0 },
      { label: "700g", price: 105.0 },
      { label: "1kg", price: 120.0 },
    ],
    image: "assets/images/seasonal/ovo de páscoa com trufas.jpg",
    category: "pascoa",
    isSeasonal: true,
    season: "pascoa",
    isActive: true,
    order: 3,
  },
  {
    id: "pascoa-ovo-coracao",
    name: "Ovo de coração",
    description:
      "Ovo em formato de coração, uma opção carinhosa e diferente para presentear.",
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar um Ovo de coração de Páscoa. Qual tamanho? ❤️🐰",
    sizes: [
      { label: "250g", price: 55.0 },
      { label: "350g", price: 70.0 },
      { label: "500g", price: 95.0 },
      { label: "700g", price: 115.0 },
      { label: "1kg", price: 145.0 },
    ],
    image: "assets/images/seasonal/Ovo de páscoa de coração.jpg",
    category: "pascoa",
    isSeasonal: true,
    season: "pascoa",
    isActive: true,
    order: 4,
  },
  {
    id: "pascoa-ovo-fatias",
    name: "Ovo em fatias",
    description:
      "Ovo de Páscoa servido em fatias, prático para compartilhar.",
    price: 130.0,
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar um Ovo em fatias de Páscoa. 🐰",
    image: "assets/images/seasonal/Ovo de páscoa em fátias.jpg",
    category: "pascoa",
    isSeasonal: true,
    season: "pascoa",
    isActive: true,
    order: 5,
  },
  {
    id: "pascoa-ovo-hotwheels",
    name: "Ovo Hot Wheels",
    description:
      "Ovo temático Hot Wheels, perfeito para a criançada. Acompanha brinde.",
    price: 85.0,
    waMessage:
      "Olá! Vim pelo site e gostaria de encomendar o Ovo Hot Wheels de Páscoa. 🏎️🐰",
    image: "assets/images/seasonal/Ovo de páscoa hot Wheels.jpg",
    category: "pascoa",
    isSeasonal: true,
    season: "pascoa",
    isActive: true,
    order: 6,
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
  { image: "assets/images/products/trufas 2.jpg", alt: "Trufas artesanais da Karen Caroline" },
  { image: "assets/images/gallery/g2.jpg", alt: "Bandeja de doces finos para festa" },
  { image: "assets/images/gallery/g3.jpg", alt: "Bombons de coração de chocolate" },
  { image: "assets/images/gallery/g4.jpg", alt: "Sobremesa decorada com chantilly" },
  { image: "assets/images/gallery/g5.jpg", alt: "Bolo de aniversário artesanal" },
  { image: "assets/images/gallery/g6.jpg", alt: "Brownies artesanais" },
  { image: "assets/images/gallery/g7.jpg", alt: "Morangos do amor" },
  { image: "assets/images/gallery/g8.jpg", alt: "Bolos de pote em camadas" },
];

/* ---------------------------- Banner inicial -----------------------------
   Imagens do carrossel da tela inicial (hero). Passam automaticamente,
   devagar, em loop. Pasta: assets/images/bannerInit/. */
const HERO_BANNER = [
  { image: "assets/images/bannerInit/1.1.jpg", alt: "Doces artesanais da Karen Caroline" },
  { image: "assets/images/bannerInit/1.2.jpg", alt: "Seleção de doces da Karen Caroline" },
  { image: "assets/images/bannerInit/1.3.png", alt: "Doces finos da Karen Caroline" },
];

/* -------------------------- Bolos de aniversário -------------------------
   Fotos reais de bolos de aniversário, exibidas num carrossel (banner que
   desliza para o lado). Pasta: assets/images/birthday cakes/. */
const BIRTHDAY_CAKES = [
  { image: "assets/images/birthday cakes/bolo-01.jpg", alt: "Bolo de aniversário artesanal da Karen Caroline" },
  { image: "assets/images/birthday cakes/bolo-02.png", alt: "Bolo de aniversário decorado" },
  { image: "assets/images/birthday cakes/bolo-03.jpg", alt: "Bolo de aniversário artesanal" },
  { image: "assets/images/birthday cakes/bolo-04.jpg", alt: "Bolo de aniversário personalizado" },
  { image: "assets/images/birthday cakes/bolo-05.jpg", alt: "Bolo de aniversário recheado" },
  { image: "assets/images/birthday cakes/bolo-06.jpg", alt: "Bolo de aniversário decorado à mão" },
  { image: "assets/images/birthday cakes/bolo-07.jpg", alt: "Bolo de aniversário feito sob encomenda" },
];

/* ----------------------- Janela de datas (sazonais) -----------------------
   Cada coleção fica visível a partir de 1 mês e meio (45 dias) antes da data
   comemorativa, e some no dia seguinte à data. A data de cada coleção é
   calculada por ano:
   - Natal: 25 de dezembro (fixo).
   - Dia dos Namorados: 12 de junho (fixo, Brasil).
   - Páscoa: domingo de Páscoa (móvel — algoritmo de Meeus/Gauss).
   - Dia das Mães: 2º domingo de maio (móvel).
   A antecedência é configurável por coleção via "leadDays". */
const SEASON_DEFAULT_LEAD_DAYS = 45; // 1 mês e meio.

// Domingo de Páscoa (algoritmo "Anonymous Gregorian"/Meeus) para um ano.
function easterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3 = março, 4 = abril
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

// Nº-ésimo (nth) dia-da-semana de um mês. weekday: 0 = domingo.
function nthWeekdayOfMonth(year, month, weekday, nth) {
  const first = new Date(year, month, 1);
  const offset = (weekday - first.getDay() + 7) % 7;
  return new Date(year, month, 1 + offset + (nth - 1) * 7);
}

// Data comemorativa de uma coleção para um dado ano.
function seasonDateFor(seasonId, year) {
  switch (seasonId) {
    case "natal":
      return new Date(year, 11, 25); // 25/dez
    case "namorados":
      return new Date(year, 5, 12); // 12/jun
    case "pascoa":
      return easterSunday(year);
    case "maes":
      return nthWeekdayOfMonth(year, 4, 0, 2); // 2º domingo de maio
    default:
      return null;
  }
}

// A coleção está dentro da janela (abre leadDays antes, some 1 dia depois)?
function isSeasonInWindow(season, now) {
  // forceShow: exibe a coleção fora de época (uso temporário, para prévia).
  if (season.forceShow) return true;
  now = now || new Date();
  const leadDays = season.leadDays || SEASON_DEFAULT_LEAD_DAYS;
  const DAY = 24 * 60 * 60 * 1000;
  // Verifica o ano atual e o próximo (para datas no começo do ano, ex.: Páscoa
  // em março/abril, cuja janela abre ainda no ano anterior).
  for (let y = now.getFullYear(); y <= now.getFullYear() + 1; y++) {
    const date = seasonDateFor(season.id, y);
    if (!date) continue;
    const open = new Date(date.getTime() - leadDays * DAY);
    const close = new Date(date.getTime() + 1 * DAY); // some no dia seguinte.
    if (now >= open && now <= close) return true;
  }
  return false;
}

/* ----------------------- Coleções sazonais (config) ----------------------
   Cada estação define rótulo, texto, PDF do catálogo e mensagem de
   WhatsApp. A seção só aparece dentro da janela de datas (ver acima) E
   quando há produtos ativos daquela estação. Ordem define a prioridade
   quando mais de uma estiver ativa.
   Namorados e Mães ainda não têm catálogo (pdf) nem produtos — ficam no
   código, prontos para quando houver. */
const SEASONS = [
  {
    id: "natal",
    navLabel: "Natal",
    orderLabel: "Encomendar para o Natal",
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
    navLabel: "Páscoa",
    orderLabel: "Encomendar para a Páscoa",
    eyebrow: "✦ Coleção de Páscoa ✦",
    title: "Cardápio de Páscoa",
    lead:
      "Ovos e delícias de Páscoa artesanais. Faça sua encomenda pelo WhatsApp e baixe o catálogo completo.",
    pdf: "assets/catalogs/catalogo-pascoa.pdf",
    orderMessage:
      "Olá! Gostaria de fazer uma encomenda do cardápio de Páscoa da Karen Caroline Doces.",
    order: 2,
  },
  {
    id: "namorados",
    navLabel: "Namorados",
    orderLabel: "Encomendar para o Dia dos Namorados",
    eyebrow: "✦ Dia dos Namorados ✦",
    title: "Cardápio de Dia dos Namorados",
    lead:
      "Presenteie com doçura no Dia dos Namorados. Faça sua encomenda pelo WhatsApp.",
    pdf: null, // sem catálogo ainda.
    orderMessage:
      "Olá! Gostaria de fazer uma encomenda do cardápio de Dia dos Namorados da Karen Caroline Doces.",
    order: 3,
  },
  {
    id: "maes",
    navLabel: "Dia das Mães",
    orderLabel: "Encomendar para o Dia das Mães",
    eyebrow: "✦ Dia das Mães ✦",
    title: "Cardápio de Dia das Mães",
    lead:
      "Doces especiais para o Dia das Mães. Faça sua encomenda pelo WhatsApp.",
    pdf: null, // sem catálogo ainda.
    orderMessage:
      "Olá! Gostaria de fazer uma encomenda do cardápio de Dia das Mães da Karen Caroline Doces.",
    order: 4,
  },
];

// Coleções sazonais que estão dentro da janela de datas agora.
function activeSeasons(now) {
  return SEASONS.filter(function (s) {
    return isSeasonInWindow(s, now);
  }).sort(function (a, b) {
    return (a.order || 0) - (b.order || 0);
  });
}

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
/* ------------------------- Cardápio padrão (download) ---------------------
   Catálogo de doces do dia a dia (trufas, palhas, bolos, etc.). Usado no
   botão "Baixar cardápio" da seção de produtos. */
const MENU_CATALOG = {
  file: "assets/catalogs/Cardápio 2026.jpg",
  label: "Baixar cardápio",
};

window.KCD = window.KCD || {};
window.KCD.data = {
  CATEGORIES: CATEGORIES,
  PRODUCTS: PRODUCTS,
  FEATURES: FEATURES,
  ORDER_TYPES: ORDER_TYPES,
  GALLERY: GALLERY,
  HERO_BANNER: HERO_BANNER,
  BIRTHDAY_CAKES: BIRTHDAY_CAKES,
  SEASONS: SEASONS,
  MENU_CATALOG: MENU_CATALOG,
};
window.KCD.catalog = {
  activeProducts: activeProducts,
  regularProducts: regularProducts,
  featuredProducts: featuredProducts,
  productsByCategory: productsByCategory,
  seasonalProducts: seasonalProducts,
  activeCategories: activeCategories,
  activeSeasons: activeSeasons,
  isSeasonInWindow: isSeasonInWindow,
  seasonDateFor: seasonDateFor,
};
