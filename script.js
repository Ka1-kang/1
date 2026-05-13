const iconPaths = {
  heart: '<path d="M19 14c-1.49 1.64-7 7-7 7s-5.51-5.36-7-7a5 5 0 0 1 7-7 5 5 0 0 1 7 7Z"/>',
  "shopping-bag": '<path d="M6 8h12l-1 13H7L6 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  "badge-check": '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.78 4.78 4 4 0 0 1-6.74 0 4 4 0 0 1-4.78-4.78 4 4 0 0 1 0-6.75Z"/><path d="m9 12 2 2 4-4"/>',
  truck: '<path d="M14 18V6H3v12h11Z"/><path d="M14 9h4l3 4v5h-7V9Z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/>',
  "shield-check": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  gem: '<path d="M6 3h12l4 6-10 12L2 9l4-6Z"/><path d="M2 9h20"/><path d="m12 21 4-12-4-6-4 6 4 12Z"/>',
  "layout-grid": '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
};

window.lucide = {
  createIcons() {
    document.querySelectorAll("i[data-lucide]").forEach((icon) => {
      const name = icon.dataset.lucide;
      const path = iconPaths[name];
      if (!path) return;
      icon.outerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
    });
  },
};

const products = [
  {
    id: "sapphire-solitaire",
    name: "海曜蓝宝石钻戒",
    type: "ring",
    tag: "Sapphire Ring",
    price: 16800,
    isNew: true,
    featured: 1,
    desc: "枕形蓝宝石主石，白金戒臂镶嵌细钻，适合订婚与纪念日。",
  },
  {
    id: "pearl-moon",
    name: "月光珍珠耳坠",
    type: "earring",
    tag: "Pearl Earring",
    price: 7280,
    isNew: true,
    featured: 3,
    desc: "淡水珍珠搭配冰蓝托帕石，轻盈垂坠，晚宴和通勤都能佩戴。",
  },
  {
    id: "azure-necklace",
    name: "冰川白金项链",
    type: "necklace",
    tag: "White Gold Necklace",
    price: 9800,
    isNew: false,
    featured: 2,
    desc: "细密白金链条与蓝钻吊坠，锁骨线条清爽、克制、有光。",
  },
  {
    id: "diamond-band",
    name: "星河密镶钻戒",
    type: "ring",
    tag: "Diamond Band",
    price: 12600,
    isNew: false,
    featured: 4,
    desc: "半圈密镶天然钻石，适合叠戴，也适合作为日常婚戒。",
  },
  {
    id: "sapphire-hoop",
    name: "蓝焰小圈耳环",
    type: "earring",
    tag: "Sapphire Hoop",
    price: 5960,
    isNew: true,
    featured: 5,
    desc: "小圈造型嵌入蓝宝石和白钻，干净利落，贴合蓝色主题穿搭。",
  },
  {
    id: "tennis-bracelet",
    name: "银海网球手链",
    type: "bracelet",
    tag: "Tennis Bracelet",
    price: 19800,
    isNew: false,
    featured: 6,
    desc: "白金链节串联蓝白渐变宝石，精致但不浮夸，适合礼物场景。",
  },
];

const state = {
  filter: "all",
  query: "",
  sort: "featured",
  view: "grid",
  cart: JSON.parse(localStorage.getItem("azureCart") || "{}"),
  wishlist: new Set(JSON.parse(localStorage.getItem("azureWishlist") || "[]")),
};

const formatter = new Intl.NumberFormat("zh-CN", {
  style: "currency",
  currency: "CNY",
  maximumFractionDigits: 0,
});

const productGrid = document.querySelector("#productGrid");
const template = document.querySelector("#productTemplate");
const resultCount = document.querySelector("#resultCount");
const cartCount = document.querySelector("#cartCount");
const wishlistCount = document.querySelector("#wishlistCount");
const cartDrawer = document.querySelector("#cartDrawer");
const drawerBackdrop = document.querySelector("#drawerBackdrop");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");

function saveState() {
  localStorage.setItem("azureCart", JSON.stringify(state.cart));
  localStorage.setItem("azureWishlist", JSON.stringify([...state.wishlist]));
}

