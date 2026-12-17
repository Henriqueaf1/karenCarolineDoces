/* ==========================================================================
   Karen Caroline Doces — Dados comerciais (fonte única de verdade)
   Todas as seções consomem daqui. Para alterar contato, endereço ou
   horários, edite APENAS este arquivo.
   Dados confirmados no briefing do cliente — nada inventado.
   ========================================================================== */

const BUSINESS = {
  name: "Karen Caroline Doces Artesanais",
  shortName: "Karen Caroline Doces",
  segment: "Confeitaria artesanal",

  whatsapp: {
    display: "(31) 98677-9164",
    e164: "5531986779164",
    url: "https://wa.me/5531986779164",
  },

  instagram: {
    handle: "@kc_docesartesanais",
    url: "https://www.instagram.com/kc_docesartesanais",
  },

  address: {
    street: "Alameda de Ibirité, 630",
    neighborhood: "Castanheira",
    city: "Belo Horizonte",
    state: "MG",
    full: "Alameda de Ibirité, 630, Castanheira, Belo Horizonte – MG",
    mapsUrl: "https://maps.app.goo.gl/iX84n2bpN7UbagF27",
  },

  hours: {
    days: "Segunda a sexta",
    time: "09h às 19h",
    full: "Segunda a sexta, das 09h às 19h",
  },

  payments: ["Pix", "Dinheiro"],

  delivery: "Consultar disponibilidade e valores pelo WhatsApp.",

  serviceAreas: [
    "Belo Horizonte",
    "Barreiro",
    "Ibirité",
    "Contagem",
    "Betim",
    "Região metropolitana",
  ],
};

/**
 * Monta uma URL do WhatsApp com mensagem pré-preenchida opcional.
 * @param {string} [message]
 * @returns {string}
 */
function whatsappLink(message) {
  if (!message) return BUSINESS.whatsapp.url;
  return BUSINESS.whatsapp.url + "?text=" + encodeURIComponent(message);
}

// Exposição global (sem módulos/bundler).
window.KCD = window.KCD || {};
window.KCD.business = BUSINESS;
window.KCD.whatsappLink = whatsappLink;
