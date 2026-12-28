/**
 * ARKAIJIN — Sample demonstration data (Stage 1)
 * ALL product, supplier, price and availability entries below are
 * SAMPLE / DEMONSTRATION DATA. They do not represent real businesses,
 * real inventory, reviews, ratings or sales figures.
 *
 * When Supabase is integrated, these arrays will be replaced by
 * database queries (see docs/backend plan, Stage 5).
 */

const CATEGORIES = [
  {
    id: 'electronics',
    name: 'Electronics',
    description: 'Phones, audio and accessories',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=600&q=80',
    href: 'shop.html?category=electronics'
  },
  {
    id: 'fashion',
    name: 'Fashion',
    description: 'Apparel and accessories',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
    href: 'shop.html?category=fashion'
  },
  {
    id: 'home-living',
    name: 'Home and Living',
    description: 'Homeware and essentials',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    href: 'shop.html?category=home-living'
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle',
    description: 'Wellness and everyday goods',
    image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=600&q=80',
    href: 'shop.html?category=lifestyle'
  }
];

const SUPPLIERS = [
  {
    id: 'kumul-tech',
    name: 'Kumul Tech Supplies',
    category: 'Electronics',
    initials: 'KT',
    description: 'Consumer electronics and accessories sourced for the PNG market. (Sample supplier.)',
    storeHref: 'supplier-store.html?id=kumul-tech'
  },
  {
    id: 'hapus-wardrobe',
    name: 'Hapus Wardrobe',
    category: 'Fashion',
    initials: 'HW',
    description: 'Everyday fashion and accessories for men and women. (Sample supplier.)',
    storeHref: 'supplier-store.html?id=hapus-wardrobe'
  },
  {
    id: 'nadi-home',
    name: 'Nadi Home Goods',
    category: 'Home and Living',
    initials: 'NH',
    description: 'Practical homeware, kitchen and living essentials. (Sample supplier.)',
    storeHref: 'supplier-store.html?id=nadi-home'
  }
];

const PRODUCTS = [
  {
    id: 'p-001',
    name: 'Wireless Noise-Cancelling Headphones',
    price: 489.00,
    category: 'electronics',
    supplierId: 'kumul-tech',
    supplierName: 'Kumul Tech Supplies',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    id: 'p-002',
    name: 'Smart Fitness Watch',
    price: 259.00,
    category: 'electronics',
    supplierId: 'kumul-tech',
    supplierName: 'Kumul Tech Supplies',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    id: 'p-003',
    name: 'Classic Denim Jacket',
    price: 189.00,
    category: 'fashion',
    supplierId: 'hapus-wardrobe',
    supplierName: 'Hapus Wardrobe',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    id: 'p-004',
    name: 'Canvas Everyday Sneakers',
    price: 149.00,
    category: 'fashion',
    supplierId: 'hapus-wardrobe',
    supplierName: 'Hapus Wardrobe',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    inStock: false
  },
  {
    id: 'p-005',
    name: 'Ceramic Cookware Set',
    price: 279.00,
    category: 'home-living',
    supplierId: 'nadi-home',
    supplierName: 'Nadi Home Goods',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    id: 'p-006',
    name: 'Minimalist Table Lamp',
    price: 119.00,
    category: 'home-living',
    supplierId: 'nadi-home',
    supplierName: 'Nadi Home Goods',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    id: 'p-007',
    name: 'Insulated Water Bottle',
    price: 69.00,
    category: 'lifestyle',
    supplierId: 'nadi-home',
    supplierName: 'Nadi Home Goods',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    id: 'p-008',
    name: 'Bluetooth Portable Speaker',
    price: 199.00,
    category: 'electronics',
    supplierId: 'kumul-tech',
    supplierName: 'Kumul Tech Supplies',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80',
    inStock: true
  }
];

/* ---------- Reusable format helpers ---------- */

/** Format a number as PNG Kina, e.g. K 489.00 */
function formatKina(amount) {
  return 'K ' + Number(amount).toLocaleString('en-PG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

/** Return a supplier object by id */
function getSupplierById(id) {
  return SUPPLIERS.find(s => s.id === id) || null;
}

/** Return a product object by id */
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id) || null;
}

/** Build the HTML for a single product card (reused on homepage + shop later) */
function buildProductCard(product) {
  const statusClass = product.inStock ? 'status-in' : 'status-out';
  const statusText = product.inStock ? 'In stock' : 'Out of stock';

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <button class="wishlist-btn" aria-label="Add ${product.name} to wishlist" data-wishlist="${product.id}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>
          </svg>
        </button>
      </div>
      <div class="product-body">
        <span class="product-supplier">${product.supplierName}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-footer">
          <span class="product-price">${formatKina(product.price)}</span>
          <span class="product-status ${statusClass}">${statusText}</span>
        </div>
        <a class="product-action" href="product.html?id=${product.id}">View product</a>
      </div>
    </article>
  `;
}
