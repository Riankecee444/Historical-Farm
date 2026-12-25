/**
 * ================================================================
 *  HISTORICAL FARM — KERANJANG, WHATSAPP ORDER & ANIMASI SCROLL
 * ================================================================
 */

(() => {
  "use strict";

  const CART_KEY = "historical_farm_cart";
  let cart = loadCart();

  const PRODUCT_ICONS = {
    egg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4.4 0 7-3.4 7-8 0-5.2-3.5-12-7-12S5 8.8 5 14c0 4.6 2.6 8 7 8z"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
    box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>`,
  };

  function formatRupiah(amount) {
    return "Rp " + Number(amount || 0).toLocaleString("id-ID");
  }

  function buildWaUrl(message) {
    const cleanPhone = String(FARM_CONFIG.whatsappNumber).replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY));
      return saved && typeof saved === "object" ? saved : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* ignore */
    }
  }

  function getCartSummary() {
    let totalItems = 0;
    let totalPrice = 0;
    const lines = [];

    FARM_CONFIG.products.forEach((p) => {
      const qty = Number(cart[p.id] || 0);
      if (qty > 0) {
        const sub = qty * p.price;
        totalItems += qty;
        totalPrice += sub;
        lines.push({ product: p, qty, subtotal: sub });
      }
    });

    return { totalItems, totalPrice, lines };
  }

  function changeQty(productId, delta) {
    const next = Math.max(0, Number(cart[productId] || 0) + delta);
    if (next === 0) {
      delete cart[productId];
    } else {
      cart[productId] = next;
    }
    saveCart();
    renderOrderPanel();
  }

  /* -----------------------------------------------------------
     Populate Static Config Content
  ----------------------------------------------------------- */
  function hydrateConfig() {
    setText("heroTagline", FARM_CONFIG.tagline);
    setText("waDisplayNumber", FARM_CONFIG.whatsappDisplay);
    setText("footerWaLink", `WhatsApp: ${FARM_CONFIG.whatsappDisplay}`);
    setText("footerHours", FARM_CONFIG.hours);
    setText("footerAddress", FARM_CONFIG.address);
    setText("yearNow", String(new Date().getFullYear()));

    const heroImg = document.getElementById("heroBgImg");
    if (heroImg) heroImg.src = FARM_CONFIG.heroImage;

    const aboutImg = document.getElementById("aboutImg");
    if (aboutImg) aboutImg.src = FARM_CONFIG.aboutImage;

    const igLink = document.getElementById("galleryIgLink");
    if (igLink) {
      igLink.href = FARM_CONFIG.instagramUrl;
      igLink.textContent = `LIHAT ${FARM_CONFIG.instagramHandle.toUpperCase()}`;
    }

    const footerIg = document.getElementById("footerIgLink");
    if (footerIg) {
      footerIg.href = FARM_CONFIG.instagramUrl;
      footerIg.textContent = `Instagram: ${FARM_CONFIG.instagramHandle}`;
    }

    // Update dynamic WhatsApp links based on cart + form inputs
    syncDirectWaLinks();
  }

  function buildOrderMessage() {
    const { totalItems, totalPrice, lines } = getCartSummary();
    if (totalItems === 0) {
      return `Halo *${FARM_CONFIG.brandName}*, saya mau tanya stok & harga telur ayam segar hari ini. Terima kasih!`;
    }

    const name = document.getElementById("buyerName")?.value.trim() || "";
    const delivery = document.getElementById("deliveryType")?.value || "Antar ke Alamat";
    const payment = document.getElementById("paymentMethod")?.value || "COD / Bayar di Tempat";
    const address = document.getElementById("buyerAddress")?.value.trim() || "";
    const note = document.getElementById("buyerNote")?.value.trim() || "";

    const itemLines = lines
      .map(
        (l) => `• ${l.product.name} (${l.qty} ${l.product.unit}) — ${formatRupiah(l.subtotal)}`
      )
      .join("\n");

    return [
      `Halo *${FARM_CONFIG.brandName}*, saya mau pesan telur ayam segar:`,
      ``,
      `*RINCIAN PESANAN*`,
      itemLines,
      `--------------------------------`,
      `*Estimasi Total:* ${formatRupiah(totalPrice)}`,
      ``,
      `*DATA PEMESAN*`,
      `Nama: ${name || "-"}`,
      `Pengambilan: ${delivery}`,
      delivery !== "Ambil di Kandang" ? `Alamat: ${address || "-"}` : null,
      `Pembayaran: ${payment}`,
      note ? `Catatan: ${note}` : null,
      ``,
      `Mohon konfirmasi ketersediaan stok & total akhir${delivery !== "Ambil di Kandang" ? " (termasuk ongkir jika ada)" : ""}. Terima kasih!`,
    ]
      .filter((line) => line !== null)
      .join("\n");
  }

  function syncDirectWaLinks() {
    const { totalItems } = getCartSummary();
    const url = buildWaUrl(buildOrderMessage());

    document.querySelectorAll(".js-direct-wa").forEach((el) => {
      el.href = url;
    });

    const mobileBtn = document.getElementById("mobileOrderBtn");
    if (mobileBtn) {
      mobileBtn.textContent = totalItems > 0 ? `Pesan WA (${totalItems})` : "Chat WA";
    }
  }

  /* -----------------------------------------------------------
     Render Products, Stats, Gallery & Order List
  ----------------------------------------------------------- */
  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    grid.innerHTML = FARM_CONFIG.products
      .map((p) => {
        const quickMsg = [
          `Halo *${FARM_CONFIG.brandName}*, saya mau pesan:`,
          ``,
          `• *${p.name}* (${formatRupiah(p.price)} / ${p.unit})`,
          ``,
          `Apakah stok tersedia hari ini? Terima kasih!`,
        ].join("\n");
        return `
          <article class="product-card reveal" data-reveal="up">
            <div>
              <div class="product-card__top">
                <div class="product-card__icon">${PRODUCT_ICONS[p.icon] || PRODUCT_ICONS.egg}</div>
                ${p.badge ? `<span class="product-card__badge">${p.badge}</span>` : ""}
              </div>
              <h3 class="product-card__title">${p.name}</h3>
              <p class="product-card__desc">${p.description}</p>
            </div>
            <div>
              <div class="product-card__price">
                ${formatRupiah(p.price)} <span>/ ${p.unit}</span>
              </div>
              <div class="product-card__actions">
                <button type="button" class="btn-add" data-add-id="${p.id}">+ Tambah</button>
                <a href="${buildWaUrl(quickMsg)}" target="_blank" rel="noopener noreferrer" class="link-wa">
                  Pesan WA ›
                </a>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderStats() {
    const grid = document.getElementById("statsGrid");
    if (!grid) return;

    grid.innerHTML = FARM_CONFIG.stats
      .map(
        (s) => `
        <div class="stat-item">
          <span class="stat-item__value" data-target="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</span>
          <span class="stat-item__label">${s.label}</span>
        </div>`
      )
      .join("");
  }

  function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;

    grid.innerHTML = FARM_CONFIG.gallery
      .map(
        (item, idx) => `
        <button type="button" class="gallery-item" data-gallery-idx="${idx}" aria-label="Lihat ${item.title}">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <span class="gallery-item__label">${item.title}</span>
        </button>`
      )
      .join("");
  }

  function renderOrderPanel() {
    const list = document.getElementById("orderItemsList");
    if (!list) return;

    list.innerHTML = FARM_CONFIG.products
      .map((p) => {
        const qty = Number(cart[p.id] || 0);
        return `
          <div class="order-row ${qty > 0 ? "is-selected" : ""}">
            <div class="order-row__info">
              <strong>${p.name}</strong>
              <small>${formatRupiah(p.price)} / ${p.unit}</small>
            </div>
            <div class="qty-control">
              <button type="button" class="qty-btn" data-qty-id="${p.id}" data-delta="-1" aria-label="Kurangi ${p.name}">−</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-btn" data-qty-id="${p.id}" data-delta="1" aria-label="Tambah ${p.name}">+</button>
            </div>
          </div>`;
      })
      .join("");

    const { totalItems, totalPrice } = getCartSummary();
    setText("orderTotalItems", `${totalItems} item dipilih`);
    setText("orderTotalPrice", formatRupiah(totalPrice));
    setText("mobileCartCount", String(totalItems));
    setText("mobileCartTotal", formatRupiah(totalPrice));
    syncDirectWaLinks();
  }

  /* -----------------------------------------------------------
     Scroll Reveal & Animated Counters
  ----------------------------------------------------------- */
  function initObservers() {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );

    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const statsGrid = document.getElementById("statsGrid");
    if (statsGrid) {
      const statsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            statsGrid.querySelectorAll(".stat-item__value").forEach((el) => {
              const target = Number(el.dataset.target);
              const suffix = el.dataset.suffix || "";
              animateCounter(el, target, suffix, 1100);
            });
            statsObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.35 }
      );
      statsObserver.observe(statsGrid);
    }
  }

  function animateCounter(el, target, suffix, duration) {
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString("id-ID") + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* -----------------------------------------------------------
     Toast Notification
  ----------------------------------------------------------- */
  function showToast(text) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("is-visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  /* -----------------------------------------------------------
     Event Bindings
  ----------------------------------------------------------- */
  function bindEvents() {
    // Sticky navbar shadow
    const navbar = document.getElementById("navbar");
    window.addEventListener(
      "scroll",
      () => {
        navbar?.classList.toggle("is-scrolled", window.scrollY > 18);
      },
      { passive: true }
    );

    // Mobile hamburger drawer
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", () => {
        const isOpen = mobileMenu.hidden;
        mobileMenu.hidden = !isOpen;
        menuToggle.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      mobileMenu.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
          mobileMenu.hidden = true;
          menuToggle.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    // "+ Tambah" on Product Cards
    document.getElementById("productsGrid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-id]");
      if (!btn) return;
      const id = btn.dataset.addId;
      const product = FARM_CONFIG.products.find((p) => p.id === id);
      changeQty(id, 1);
      if (product) showToast(`${product.name} ditambahkan ke keranjang`);
    });

    // "-" / "+" inside Order Panel
    document.getElementById("orderItemsList")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qty-id]");
      if (!btn) return;
      changeQty(btn.dataset.qtyId, Number(btn.dataset.delta));
    });

    // Reset Cart
    document.getElementById("clearCartBtn")?.addEventListener("click", () => {
      cart = {};
      saveCart();
      renderOrderPanel();
      showToast("Keranjang dikosongkan");
    });

    // Toggle address field based on delivery type
    const deliverySelect = document.getElementById("deliveryType");
    const addressField = document.getElementById("addressField");
    deliverySelect?.addEventListener("change", () => {
      if (addressField) {
        addressField.style.display = deliverySelect.value === "Ambil di Kandang" ? "none" : "flex";
      }
      syncDirectWaLinks();
    });

    // Keep all WA links synced as user types buyer details
    ["buyerName", "paymentMethod", "buyerAddress", "buyerNote"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", syncDirectWaLinks);
      document.getElementById(id)?.addEventListener("change", syncDirectWaLinks);
    });

    // Form Submit -> Open WhatsApp with Formatted Order Message
    document.getElementById("orderForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const { totalItems } = getCartSummary();

      if (totalItems === 0) {
        showToast("Pilih minimal 1 jenis telur dulu ya!");
        document.getElementById("orderItemsList")?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const name = document.getElementById("buyerName").value.trim();
      if (!name) {
        showToast("Isi nama lengkap dulu sebelum kirim ke WA.");
        document.getElementById("buyerName").focus();
        return;
      }

      const url = buildWaUrl(buildOrderMessage());
      const win = window.open(url, "_blank", "noopener,noreferrer");
      if (!win || win.closed || typeof win.closed === "undefined") {
        window.location.href = url;
      }
      showToast("Membuka WhatsApp...");
    });

    // Gallery Lightbox
    const lightbox = document.getElementById("lightbox");
    document.getElementById("galleryGrid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gallery-idx]");
      if (!btn || !lightbox) return;
      const item = FARM_CONFIG.gallery[Number(btn.dataset.galleryIdx)];
      if (!item) return;
      document.getElementById("lightboxImg").src = item.image;
      document.getElementById("lightboxImg").alt = item.title;
      setText("lightboxTitle", item.title);
      setText("lightboxCaption", item.caption);
      lightbox.hidden = false;
    });

    document.getElementById("lightboxClose")?.addEventListener("click", () => {
      if (lightbox) lightbox.hidden = true;
    });

    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.hidden = true;
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox && !lightbox.hidden) {
        lightbox.hidden = true;
      }
    });
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  hydrateConfig();
  renderProducts();
  renderStats();
  renderGallery();
  renderOrderPanel();
  bindEvents();
  initObservers();
})();
