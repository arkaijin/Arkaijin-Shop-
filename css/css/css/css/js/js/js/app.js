/**
 * ARKAIJIN — Homepage bootstrap (Stage 1)
 * Renders category cards, featured products and featured suppliers
 * from the sample data in products.js. Also wires the header search
 * and the wishlist toggle (client-side only for demonstration).
 */

(function initHomepage() {
  renderCategories();
  renderFeaturedProducts();
  renderFeaturedSuppliers();
  wireSearch();
  wireWishlist();
  setFooterYear();
  updateWishlistCount();
})();

function renderCategories() {
  const grid = document.getElementById('categoryGrid');
  if (!grid) return;

  grid.innerHTML = CATEGORIES.map(cat => `
    <a class="category-card" href="${cat.href}" style="background-image:url('${cat.image}')">
      <h3>${cat.name}</h3>
      <span>${cat.description}</span>
    </a>
  `).join('');
}

function renderFeaturedProducts() {
  const grid = document.getElementById('featuredProducts');
  if (!grid) return;

  // Show first 8 sample products on the homepage
  grid.innerHTML = PRODUCTS.slice(0, 8).map(buildProductCard).join('');
}

function renderFeaturedSuppliers() {
  const grid = document.getElementById('featuredSuppliers');
  if (!grid) return;

  grid.innerHTML = SUPPLIERS.map(s => `
    <article class="supplier-card">
      <div class="supplier-logo" aria-hidden="true">${s.initials}</div>
      <span class="supplier-category">${s.category}</span>
      <h3 class="supplier-name">${s.name}</h3>
      <p class="supplier-desc">${s.description}</p>
      <a class="supplier-btn" href="${s.storeHref}">View store</a>
    </article>
  `).join('');
}

function wireSearch() {
  const form = document.getElementById('headerSearch');
  const input = document.getElementById('searchInput');
  if (!form || !input) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const term = input.value.trim();
    // Stage 1: hand off to the shop page (built in Stage 2)
    window.location.href = term
      ? `shop.html?search=${encodeURIComponent(term)}`
      : 'shop.html';
  });
}

function wireWishlist() {
  // Persist wishlist in localStorage for demonstration only
  const KEY = 'arkaiijin_wishlist';
  const getList = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch { return []; }
  };
  const saveList = (list) => localStorage.setItem(KEY, JSON.stringify(list));

  // Event delegation for dynamically rendered wishlist buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-wishlist]');
    if (!btn) return;

    e.preventDefault();
    const id = btn.getAttribute('data-wishlist');
    const list = getList();
    const idx = list.indexOf(id);

    if (idx === -1) {
      list.push(id);
      btn.classList.add('active');
    } else {
      list.splice(idx, 1);
      btn.classList.remove('active');
    }
    saveList(list);
    updateWishlistCount();
  });
}

function updateWishlistCount() {
  const badge = document.getElementById('wishlistCount');
  if (!badge) return;
  const count = (() => {
    try { return (JSON.parse(localStorage.getItem('arkaiijin_wishlist')) || []).length; }
    catch { return 0; }
  })();
  badge.textContent = count;
  badge.style.display = count > 0 ? 'grid' : 'none';
}

function setFooterYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
}
