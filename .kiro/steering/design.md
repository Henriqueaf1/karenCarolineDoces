# Design — Karen Caroline Doces

## Direção visual

Identidade **premium, editorial e minimalista**. A apresentação deve
transmitir sofisticação, qualidade artesanal, delicadeza, personalidade e
confiança.

- Referência estética: confeitaria sofisticada (inspiração no site KĀYA e
  nas referências abaixo), usada **apenas como inspiração** — sem copiar
  layout, logotipo ou elementos proprietários.
- Bastante espaço em branco, imagens grandes, composição elegante e
  elementos discretos.
- Evitar aparência de template genérico de confeitaria.

### Referências visuais adicionais (fornecidas pelo cliente)

- **Pierre Marcolini / Blondel:** fundos claros (off-white/creme),
  navegação espaçada em serifada, produtos fotografados sobre fundo
  neutro, tipografia refinada, links sublinhados discretos.
- **XOCOEL (Bean-to-Bar):** hero com composição de vários doces espalhados
  sobre fundo bege/taupe, título serifado grande, CTA discreto com borda
  fina e cantos arredondados.
- **Pati Piva:** embalagem branca com dourado, luz natural, tom editorial.

Padrões extraídos: fundos claros predominando, chocolate profundo em
seções de contraste, dourado/caramelo apenas em detalhes, CTAs discretos
(borda fina ou preenchimento caramelo), muito respiro e fotografia grande.

## Paleta de cores

Definida como custom properties em `css/styles.css`:

| Cor                 | Hex       | Variável CSS          |
| ------------------- | --------- | --------------------- |
| Chocolate profundo  | `#241713` | `--color-chocolate`   |
| Marrom secundário   | `#38251F` | `--color-brown`       |
| Creme               | `#F5EFE6` | `--color-cream`       |
| Off-white           | `#FCFAF6` | `--color-offwhite`    |
| Caramelo            | `#B77B4B` | `--color-caramel`     |
| Dourado discreto    | `#C6A36A` | `--color-gold`        |
| Texto escuro        | `#211915` | `--color-text-dark`   |
| Texto claro         | `#F8F3EC` | `--color-text-light`  |

## Tipografia

- **Títulos:** serifada elegante — **Playfair Display** (ou **Cormorant
  Garamond** como alternativa). Variável `--font-serif`.
- **Textos e elementos funcionais:** **Inter**. Variável `--font-sans`.
- Priorizar carregamento otimizado das fontes (subsets, `display=swap`,
  `preconnect`), com fallback para fontes do sistema.

## Responsividade

- CSS moderno: Grid, Flexbox e media queries.
- Funcionar bem em smartphones, tablets e desktops.
- Imagens responsivas com dimensões definidas e lazy loading fora da
  primeira dobra.

## Padrões de componentes visuais

- **Botões (CTA):** cantos arredondados, caramelo como cor de destaque,
  estados de `hover` e `focus` visíveis.
- **Cards:** bordas arredondadas, imagem em destaque, sombra sutil.
- **Seções:** largura máxima contida (`--container-max`), padding vertical
  generoso, alternância de fundos (chocolate / creme / off-white).
- **Movimento:** animações discretas e suaves, sempre respeitando
  `prefers-reduced-motion`.

## Escala e espaçamento

Tokens fluidos definidos em `css/styles.css` (`--fs-*` para tipografia,
`--space-*` para espaçamentos, `--radius-*` para bordas), para manter
consistência entre as seções.