function iconRefresh() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function filteredProducts() {
  const query = state.query.trim().toLowerCase();
  return products
    .filter((product) => state.filter === "all" || product.type === state.filter)
    .filter((product) => {
      if (!query) return true;
      return [product.name, product.tag, product.desc].some((text) => text.toLowerCase().includes(query));
    })
    .sort((a, b) => {
      if (state.sort === "price-low") return a.price - b.price;
      if (state.sort === "price-high") return b.price - a.price;
      if (state.sort === "new") return Number(b.isNew) - Number(a.isNew);
      return a.featured - b.featured;
    });
}

function renderProducts() {
  const visibleProducts = filteredProducts();
  productGrid.innerHTML = "";
  productGrid.classList.toggle("list-view", state.view === "list");

  resultCount.textContent = `${visibleProducts.length} 件蓝色精选珠宝`;

  visibleProducts.forEach((product) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.dataset.id = product.id;
    node.dataset.type = product.type;
    node.querySelector(".product-tag").textContent = product.tag;
    node.querySelector("h3").textContent = product.name;
    node.querySelector(".product-desc").textContent = product.desc;
    node.querySelector(".product-price").textContent = formatter.format(product.price);

    const wishButton = node.querySelector(".wish-button");
    wishButton.classList.toggle("active", state.wishlist.has(product.id));
    wishButton.addEventListener("click", () => toggleWishlist(product.id));

    node.querySelector(".add-button").addEventListener("click", () => addToCart(product.id));
    productGrid.appendChild(node);
  });

  iconRefresh();
}

function updateButtons(groupSelector, value) {
  document.querySelectorAll(groupSelector).forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === value || button.dataset.view === value);
  });
}

function setFilter(filter) {
  state.filter = filter;
  updateButtons("[data-filter]", filter);
  renderProducts();
}

function toggleWishlist(id) {
  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
  } else {
    state.wishlist.add(id);
  }
  saveState();
  updateBadges();
  renderProducts();
}

function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  saveState();
  updateBadges();
  renderCart();
  openCart();
}

function changeQty(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = next;
  }
  saveState();
  updateBadges();
  renderCart();
}

function updateBadges() {
  const count = Object.values(state.cart).reduce((sum, qty) => sum + qty, 0);
  cartCount.textContent = count;
  wishlistCount.textContent = state.wishlist.size;
}

function renderCart() {
  cartItems.innerHTML = "";
  const entries = Object.entries(state.cart);
  if (!entries.length) {
    cartItems.innerHTML = '<p class="cart-empty">购物车是空的，先挑一件蓝宝石或珍珠单品吧。</p>';
    cartTotal.textContent = formatter.format(0);
    return;
  }

  let total = 0;
  entries.forEach(([id, qty]) => {
    const product = products.find((item) => item.id === id);
    if (!product) return;
    total += product.price * qty;

    const item = document.createElement("article");
    item.className = "cart-item";
    item.innerHTML = `
      <div class="cart-thumb" aria-hidden="true"></div>
      <div>
        <h3>${product.name}</h3>
        <p>${formatter.format(product.price)} x ${qty}</p>
      </div>
      <div class="qty-controls" aria-label="${product.name} 数量">
        <button type="button" data-delta="-1" aria-label="减少数量">-</button>
        <strong>${qty}</strong>
        <button type="button" data-delta="1" aria-label="增加数量">+</button>
      </div>
    `;
    item.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => changeQty(id, Number(button.dataset.delta)));
    });
    cartItems.appendChild(item);
  });

  cartTotal.textContent = formatter.format(total);
}

function openCart() {
  drawerBackdrop.hidden = false;
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  drawerBackdrop.hidden = true;
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

document.querySelector("#searchInput").addEventListener("input", (event) => {
  state.query = event.target.value;
  renderProducts();
});

document.querySelector("#sortSelect").addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    state.view = button.dataset.view;
    updateButtons("[data-view]", state.view);
    renderProducts();
  });
});

document.querySelector("#cartButton").addEventListener("click", openCart);
document.querySelector("#closeCart").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);
document.querySelector("#wishlistButton").addEventListener("click", () => {
  state.filter = "all";
  document.querySelector("#searchInput").value = "";
  state.query = "";
  updateButtons("[data-filter]", "all");
  renderProducts();
  window.location.hash = "products";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});

updateBadges();
renderProducts();
renderCart();
iconRefresh();
