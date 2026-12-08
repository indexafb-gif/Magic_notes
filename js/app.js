/* Funciones generales de la tienda: catálogo, búsqueda, carrito y WhatsApp. */
(() => {
  "use strict";

  const CART_KEY = "magicNotesCart";
  const ADDRESS_KEY = "magicNotesDeliveryAddress";
  const products = window.STORE_PRODUCTS || [];
  const money = amount => new Intl.NumberFormat("es-MX", {
    style: "currency", currency: "MXN", maximumFractionDigits: 2
  }).format(amount);
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const findProduct = id => products.find(product => product.id === id);

  /* Muestra mensajes breves en la parte inferior de la página. */
  function showToast(message) {
    const toast = document.querySelector(".toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  /* Recupera el carrito del navegador. No necesita una base de datos. */
  function readCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(saved) ? saved.filter(item => findProduct(item.id) && item.quantity > 0) : [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
  }

  function updateCartCount() {
    const total = readCart().reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll("[data-cart-count]").forEach(element => {
      element.textContent = total;
    });
  }

  function addToCart(id) {
    const product = findProduct(id);
    if (!product) return;
    const cart = readCart();
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity += 1;
    else cart.push({ id, quantity: 1 });
    saveCart(cart);
    showToast(`${product.name} se agregó al carrito.`);
  }

  /* Construye una tarjeta reutilizable para inicio y catálogo. */
  function productCard(product) {
    return `
      <article class="product-card">
        <div class="product-card-heading">
          <span class="product-tag">${escapeHTML(product.tag[0] || "papelería")}</span>
        </div>
        <div class="product-card-info">
          <span class="product-category">${escapeHTML(product.category)}</span>
          <button class="product-name" type="button" data-quick-view="${product.id}">
            ${escapeHTML(product.name)}
          </button>
          <div class="product-card-bottom">
            <strong>${money(product.price)}</strong>
            <button class="add-button" type="button" data-add="${product.id}">
              <span aria-hidden="true">＋</span> Agregar
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderCards(container, items) {
    if (container) container.innerHTML = items.map(productCard).join("");
  }

  /* Ventana con información ampliada de un producto. */
  function openProductDialog(id) {
    const product = findProduct(id);
    const dialog = document.getElementById("product-dialog");
    if (!product || !dialog) return;
    dialog.querySelector(".dialog-content").innerHTML = `
      <div class="dialog-info">
        <span class="eyebrow">${escapeHTML(product.category.toUpperCase())}</span>
        <h2>${escapeHTML(product.name)}</h2>
        <strong class="dialog-price">${money(product.price)}</strong>
        <p>${escapeHTML(product.description)}</p>
        <div class="dialog-tags">${product.tag.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
        <button class="button button-primary" type="button" data-add="${product.id}">Agregar al carrito</button>
      </div>`;
    dialog.showModal();
  }

  /* Navegación adaptable para teléfonos y tabletas. */
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      navigation.classList.toggle("nav-open", !open);
    });
  }

  /* Enlaces de contacto de WhatsApp. */
  const whatsappNumber = String(window.MAGIC_NOTES_CONFIG?.whatsappNumber || "").replace(/\D/g, "");
  document.querySelectorAll("[data-whatsapp-contact]").forEach(link => {
    if (whatsappNumber) link.href = `https://wa.me/${whatsappNumber}`;
    else link.hidden = true;
  });

  /* Comparte el enlace directo a un producto. */
  async function shareProduct(id) {
    const product = findProduct(id);
    if (!product) return;
    const url = new URL("productos.html", location.href);
    url.searchParams.set("id", id);
    try {
      if (navigator.share) await navigator.share({ title: product.name, text: `${product.name} · ${money(product.price)} en Magic Notes`, url: url.href });
      else {
        await navigator.clipboard.writeText(url.href);
        showToast("Enlace copiado.");
      }
    } catch (error) {
      if (error.name !== "AbortError") showToast("No se pudo compartir el enlace.");
    }
  }

  /* Acciones generales de las tarjetas y ventanas emergentes. */
  document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
      addToCart(addButton.dataset.add);
      if (document.body.dataset.page === "carrito") renderCart();
      return;
    }
    const quickView = event.target.closest("[data-quick-view]");
    if (quickView) openProductDialog(quickView.dataset.quickView);
    const shareButton = event.target.closest("[data-share]");
    if (shareButton) shareProduct(shareButton.dataset.share);
  });

  const productDialog = document.getElementById("product-dialog");
  if (productDialog) {
    productDialog.querySelector(".dialog-close")?.addEventListener("click", () => productDialog.close());
    productDialog.addEventListener("click", event => {
      if (event.target === productDialog) productDialog.close();
    });
  }

  /* Contenido de la página de inicio. */
  function initHome() {
    renderCards(document.getElementById("featured-products"), products.slice(0, 4));
    renderCards(document.getElementById("popular-products"), products.slice(4, 8));
    const flowers = document.getElementById("home-flowers");
    if (flowers) flowers.innerHTML = "<p>Próximamente encontrarás nuestros diseños.</p>";
  }

  /* Búsqueda y filtros del catálogo. */
  function initCatalog() {
    const grid = document.getElementById("catalog-products");
    if (!grid) return;
    const searchInput = document.getElementById("catalog-search");
    const categoryBox = document.getElementById("category-filters");
    const tagBox = document.getElementById("tag-filters");
    const count = document.getElementById("product-count");
    const empty = document.getElementById("catalog-empty");
    const params = new URLSearchParams(location.search);
    const state = {
      search: params.get("q") || "",
      category: params.get("categoria") || "Todos",
      tag: params.get("etiqueta") || "Todos"
    };
    searchInput.value = state.search;

    function paintFilters() {
      const categories = ["Todos", ...window.STORE_CATEGORIES];
      const tags = ["Todos", ...window.STORE_TAGS];
      categoryBox.innerHTML = categories.map(value => `
        <button class="filter-chip ${value === state.category ? "selected" : ""}"
          type="button" data-filter-type="category" data-filter-value="${escapeHTML(value)}">${escapeHTML(value)}</button>`).join("");
      tagBox.innerHTML = tags.map(value => `
        <button class="filter-chip ${value === state.tag ? "selected" : ""}"
          type="button" data-filter-type="tag" data-filter-value="${escapeHTML(value)}">${escapeHTML(value)}</button>`).join("");
    }

    function renderCatalog() {
      const query = state.search.trim().toLocaleLowerCase("es");
      const filtered = products.filter(product => {
        const matchesText = `${product.name} ${product.category} ${product.tag.join(" ")}`.toLocaleLowerCase("es").includes(query);
        const matchesCategory = state.category === "Todos" || product.category === state.category;
        const matchesTag = state.tag === "Todos" || product.tag.includes(state.tag);
        return matchesText && matchesCategory && matchesTag;
      });
      renderCards(grid, filtered);
      count.textContent = `${filtered.length} ${filtered.length === 1 ? "producto encontrado" : "productos encontrados"}`;
      empty.hidden = filtered.length > 0;
      grid.hidden = filtered.length === 0;
    }

    categoryBox.addEventListener("click", event => {
      const button = event.target.closest('[data-filter-type="category"]');
      if (!button) return;
      state.category = button.dataset.filterValue;
      paintFilters(); renderCatalog();
    });
    tagBox.addEventListener("click", event => {
      const button = event.target.closest('[data-filter-type="tag"]');
      if (!button) return;
      state.tag = button.dataset.filterValue;
      paintFilters(); renderCatalog();
    });
    searchInput.addEventListener("input", () => { state.search = searchInput.value; renderCatalog(); });
    document.getElementById("clear-search").addEventListener("click", () => {
      state.search = ""; searchInput.value = ""; renderCatalog(); searchInput.focus();
    });
    document.getElementById("reset-filters").addEventListener("click", () => {
      state.search = ""; state.category = "Todos"; state.tag = "Todos";
      searchInput.value = ""; paintFilters(); renderCatalog();
    });
    paintFilters(); renderCatalog();

    const sharedId = params.get("id");
    if (sharedId) openProductDialog(sharedId);
  }

  /* Dibuja los productos agregados y calcula el subtotal. */
  function renderCart() {
    const container = document.getElementById("cart-content");
    const empty = document.getElementById("cart-empty");
    if (!container || !empty) return;
    const cart = readCart();
    if (!cart.length) {
      container.innerHTML = ""; container.hidden = true; empty.hidden = false;
      updateCartCount(); return;
    }
    const subtotal = cart.reduce((sum, item) => sum + findProduct(item.id).price * item.quantity, 0);
    container.hidden = false; empty.hidden = true;
    container.innerHTML = `
      <div class="cart-items">
        <div class="cart-table-heading"><span>Producto</span><span>Precio</span><span>Cantidad</span><span>Total</span></div>
        ${cart.map(item => {
          const product = findProduct(item.id);
          return `<article class="cart-item">
            <div class="cart-product"><div><strong>${escapeHTML(product.name)}</strong><span>${escapeHTML(product.category)}</span>
              <button type="button" class="remove-button" data-cart-action="remove" data-id="${product.id}">Eliminar</button></div></div>
            <span class="cart-price">${money(product.price)}</span>
            <div class="quantity-control"><button type="button" data-cart-action="decrease" data-id="${product.id}" aria-label="Disminuir">−</button>
              <span>${item.quantity}</span><button type="button" data-cart-action="increase" data-id="${product.id}" aria-label="Aumentar">＋</button></div>
            <strong class="cart-line-total">${money(product.price * item.quantity)}</strong>
          </article>`;
        }).join("")}
      </div>
      <aside class="cart-summary">
        <span class="eyebrow">RESUMEN</span><h2>Tu selección</h2>
        <div class="summary-row"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
        <div class="summary-row"><span>Envío</span><span>Por definir</span></div>
        <div class="summary-total"><span>Total estimado</span><strong>${money(subtotal)}</strong></div>
        <div class="delivery-box"><h3>Dirección de entrega</h3>
          <label for="delivery-address">Escribe tu dirección</label>
          <textarea id="delivery-address" rows="3" placeholder="Calle, número, colonia, municipio y referencias"></textarea>
        </div>
        <button type="button" class="button button-primary checkout-whatsapp">Continuar por WhatsApp ↗</button>
        <a href="productos.html" class="continue-link">Seguir explorando</a>
        <p>Revisa el mensaje y presiona Enviar en WhatsApp. El carrito no se vaciará automáticamente.</p>
      </aside>`;
    const address = document.getElementById("delivery-address");
    address.value = sessionStorage.getItem(ADDRESS_KEY) || "";
    address.addEventListener("input", () => sessionStorage.setItem(ADDRESS_KEY, address.value));
    updateCartCount();
  }

  /* Cambios de cantidad y envío del pedido a WhatsApp. */
  document.addEventListener("click", event => {
    const action = event.target.closest("[data-cart-action]");
    if (action) {
      const cart = readCart();
      const item = cart.find(entry => entry.id === action.dataset.id);
      if (!item) return;
      if (action.dataset.cartAction === "remove") cart.splice(cart.indexOf(item), 1);
      if (action.dataset.cartAction === "increase") item.quantity += 1;
      if (action.dataset.cartAction === "decrease") item.quantity -= 1;
      saveCart(cart.filter(entry => entry.quantity > 0));
      renderCart();
      return;
    }

    if (event.target.closest(".checkout-whatsapp")) {
      const address = document.getElementById("delivery-address")?.value.trim();
      const cart = readCart();
      if (!address) return showToast("Escribe tu dirección de entrega antes de continuar.");
      if (!cart.length) return showToast("Tu carrito está vacío.");
      if (!whatsappNumber) return showToast("Agrega tu número de WhatsApp en js/config.js.");
      const total = cart.reduce((sum, item) => sum + findProduct(item.id).price * item.quantity, 0);
      const lines = cart.map(item => {
        const product = findProduct(item.id);
        return `${product.name} x ${item.quantity} — ${money(product.price * item.quantity)}`;
      }).join("\n");
      const message = `Hola, quiero realizar este pedido en Magic Notes:\n\n${lines}\n\nDirección de entrega: ${address}\n\nTOTAL: ${money(total)}\n\nQuedo pendiente de confirmación. Gracias.`;
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    }
  });

  /* Arranque según la página HTML actual. */
  updateCartCount();
  const page = document.body.dataset.page;
  if (page === "inicio") initHome();
  if (page === "productos") initCatalog();
  if (page === "carrito") renderCart();
})();
