# Produto — Karen Caroline Doces

## Nome

Karen Caroline Doces.

## Segmento

Confeitaria artesanal.

## Objetivo

Atrair clientes e converter visitas em pedidos pelo WhatsApp. O site é uma
vitrine institucional que apresenta a marca, os produtos e conduz o
visitante à ação (pedido ou orçamento) pelo WhatsApp e Instagram.

## Público

- Consumidores de doces em geral.
- Pessoas que procuram presentes.
- Clientes que desejam encomendar produtos para festas e ocasiões
  especiais.

## Canais de conversão

- **WhatsApp** — canal principal de pedidos e orçamentos.
- **Instagram** — vitrine e reforço de marca.

## Informações comerciais (confirmadas)

- **Nome completo:** Karen Caroline Doces Artesanais.
- **WhatsApp:** (31) 98677-9164 — https://wa.me/5531986779164
- **Instagram:** @kc_docesartesanais
- **Endereço:** Alameda de Ibirité, 630, Castanheira, Belo Horizonte – MG.
- **Horário:** Segunda a sexta, das 09h às 19h.
- **Pagamentos:** Pix e dinheiro.
- **Entregas:** consultar disponibilidade e valores pelo WhatsApp.
- **Regiões atendidas:** Barreiro, Belo Horizonte, Ibirité, Contagem,
  Betim e região metropolitana.
- **Localização (mapa):** https://maps.app.goo.gl/iX84n2bpN7UbagF27

> Fonte única de verdade no código: `js/business.js`. Não divulgar como
> endereço comercial locais de trabalho onde eventualmente ocorrem vendas.

## Catálogo e preços confirmados

Catálogo em `js/products.js` (renderizado dinamicamente). Cada produto tem
`isActive` para ativar/desativar sem tocar no HTML; sazonais usam
`isSeasonal` + `season` e ficam `isActive: false` fora de época.

| Produto                          | Preço               |
| -------------------------------- | ------------------- |
| Trufas                           | R$ 5,00             |
| Palha italiana tradicional/Ninho | R$ 6,50             |
| Palha chocolatudo                | R$ 9,50             |
| Alfajor                          | R$ 10,00            |
| Brownie                          | a partir de R$ 8,00 |
| Bombom de coração                | R$ 9,00             |
| Mousse de maracujá               | R$ 12,00            |
| Bolo de pote                     | R$ 15,00            |
| Copo da felicidade               | a partir de R$ 15,00|

Produtos sem preço confirmado (ex.: bombom aberto de morango, doces finos,
morango do amor) exibem "Sob consulta" — **nunca inventar valores**.
Produtos de Natal/Páscoa são sazonais e não ficam ativos o ano todo.

### Coleção de Natal (ativa na temporada)

Seção dedicada (`#natal`), renderizada só quando há produtos `season:
"natal"` ativos. Preços do cardápio oficial de Natal:

| Item                                  | Preço                |
| ------------------------------------- | -------------------- |
| Chocotones trufados (P/M/G)           | a partir de R$ 45,90 |
| Delícia de Ferrero Rocher (1L)        | R$ 135,90            |
| Delícia de Abacaxi (1L)               | R$ 125,90            |
| Delícia de Ouro Branco (1L)           | R$ 115,90            |
| Maracujá Trufado (1L)                 | R$ 110,00            |
| Torta de limão (1L)                   | R$ 85,90             |
| Bombom aberto de Uva / Morango (1L)   | R$ 85,90             |
| Alfajores (lembrancinha, un.)         | R$ 12,00             |
| Brownie recheado / Bombons (un.)      | R$ 15,00             |

Sobremesas de 1L servem de 4 a 6 pessoas. Lembrancinhas têm preço
promocional a partir de 30 unidades. Para esconder a coleção fora de época,
basta marcar os itens `season: "natal"` como `isActive: false`.

### Coleções sazonais — como funcionam

- Config em `SEASONS` (`js/products.js`): rótulo, texto, PDF do catálogo e
  mensagem de WhatsApp de cada estação.
- Cada seção (`#natal`, `#pascoa`) só aparece quando há produtos daquela
  estação com `isActive: true`. Caso contrário, nem a seção nem o link do
  menu são exibidos.
- Cada seção tem botão **Encomendar** (WhatsApp) + **Baixar catálogo (PDF)**
  (`assets/catalogs/`).
- **Páscoa está ATIVADA temporariamente** para pré-visualização, mesmo fora
  de época. Para ocultar, marque os itens `season: "pascoa"` como
  `isActive: false`. Produtos de Páscoa sem preço confirmado exibem
  "Sob consulta".

## História da marca

A Karen começou a produzir doces pela necessidade de uma renda, mas também
pela paixão por cozinhar. No início, não acreditava muito que conseguiria
transformar aquilo em um negócio. Com incentivo e persistência, decidiu
começar. Aos poucos, conquistou clientes recorrentes e passou a receber
encomendas para datas especiais. O tom do texto deve ser natural,
acolhedor e elegante — sem exageros nem romantização artificial.

## Escopo desta versão

- Site institucional estático (sem backend, banco de dados, carrinho ou
  checkout).
- Catálogo informativo com direcionamento ao WhatsApp para pedidos.
- Dados comerciais confirmados no briefing — nada é inventado (nem preços,
  nem avaliações, nem certificações).
