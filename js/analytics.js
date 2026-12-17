/* ==========================================================================
   Karen Caroline Doces — Camada de medição (Analytics)
   Preparada para Google Analytics 4, SEM ID de medição definido ainda.

   COMO ATIVAR (quando houver a conta GA4):
   1. Adicione no <head> do index.html o snippet do gtag com o seu ID:
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXX"></script>
        <script>
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXX');
        </script>
   2. Pronto: os eventos abaixo passam a ser enviados automaticamente.

   Enquanto não houver GA4, os eventos são apenas registrados no console
   (modo debug), sem quebrar nada.
   ========================================================================== */

(function () {
  "use strict";

  const DEBUG = true; // loga no console enquanto o GA4 não está configurado.

  /**
   * Envia um evento de medição.
   * @param {string} name   Nome do evento (ex.: "click_whatsapp").
   * @param {Object} [params] Parâmetros extras.
   */
  function track(name, params) {
    const payload = params || {};
    if (typeof window.gtag === "function") {
      window.gtag("event", name, payload);
    }
    if (DEBUG) {
      // eslint-disable-next-line no-console
      console.debug("[analytics]", name, payload);
    }
  }

  window.KCD = window.KCD || {};
  window.KCD.track = track;
})();
