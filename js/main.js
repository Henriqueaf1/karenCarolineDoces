/* ==========================================================================
   Karen Caroline Doces — Script principal
   Interações e renderização da estrutura visual (Script 02).
   HTML/CSS/JS puro, sem frameworks nem bibliotecas externas.
   ========================================================================== */

(function () {
  "use strict";

  const data = (window.KCD && window.KCD.data) || {};

  /* -----------------------------------------------------------------------
     Ícones SVG inline (traço fino) para os diferenciais.
     Decorativos: marcados com aria-hidden.
     ----------------------------------------------------------------------- */
  const ICONS = {
    hands:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11V6a1.5 1.5 0 0 1 3 0v4"/><path d="M10 10V5a1.5 1.5 0 0 1 3 0v5"/><path d="M13 10V6.5a1.5 1.5 0 0 1 3 0V13a6 6 0 0 1-6 6h-1a5 5 0 0 1-3.6-1.5L2.5 14"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z"/></svg>',
    sparkles:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/></svg>',
    gift:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M4 12v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8"/><path d="M12 8S10.5 3 8 4.5 9 8 12 8zM12 8s1.5-5 4-3.5S15 8 12 8z"/></svg>',
  };

  const catalog = (window.KCD && window.KCD.catalog) || {};
  const waLink =
    (window.KCD && window.KCD.whatsappLink) ||
    function () {
      return "#";
    };

  /* -----------------------------------------------------------------------
     Helpers
     ----------------------------------------------------------------------- */
  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  // Escapa texto para uso seguro em HTML.
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Formata preço no padrão brasileiro (R$ 6,50 / A partir de R$ 8,00).
  function formatPrice(product) {
    if (typeof product.price !== "number") return "Sob consulta";
    const value = product.price.toFixed(2).replace(".", ",");
    return (product.priceFrom ? "A partir de R$ " : "R$ ") + value;
  }

  // Monta a mensagem de encomenda com o nome do produto.
  function orderMessage(name) {
    return "Olá! Gostaria de saber mais sobre o produto " + name + ".";
  }

  /* -----------------------------------------------------------------------
     Renderização das seções
     ----------------------------------------------------------------------- */
  function renderFeatures() {
    const list = document.getElementById("featuresList");
    if (!list || !data.FEATURES) return;
    data.FEATURES.forEach(function (f) {
      const li = el("li", "feature reveal");
      li.innerHTML =
        '<span class="feature__icon">' +
        (ICONS[f.icon] || "") +
        "</span>" +
        '<h3 class="feature__title">' +
        f.title +
        "</h3>" +
        '<p class="feature__text">' +
        f.text +
        "</p>";
      list.appendChild(li);
    });
  }

  // Cria o card de um produto.
  function productCard(p) {
    const card = el("article", "product-card reveal");
    const price = formatPrice(p);
    const orderUrl = waLink(orderMessage(p.name));
    card.innerHTML =
      '<div class="product-card__media">' +
      '<img src="' +
      esc(p.image) +
      '" alt="' +
      esc(p.name) +
      '" width="600" height="600" loading="lazy" />' +
      "</div>" +
      '<div class="product-card__body">' +
      '<h3 class="product-card__name">' +
      esc(p.name) +
      "</h3>" +
      '<p class="product-card__desc">' +
      esc(p.description || "") +
      "</p>" +
      '<div class="product-card__foot">' +
      '<span class="product-card__price">' +
      price +
      "</span>" +
      '<a class="product-card__order" href="' +
      esc(orderUrl) +
      '" target="_blank" rel="noopener" aria-label="Encomendar ' +
      esc(p.name) +
      ' no WhatsApp">Encomendar</a>' +
      "</div>" +
      "</div>";
    return card;
  }

  /**
   * Renderiza o catálogo:
   * - Filtros por categoria (mostra destaques por padrão).
   * - Botão "ver mais" quando há muitos produtos numa visão.
   */
  function renderProducts() {
    const grid = document.getElementById("productGrid");
    if (!grid || !catalog.activeProducts) return;

    const filtersBox = document.getElementById("productFilters");
    const moreBox = document.getElementById("productMore");
    const STEP = 6; // quantos cards por "página".

    const categories = catalog.activeCategories ? catalog.activeCategories() : [];
    let currentFilter = "destaques";
    let shown = STEP;

    // Retorna a lista conforme o filtro atual.
    function currentList() {
      if (currentFilter === "destaques") {
        const feat = catalog.featuredProducts();
        return feat.length ? feat : catalog.activeProducts();
      }
      if (currentFilter === "todos") return catalog.regularProducts();
      return catalog.productsByCategory(currentFilter);
    }

    function draw() {
      const list = currentList();
      const visible = list.slice(0, shown);
      grid.innerHTML = "";
      visible.forEach(function (p) {
        grid.appendChild(productCard(p));
      });

      // Botão "ver mais".
      if (moreBox) {
        moreBox.innerHTML = "";
        if (list.length > shown) {
          const btn = el("button", "btn btn--outline", "Ver mais doces");
          btn.type = "button";
          btn.addEventListener("click", function () {
            shown += STEP;
            draw();
          });
          moreBox.appendChild(btn);
        }
      }
      // Reaplica o reveal aos novos cards.
      applyReveal(grid.querySelectorAll(".reveal"));
    }

    // Filtros (chips).
    if (filtersBox) {
      filtersBox.innerHTML = "";
      const defs = [{ id: "destaques", name: "Destaques" }]
        .concat(categories.map(function (c) {
          return { id: c.id, name: c.name };
        }))
        .concat([{ id: "todos", name: "Ver tudo" }]);

      defs.forEach(function (d) {
        const chip = el("button", "chip", d.name);
        chip.type = "button";
        if (d.id === currentFilter) chip.classList.add("chip--active");
        chip.addEventListener("click", function () {
          currentFilter = d.id;
          shown = STEP;
          filtersBox.querySelectorAll(".chip").forEach(function (c) {
            c.classList.remove("chip--active");
          });
          chip.classList.add("chip--active");
          draw();
        });
        filtersBox.appendChild(chip);
      });
    }

    draw();
  }

  function renderOrderTypes() {
    const list = document.getElementById("encomendasList");
    if (!list || !data.ORDER_TYPES) return;
    data.ORDER_TYPES.forEach(function (name) {
      list.appendChild(el("li", null, name));
    });
  }

  /**
   * Renderiza a seção de Natal (sazonal). Só exibe a seção, o link do menu
   * e o CTA se houver produtos de Natal ativos — caso contrário permanece
   * oculta (fora de época).
   */
  function renderNatal() {
    const section = document.getElementById("natal");
    const grid = document.getElementById("natalGrid");
    if (!section || !grid || !catalog.seasonalProducts) return;

    const items = catalog.seasonalProducts("natal");
    if (!items.length) return; // fora de época: mantém hidden.

    items.forEach(function (p) {
      grid.appendChild(productCard(p));
    });

    section.hidden = false;
    const navItem = document.getElementById("navNatal");
    if (navItem) navItem.hidden = false;

    const cta = document.getElementById("ctaNatal");
    if (cta) {
      cta.setAttribute(
        "href",
        waLink(
          "Olá! Gostaria de fazer uma encomenda do cardápio de Natal da Karen Caroline Doces."
        )
      );
    }

    applyReveal(grid.querySelectorAll(".reveal"));
  }

  function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;
    const items = data.GALLERY || [];
    items.forEach(function (g) {
      const fig = el("figure", "gallery__item reveal");
      fig.innerHTML =
        '<img src="' +
        esc(g.image) +
        '" alt="' +
        esc(g.alt) +
        '" width="800" height="800" loading="lazy" />';
      grid.appendChild(fig);
    });
  }

  /* -----------------------------------------------------------------------
     Menu mobile
     ----------------------------------------------------------------------- */
  function initMobileMenu() {
    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("navMenu");
    if (!toggle || !menu) return;

    function close() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
    }
    function open() {
      menu.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Fechar menu");
    }

    toggle.addEventListener("click", function () {
      const isOpen = menu.classList.contains("is-open");
      isOpen ? close() : open();
    });

    // Fecha ao clicar num link do menu.
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", close);
    });

    // Fecha com Esc.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* -----------------------------------------------------------------------
     Animações discretas ao entrar na viewport (respeita reduced-motion)
     ----------------------------------------------------------------------- */
  let revealObserver = null;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Aplica o reveal a um conjunto de elementos (reutilizável ao renderizar
  // conteúdo dinâmico, como novos cards de produto).
  function applyReveal(nodes) {
    if (!nodes || !nodes.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) {
        n.classList.add("is-visible");
      });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
    }
    nodes.forEach(function (n) {
      revealObserver.observe(n);
    });
  }

  function initScrollReveal() {
    applyReveal(document.querySelectorAll(".reveal"));
  }

  /* -----------------------------------------------------------------------
     Informações e links de conversão (WhatsApp / Instagram / localização)
     Consome os dados comerciais reais de business.js.
     ----------------------------------------------------------------------- */
  function renderContactInfo() {
    const b = window.KCD && window.KCD.business;
    const dl = document.getElementById("contatoInfo");
    if (!b || !dl) return;

    const rows = [
      ["Endereço", b.address.full],
      ["WhatsApp", b.whatsapp.display],
      ["Instagram", b.instagram.handle],
      ["Horário", b.hours.full],
      ["Pagamento", b.payments.join(" e ")],
      ["Entregas", b.delivery],
      ["Atendemos", b.serviceAreas.join(", ")],
    ];

    rows.forEach(function (row) {
      const div = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = row[0];
      const dd = document.createElement("dd");
      dd.textContent = row[1];
      div.appendChild(dt);
      div.appendChild(dd);
      dl.appendChild(div);
    });
  }

  function initContactLinks() {
    const b = window.KCD && window.KCD.business;
    const link = (window.KCD && window.KCD.whatsappLink) || function () { return "#"; };
    if (!b) return;

    const defaultMsg =
      "Olá! Vim pelo site e gostaria de fazer um pedido com a Karen Caroline Doces.";

    // Botões de WhatsApp (flutuante + CTA de contato) com mensagem pronta.
    const fab = document.getElementById("whatsappFab");
    const cta = document.getElementById("ctaWhatsapp");
    [fab, cta].forEach(function (node) {
      if (!node) return;
      node.setAttribute("href", link(defaultMsg));
      node.setAttribute("target", "_blank");
    });

    // CTA de orçamento (seção de encomendas) → WhatsApp com mensagem própria.
    const orcamento = document.getElementById("ctaOrcamento");
    if (orcamento) {
      orcamento.setAttribute(
        "href",
        link(
          "Olá! Gostaria de solicitar um orçamento de encomenda com a Karen Caroline Doces."
        )
      );
      orcamento.setAttribute("target", "_blank");
    }

    // Instagram.
    const insta = document.getElementById("ctaInstagram");
    if (insta) {
      insta.setAttribute("href", b.instagram.url);
      insta.setAttribute("target", "_blank");
    }

    // Link do Google Maps.
    const maps = document.getElementById("ctaMaps");
    if (maps) maps.setAttribute("href", b.address.mapsUrl);

    // CTAs internos que apontavam para #encomendas/#contato permanecem como
    // navegação; o orçamento efetivo acontece pelo WhatsApp acima.

    const copy = document.getElementById("footerCopy");
    if (copy) {
      copy.textContent =
        "© " +
        new Date().getFullYear() +
        " " +
        b.name +
        ". Todos os direitos reservados.";
    }
  }

  /* -----------------------------------------------------------------------
     Medição de eventos (GA4-ready via window.KCD.track)
     Usa delegação de eventos para capturar cliques em links-chave.
     ----------------------------------------------------------------------- */
  function initTracking() {
    const track = (window.KCD && window.KCD.track) || function () {};

    document.addEventListener("click", function (e) {
      const link = e.target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") || "";

      if (href.indexOf("wa.me") !== -1 || href.indexOf("whatsapp") !== -1) {
        track("click_whatsapp", {
          location: link.id || link.className || "link",
        });
      } else if (href.indexOf("instagram.com") !== -1) {
        track("click_instagram", {});
      } else if (href.indexOf("maps.app.goo.gl") !== -1 || href.indexOf("google.com/maps") !== -1) {
        track("click_maps", {});
      }

      // Clique em "Encomendar" de um card de produto.
      const orderBtn = e.target.closest(".product-card__order");
      if (orderBtn) {
        const card = orderBtn.closest(".product-card");
        const name = card
          ? (card.querySelector(".product-card__name") || {}).textContent
          : "";
        track("click_product_order", { product: name || "" });
      }
    });

    // Navegação entre seções (observa quais seções entram na tela).
    if ("IntersectionObserver" in window) {
      const sections = document.querySelectorAll("main section[id]");
      const seen = {};
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !seen[entry.target.id]) {
              seen[entry.target.id] = true;
              track("view_section", { section: entry.target.id });
            }
          });
        },
        { threshold: 0.5 }
      );
      sections.forEach(function (s) {
        obs.observe(s);
      });
    }
  }

  /* -----------------------------------------------------------------------
     Inicialização
     ----------------------------------------------------------------------- */
  function init() {
    renderFeatures();
    renderProducts();
    renderNatal();
    renderOrderTypes();
    renderGallery();
    renderContactInfo();
    initMobileMenu();
    initContactLinks();
    initScrollReveal();
    initTracking();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
