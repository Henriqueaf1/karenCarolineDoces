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

  function brl(value) {
    return "R$ " + value.toFixed(2).replace(".", ",");
  }

  // Formata preço no padrão brasileiro. Aceita:
  // - price (número): "R$ 6,50" (ou "A partir de R$ ..." com priceFrom).
  // - sizes (array {label, price}): usa o menor como "A partir de R$ ...".
  function formatPrice(product) {
    if (Array.isArray(product.sizes) && product.sizes.length) {
      const min = product.sizes.reduce(function (acc, s) {
        return s.price < acc ? s.price : acc;
      }, product.sizes[0].price);
      return product.sizes.length > 1 ? "A partir de " + brl(min) : brl(min);
    }
    if (typeof product.price !== "number") return "Sob consulta";
    return (product.priceFrom ? "A partir de " : "") + brl(product.price);
  }

  // Texto com a tabela de tamanhos/preços (ex.: "250g R$ 45,00 · 350g R$ 60,00").
  function sizesText(product) {
    if (!Array.isArray(product.sizes) || !product.sizes.length) return "";
    return product.sizes
      .map(function (s) {
        return s.label + " " + brl(s.price);
      })
      .join(" · ");
  }

  // Mensagem de encomenda do produto. Usa a mensagem personalizada
  // (p.waMessage) quando definida em products.js; senão, monta uma padrão
  // com o nome do produto.
  function orderMessage(product) {
    if (product && typeof product.waMessage === "string" && product.waMessage) {
      return product.waMessage;
    }
    const name = product && product.name ? product.name : "";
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

  // Limite de caracteres da descrição antes de truncar com "ver mais".
  const DESC_LIMIT = 90;

  // Cria o card de um produto.
  function productCard(p) {
    const card = el("article", "product-card reveal");
    const price = formatPrice(p);
    const orderUrl = waLink(orderMessage(p));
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
      '<p class="product-card__desc"></p>' +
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

    // Descrição com limite de caracteres + alternador "ver mais / ver menos".
    // Quando há tamanhos, a tabela entra no fim da descrição (aparece ao
    // expandir "ver mais").
    const descEl = card.querySelector(".product-card__desc");
    const sizes = sizesText(p);
    const full = (p.description || "") + (sizes ? " Tamanhos: " + sizes + "." : "");
    if (full.length > DESC_LIMIT) {
      // Corta no último espaço antes do limite, sem partir palavras.
      let cut = full.slice(0, DESC_LIMIT);
      const sp = cut.lastIndexOf(" ");
      if (sp > 40) cut = cut.slice(0, sp);
      const shortText = cut.replace(/[\s.,;:]+$/, "") + "… ";
      let expanded = false;

      const toggle = el("button", "product-card__toggle");
      toggle.type = "button";

      function render() {
        descEl.textContent = expanded ? full + " " : shortText;
        toggle.textContent = expanded ? "ver menos" : "ver mais";
        toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
        descEl.appendChild(toggle);
      }
      toggle.addEventListener("click", function () {
        expanded = !expanded;
        render();
      });
      render();
    } else {
      descEl.textContent = full;
    }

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
    const STEP = 8; // quantos cards por "página" (destaques mostra 8).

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

    // Botão de download do cardápio padrão ao lado do "Quero encomendar".
    const menu = data.MENU_CATALOG;
    const ctaBox = document.getElementById("produtosCta");
    if (ctaBox && menu && menu.file) {
      const dl = el("a", "btn btn--outline");
      dl.setAttribute("href", menu.file);
      dl.setAttribute("download", "");
      dl.setAttribute("target", "_blank");
      dl.setAttribute("rel", "noopener");
      dl.innerHTML = DOWNLOAD_ICON + " " + esc(menu.label || "Baixar cardápio");
      ctaBox.appendChild(dl);
    }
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
    if (!host || !catalog.seasonalProducts) return;

    // Só as coleções dentro da janela de datas (abre 1 mês e meio antes).
    const seasons = catalog.activeSeasons
      ? catalog.activeSeasons()
      : (data.SEASONS || []);
    if (!seasons.length) return;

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
        order.textContent = season.orderLabel || ("Encomendar " + season.title);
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
        const label = season.navLabel || season.title;
        navLinks.push('<a href="#' + season.id + '">' + label + "</a>");

        applyReveal(grid.querySelectorAll(".reveal"));
      });

    // Mostra no menu um link para cada coleção sazonal ativa.
    if (navItem && navLinks.length) {
      navItem.innerHTML = navLinks.join("");
      navItem.hidden = false;
    }
  }

  /**
   * Banner da tela inicial (hero): passa automaticamente, devagar, pelas
   * imagens em loop, com transição suave (crossfade). Sem controles — é
   * um banner ambiente.
   */
  function renderHeroBanner() {
    const host = document.getElementById("heroBanner");
    if (!host) return;
    const items = data.HERO_BANNER || [];
    if (!items.length) {
      host.hidden = true;
      return;
    }

    const slides = items.map(function (it, i) {
      const slide = el("div", "hero-banner__slide");
      if (i === 0) slide.classList.add("is-active");
      slide.innerHTML =
        '<img src="' +
        esc(it.image) +
        '" alt="' +
        esc(it.alt) +
        '" ' +
        (i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') +
        ' draggable="false" />';
      host.appendChild(slide);
      return slide;
    });

    if (items.length < 2) return; // uma só imagem: nada para passar.

    let current = 0;

    function show(index) {
      slides[current].classList.remove("is-active");
      current = ((index % slides.length) + slides.length) % slides.length;
      slides[current].classList.add("is-active");
    }

    // Setas parcialmente transparentes para passar manualmente.
    const prev = el("button", "hero-banner__arrow hero-banner__arrow--prev");
    prev.type = "button";
    prev.setAttribute("aria-label", "Imagem anterior");
    prev.innerHTML =
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
    const next = el("button", "hero-banner__arrow hero-banner__arrow--next");
    next.type = "button";
    next.setAttribute("aria-label", "Próxima imagem");
    next.innerHTML =
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    host.appendChild(prev);
    host.appendChild(next);

    let timer = null;
    function startAuto() {
      if (reduceMotion) return; // respeita preferência de menos movimento.
      stopAuto();
      timer = setInterval(function () {
        show(current + 1);
      }, 5000); // devagar: troca a cada 5s.
    }
    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    prev.addEventListener("click", function () {
      show(current - 1);
      startAuto(); // reinicia o tempo após interação manual.
    });
    next.addEventListener("click", function () {
      show(current + 1);
      startAuto();
    });

    startAuto();
  }

  /**
   * Carrossel de bolos de aniversário: um bolo por vez, deslizando para o
   * lado via transform (translateX) — movimento suave, sem travar. Dá a
   * volta (loop) ao passar do último. Clicar numa foto abre em tela cheia
   * (lightbox). Navegação por setas, pontos, arrastar/swipe e teclado.
   */
  function renderCakesCarousel() {
    const host = document.getElementById("cakesCarousel");
    if (!host) return;
    const items = data.BIRTHDAY_CAKES || [];
    if (!items.length) {
      host.hidden = true;
      return;
    }

    // Janela que recorta + trilho que translada.
    const viewport = el("div", "carousel__viewport");
    const track = el("div", "carousel__track");
    items.forEach(function (c, i) {
      const slide = el("figure", "carousel__slide");
      slide.setAttribute("role", "group");
      slide.setAttribute("aria-roledescription", "slide");
      slide.setAttribute("aria-label", i + 1 + " de " + items.length);
      slide.innerHTML =
        '<img src="' +
        esc(c.image) +
        '" alt="' +
        esc(c.alt) +
        '" loading="lazy" draggable="false" />';
      // Clique abre a foto inteira.
      slide.addEventListener("click", function () {
        openLightbox(c.image, c.alt);
      });
      track.appendChild(slide);
    });
    viewport.appendChild(track);
    host.appendChild(viewport);

    // Setas de navegação.
    const prev = el("button", "carousel__arrow carousel__arrow--prev");
    prev.type = "button";
    prev.setAttribute("aria-label", "Ver bolo anterior");
    prev.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
    const next = el("button", "carousel__arrow carousel__arrow--next");
    next.type = "button";
    next.setAttribute("aria-label", "Ver próximo bolo");
    next.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    host.appendChild(prev);
    host.appendChild(next);

    // Container dos pontos (um por página). Reconstruído conforme o nº de
    // bolos por página muda (3 no desktop, 2 no tablet, 1 no celular).
    const dots = el("div", "carousel__dots");
    host.appendChild(dots);

    let current = 0; // índice da página.
    let dotBtns = [];

    // Quantos bolos cabem por página, a partir da largura real dos slides.
    function perPage() {
      const first = track.children[0];
      if (!first) return 1;
      const slideW = first.getBoundingClientRect().width;
      const viewW = viewport.getBoundingClientRect().width;
      return Math.max(1, Math.round(viewW / slideW));
    }

    function pageCount() {
      return Math.ceil(items.length / perPage());
    }

    function buildDots() {
      const count = pageCount();
      dots.innerHTML = "";
      dotBtns = [];
      for (let i = 0; i < count; i++) {
        const d = el("button", "carousel__dot");
        d.type = "button";
        d.setAttribute("aria-label", "Ir para a página " + (i + 1));
        (function (idx) {
          d.addEventListener("click", function () {
            goTo(idx);
          });
        })(i);
        dots.appendChild(d);
        dotBtns.push(d);
      }
    }

    // Deslocamento (px) da página atual, a partir do 1º slide dela.
    function baseOffset() {
      const firstIndex = current * perPage();
      const slideEl = track.children[firstIndex];
      return slideEl ? slideEl.offsetLeft : 0;
    }

    function update() {
      track.style.transform = "translateX(" + -baseOffset() + "px)";
      dotBtns.forEach(function (d, i) {
        d.classList.toggle("is-active", i === current);
      });
    }

    // Dá a volta: depois da última página volta à primeira, e vice-versa.
    function goTo(index) {
      const count = pageCount();
      current = ((index % count) + count) % count;
      update();
    }

    prev.addEventListener("click", function () {
      goTo(current - 1);
    });
    next.addEventListener("click", function () {
      goTo(current + 1);
    });

    // Arrastar / swipe: o trilho acompanha o dedo/mouse em tempo real e
    // "encaixa" (snap) na página mais próxima ao soltar — movimento fluido.
    let startX = 0;
    let dragging = false;
    let moved = false;

    function onStart(x) {
      startX = x;
      dragging = true;
      moved = false;
      track.classList.add("is-dragging"); // remove a transição durante o arraste.
    }
    function onMove(x) {
      if (!dragging) return;
      const dx = x - startX;
      if (Math.abs(dx) > 3) moved = true;
      track.style.transform = "translateX(" + (-baseOffset() + dx) + "px)";
    }
    function onEnd(x) {
      if (!dragging) return;
      dragging = false;
      track.classList.remove("is-dragging"); // volta a transição suave (snap).
      const dx = x - startX;
      const threshold = viewport.getBoundingClientRect().width * 0.15;
      if (dx <= -threshold) goTo(current + 1);
      else if (dx >= threshold) goTo(current - 1);
      else update(); // volta encaixado na página atual.
    }

    viewport.addEventListener("touchstart", function (e) {
      onStart(e.touches[0].clientX);
    }, { passive: true });
    viewport.addEventListener("touchmove", function (e) {
      onMove(e.touches[0].clientX);
    }, { passive: true });
    viewport.addEventListener("touchend", function (e) {
      onEnd(e.changedTouches[0].clientX);
    });
    viewport.addEventListener("mousedown", function (e) {
      e.preventDefault();
      onStart(e.clientX);
    });
    window.addEventListener("mousemove", function (e) {
      onMove(e.clientX);
    });
    window.addEventListener("mouseup", function (e) {
      onEnd(e.clientX);
    });
    // Impede que o clique de abrir o lightbox dispare logo após arrastar.
    viewport.addEventListener(
      "click",
      function (e) {
        if (moved) {
          e.stopPropagation();
          e.preventDefault();
          moved = false;
        }
      },
      true
    );

    // Teclado quando o carrossel está focado.
    host.setAttribute("tabindex", "0");
    host.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(current - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(current + 1);
      }
    });

    // Recalcula páginas e deslocamento quando a largura muda (muda o nº por
    // página: 3/2/1).
    let resizeRaf = 0;
    window.addEventListener("resize", function () {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(function () {
        resizeRaf = 0;
        const count = pageCount();
        if (current > count - 1) current = count - 1;
        buildDots();
        update();
      });
    });

    buildDots();
    update();
  }

  /* -----------------------------------------------------------------------
     Lightbox: abre uma imagem em tela cheia. Criado uma vez e reutilizado.
     ----------------------------------------------------------------------- */
  let lightboxEl = null;
  let lightboxImg = null;

  const LIGHTBOX_ZOOM_MIN = 1;
  const LIGHTBOX_ZOOM_MAX = 4;
  const LIGHTBOX_ZOOM_STEP = 0.5;
  let lightboxZoom = 1;

  function ensureLightbox() {
    if (lightboxEl) return;
    lightboxEl = el("div", "lightbox");
    lightboxEl.setAttribute("role", "dialog");
    lightboxEl.setAttribute("aria-modal", "true");
    lightboxEl.setAttribute("aria-label", "Foto ampliada");
    lightboxEl.hidden = true;

    const close = el("button", "lightbox__close");
    close.type = "button";
    close.setAttribute("aria-label", "Fechar");
    close.innerHTML = "&times;";

    // Área rolável que contém a imagem (permite ver a foto ampliada).
    const stage = el("div", "lightbox__stage");
    lightboxImg = el("img", "lightbox__img");
    lightboxImg.setAttribute("alt", "");
    stage.appendChild(lightboxImg);

    // Controle de zoom: − / nível / +.
    const zoom = el("div", "lightbox__zoom");
    const zoomOut = el("button", "lightbox__zoombtn");
    zoomOut.type = "button";
    zoomOut.setAttribute("aria-label", "Diminuir zoom");
    zoomOut.textContent = "−";
    const zoomLabel = el("span", "lightbox__zoomlevel");
    const zoomIn = el("button", "lightbox__zoombtn");
    zoomIn.type = "button";
    zoomIn.setAttribute("aria-label", "Aumentar zoom");
    zoomIn.textContent = "+";
    zoom.appendChild(zoomOut);
    zoom.appendChild(zoomLabel);
    zoom.appendChild(zoomIn);

    lightboxEl.appendChild(close);
    lightboxEl.appendChild(stage);
    lightboxEl.appendChild(zoom);
    document.body.appendChild(lightboxEl);

    function applyZoom() {
      lightboxImg.style.transform = "scale(" + lightboxZoom + ")";
      zoomLabel.textContent = Math.round(lightboxZoom * 100) + "%";
      zoomOut.disabled = lightboxZoom <= LIGHTBOX_ZOOM_MIN;
      zoomIn.disabled = lightboxZoom >= LIGHTBOX_ZOOM_MAX;
      stage.classList.toggle("is-zoomed", lightboxZoom > 1);
    }
    lightboxEl._applyZoom = applyZoom;

    function setZoom(z) {
      lightboxZoom = Math.min(LIGHTBOX_ZOOM_MAX, Math.max(LIGHTBOX_ZOOM_MIN, z));
      applyZoom();
    }
    zoomOut.addEventListener("click", function () {
      setZoom(lightboxZoom - LIGHTBOX_ZOOM_STEP);
    });
    zoomIn.addEventListener("click", function () {
      setZoom(lightboxZoom + LIGHTBOX_ZOOM_STEP);
    });
    // Clique na imagem alterna entre tamanho normal e ampliado.
    lightboxImg.addEventListener("click", function (e) {
      e.stopPropagation();
      setZoom(lightboxZoom > 1 ? LIGHTBOX_ZOOM_MIN : 2);
    });
    // Zoom pela roda do mouse.
    stage.addEventListener("wheel", function (e) {
      e.preventDefault();
      setZoom(lightboxZoom + (e.deltaY < 0 ? LIGHTBOX_ZOOM_STEP : -LIGHTBOX_ZOOM_STEP));
    }, { passive: false });

    function hide() {
      lightboxEl.hidden = true;
      lightboxEl.classList.remove("is-open");
      document.body.style.overflow = "";
    }
    close.addEventListener("click", hide);
    lightboxEl.addEventListener("click", function (e) {
      if (e.target === lightboxEl || e.target === stage) hide();
    });
    document.addEventListener("keydown", function (e) {
      if (lightboxEl.hidden) return;
      if (e.key === "Escape") hide();
      else if (e.key === "+" || e.key === "=") setZoom(lightboxZoom + LIGHTBOX_ZOOM_STEP);
      else if (e.key === "-") setZoom(lightboxZoom - LIGHTBOX_ZOOM_STEP);
    });
  }

  function openLightbox(src, alt) {
    ensureLightbox();
    lightboxImg.setAttribute("src", src);
    lightboxImg.setAttribute("alt", alt || "");
    lightboxZoom = 1;
    if (lightboxEl._applyZoom) lightboxEl._applyZoom();
    lightboxEl.hidden = false;
    // Força reflow para a transição de abertura.
    void lightboxEl.offsetWidth;
    lightboxEl.classList.add("is-open");
    document.body.style.overflow = "hidden";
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
        // Dispara um pouco antes do elemento entrar por completo, para um
        // efeito fluido conforme a pessoa rola.
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
    }
    nodes.forEach(function (n) {
      revealObserver.observe(n);
    });
  }

  // Aplica um atraso escalonado (stagger) a itens irmãos, para entrarem em
  // sequência em vez de todos de uma vez.
  function staggerReveal(nodes, step) {
    if (reduceMotion) return;
    Array.prototype.forEach.call(nodes, function (n, i) {
      n.style.setProperty("--reveal-delay", i * (step || 70) + "ms");
    });
  }

  function initScrollReveal() {
    // Marca blocos estruturais para animarem ao rolar (além dos que já têm
    // a classe .reveal, como cards e itens de lista).
    const autoSelectors = [
      ".section__head",
      ".hero__content",
      ".encomendas__content",
      ".encomendas__media",
      ".historia__media",
      ".historia__content",
      ".contato__content",
      ".contato__map",
      ".produtos__cta",
      ".product-filters",
      ".carousel",
    ];
    document.querySelectorAll(autoSelectors.join(",")).forEach(function (n) {
      n.classList.add("reveal");
    });

    // Stagger nos grupos de itens já renderizados.
    staggerReveal(document.querySelectorAll("#productGrid .product-card"), 70);
    staggerReveal(document.querySelectorAll("#featuresList .feature"), 90);
    document.querySelectorAll(".section--seasonal .product-grid").forEach(function (g) {
      staggerReveal(g.querySelectorAll(".product-card"), 70);
    });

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
    renderHeroBanner();
    renderFeatures();
    renderProducts();
    renderSeasonal();
    renderOrderTypes();
    renderCakesCarousel();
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
