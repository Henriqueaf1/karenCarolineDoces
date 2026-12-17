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
    data.FEATURES.forEach(function (f, i) {
      const li = el("li", "feature reveal");
      const index = String(i + 1).padStart(2, "0");
      li.innerHTML =
        '<span class="feature__index">' +
        index +
        "</span>" +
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

  // Ícone de download (reutilizado nos botões de PDF).
  const DOWNLOAD_ICON =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke-linecap="round"/></svg>';

  /**
   * Renderiza as coleções sazonais (Natal, Páscoa...) a partir de SEASONS.
   * Cada estação só aparece se tiver produtos ativos. Cada seção tem:
   * grade de produtos, botão de encomenda (WhatsApp) e botão de download
   * do catálogo em PDF ao lado.
   */
  function renderSeasonal() {
    const host = document.getElementById("seasonalSections");
    const seasons = data.SEASONS || [];
    if (!host || !catalog.seasonalProducts || !seasons.length) return;

    const navItem = document.getElementById("navSeasonal");
    const navLinks = [];

    seasons
      .slice()
      .sort(function (a, b) {
        return (a.order || 0) - (b.order || 0);
      })
      .forEach(function (season) {
        const items = catalog.seasonalProducts(season.id);
        if (!items.length) return; // fora de época.

        const section = el(
          "section",
          "section section--seasonal section--" + season.id
        );
        section.id = season.id;
        section.setAttribute("aria-label", season.title);

        const container = el("div", "container");

        // Cabeçalho da estação.
        const head = el("header", "section__head");
        head.innerHTML =
          '<p class="eyebrow seasonal__eyebrow">' +
          esc(season.eyebrow) +
          "</p>" +
          '<h2 class="section__title">' +
          esc(season.title) +
          "</h2>" +
          '<p class="section__lead">' +
          esc(season.lead) +
          "</p>";
        container.appendChild(head);

        // Grade de produtos.
        const grid = el("div", "product-grid");
        items.forEach(function (p) {
          grid.appendChild(productCard(p));
        });
        container.appendChild(grid);

        // CTAs: encomendar (WhatsApp) + baixar catálogo (PDF).
        const cta = el("div", "produtos__cta produtos__cta--dual");
        const order = el("a", "btn btn--primary");
        order.setAttribute("href", waLink(season.orderMessage));
        order.setAttribute("target", "_blank");
        order.setAttribute("rel", "noopener");
        order.textContent =
          "Encomendar " + (season.id === "natal" ? "para o Natal" : "para a Páscoa");
        cta.appendChild(order);

        if (season.pdf) {
          const dl = el("a", "btn btn--ghost");
          dl.setAttribute("href", season.pdf);
          dl.setAttribute("download", "");
          dl.setAttribute("target", "_blank");
          dl.setAttribute("rel", "noopener");
          dl.innerHTML = DOWNLOAD_ICON + " Baixar catálogo (PDF)";
          cta.appendChild(dl);
        }
        container.appendChild(cta);

        section.appendChild(container);
        host.appendChild(section);

        // Guarda um link de menu para esta estação ativa.
        const label = season.id === "natal" ? "Natal" : "Páscoa";
        navLinks.push('<a href="#' + season.id + '">' + label + "</a>");

        applyReveal(grid.querySelectorAll(".reveal"));
      });

    // Mostra no menu um link para cada coleção sazonal ativa.
    if (navItem && navLinks.length) {
      navItem.innerHTML = navLinks.join("");
      navItem.hidden = false;
    }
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
     Header: muda para fundo escuro ao rolar (sobre o hero começa transparente)
     ----------------------------------------------------------------------- */
  function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    function onScroll() {
      if (window.scrollY > 40) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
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
    renderSeasonal();
    renderOrderTypes();
    renderGallery();
    renderContactInfo();
    initMobileMenu();
    initContactLinks();
    initScrollReveal();
    initHeaderScroll();
    initTracking();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
