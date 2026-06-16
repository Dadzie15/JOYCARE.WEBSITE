const storageKeys = {
  products: 'geojoy_products',
  cart: 'geojoy_cart',
  wishlist: 'geojoy_wishlist',
  theme: 'geojoy_theme',
};

const sampleProducts = [
  {
    id: 'p001',
    name: 'Non-stick frying pan',
    description: 'Premium non-stick pan for easy cooking and cleaning.',
    category: 'kitchen',
    price: 240,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1511993226950-6a2bf0b666d2?auto=format&fit=crop&w=800&q=80',
    featured: true,
    bestseller: true,
  },
  {
    id: 'p002',
    name: 'Cooking pot set',
    description: 'Durable pot set for stews, soups, and everyday meals.',
    category: 'kitchen',
    price: 380,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1496412705862-e0088f16f791?auto=format&fit=crop&w=800&q=80',
    featured: true,
    bestseller: true,
  },
  {
    id: 'p003',
    name: 'Baby pampers pack',
    description: 'Soft, absorbent diapers designed for baby comfort.',
    category: 'baby',
    price: 140,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1536015410855-4f1fee1b0434?auto=format&fit=crop&w=800&q=80',
    featured: true,
    bestseller: false,
  },
  {
    id: 'p004',
    name: 'Kente cloth bundle',
    description: 'Authentic Ghanaian Kente cloth for fashion and décor.',
    category: 'fashion',
    price: 520,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80',
    featured: false,
    bestseller: true,
  },
  {
    id: 'p005',
    name: 'Kitchen blender',
    description: 'Powerful blender for smoothies, sauces, and snacks.',
    category: 'kitchen',
    price: 620,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1504450751653-4c5f4f5d41ec?auto=format&fit=crop&w=800&q=80',
    featured: false,
    bestseller: false,
  },
  {
    id: 'p006',
    name: 'Rice cooker',
    description: 'Smart rice cooker for fluffy grains and warm meals.',
    category: 'kitchen',
    price: 790,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1580927752452-6b2f20b7b4ae?auto=format&fit=crop&w=800&q=80',
    featured: true,
    bestseller: false,
  },
  {
    id: 'p007',
    name: 'Baby wipes',
    description: 'Gentle wipes formulated for delicate baby skin.',
    category: 'baby',
    price: 95,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1542831371-d531d36971e6?auto=format&fit=crop&w=800&q=80',
    featured: false,
    bestseller: true,
  },
  {
    id: 'p008',
    name: 'Fashion wrap skirt',
    description: 'Bright wax print skirt with modern Ghanaian style.',
    category: 'fashion',
    price: 260,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
    featured: false,
    bestseller: false,
  },
  {
    id: 'p009',
    name: 'Household cleaning set',
    description: 'Essentials for tidy rooms and polished surfaces.',
    category: 'home',
    price: 180,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1581578014774-35f1d8c27b52?auto=format&fit=crop&w=800&q=80',
    featured: false,
    bestseller: false,
  },
  {
    id: 'p010',
    name: 'Kitchen utensils bundle',
    description: 'Essentials for stirring, flipping and serving food effortlessly.',
    category: 'kitchen',
    price: 115,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    featured: false,
    bestseller: true,
  },
  {
    id: 'p011',
    name: 'Decorative wall basket',
    description: 'Handwoven décor to bring warmth to living spaces.',
    category: 'home',
    price: 105,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    featured: false,
    bestseller: false,
  },
  {
    id: 'p012',
    name: 'Baby feeding set',
    description: 'Safe dinnerware set for little ones and growing families.',
    category: 'baby',
    price: 145,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80',
    featured: false,
    bestseller: false,
  }
];

const elements = {
  productGrid: document.getElementById('productGrid'),
  bestsellerGrid: document.getElementById('bestsellerGrid'),
  wishlistGrid: document.getElementById('wishlistGrid'),
  adminProducts: document.getElementById('adminProducts'),
  cartItems: document.getElementById('cartItems'),
  cartCount: document.getElementById('cartCount'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  cartTotal: document.getElementById('cartTotal'),
  deliveryFee: document.getElementById('deliveryFee'),
  searchInput: document.getElementById('searchInput'),
  categorySelect: document.getElementById('categorySelect'),
  sortSelect: document.getElementById('sortSelect'),
  priceRange: document.getElementById('priceRange'),
  priceValue: document.getElementById('priceValue'),
  newsletterForm: document.getElementById('newsletterForm'),
  quickViewModal: document.getElementById('quickViewModal'),
  quickViewImage: document.getElementById('quickViewImage'),
  quickViewTitle: document.getElementById('quickViewTitle'),
  quickViewDescription: document.getElementById('quickViewDescription'),
  quickViewPrice: document.getElementById('quickViewPrice'),
  quickViewRating: document.getElementById('quickViewRating'),
  quickViewCategory: document.getElementById('quickViewCategory'),
  quickAddCart: document.getElementById('quickAddCart'),
  quickAddWishlist: document.getElementById('quickAddWishlist'),
  closeModal: document.getElementById('closeModal'),
  themeToggle: document.getElementById('themeToggle'),
  productForm: document.getElementById('productForm'),
  toastContainer: document.getElementById('toastContainer'),
  productName: document.getElementById('productName'),
  productCategory: document.getElementById('productCategory'),
  productDescription: document.getElementById('productDescription'),
  productPrice: document.getElementById('productPrice'),
  productRating: document.getElementById('productRating'),
  productImage: document.getElementById('productImage'),
  imagePreview: document.getElementById('imagePreview'),
  saveProductBtn: document.getElementById('saveProductBtn'),
  resetFormBtn: document.getElementById('resetFormBtn'),
  editProductId: document.getElementById('editProductId'),
  contactForm: document.getElementById('contactForm'),
  contactName: document.getElementById('contactName'),
  contactEmail: document.getElementById('contactEmail'),
  contactMessage: document.getElementById('contactMessage'),
  mobileNavToggle: document.getElementById('mobileNavToggle'),
  mainNav: document.getElementById('mainNav'),
};

const navLinks = document.querySelectorAll('.nav-link');
const pageBlocks = document.querySelectorAll('.page');

let products = [];
let cart = [];
let wishlist = [];
let activeQuickProduct = null;

function loadStorage(key, fallback) {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : fallback;
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function initProducts() {
  const persisted = loadStorage(storageKeys.products, null);
  if (persisted && Array.isArray(persisted) && persisted.length) {
    products = persisted;
  } else {
    products = sampleProducts;
    saveStorage(storageKeys.products, products);
  }
}

function loadAppState() {
  initProducts();
  cart = loadStorage(storageKeys.cart, []);
  wishlist = loadStorage(storageKeys.wishlist, []);
  const theme = loadStorage(storageKeys.theme, 'light');
  document.body.classList.toggle('dark', theme === 'dark');
  elements.themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
}

function getUniqueCategories() {
  const categories = new Set(products.map((product) => product.category));
  return [...categories];
}

function renderCategoryOptions() {
  elements.categorySelect.innerHTML = '<option value="all">All Categories</option>';
  getUniqueCategories().forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    elements.categorySelect.appendChild(option);
  });
}

function formatCurrency(value) {
  return value.toFixed(2);
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'card product-card';
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <div class="card-body">
      <span class="product-category">${product.category}</span>
      <h3 class="product-title">${product.name}</h3>
      <p class="product-description">${product.description}</p>
      <div class="product-price">
        <span>₵${formatCurrency(product.price)}</span>
        <span class="product-rating">${product.rating} ★</span>
      </div>
      <div class="product-actions">
        <button class="button button--outline" data-action="quickview" data-id="${product.id}">Quick View</button>
        <button class="button button--primary" data-action="add-cart" data-id="${product.id}">Add to Cart</button>
        <button class="button button--outline" data-action="add-wishlist" data-id="${product.id}">Wishlist</button>
      </div>
    </div>
  `;
  return card;
}

function renderProducts() {
  const searchValue = elements.searchInput.value.toLowerCase();
  const selectedCategory = elements.categorySelect.value;
  const maxPrice = Number(elements.priceRange.value);
  const sortValue = elements.sortSelect.value;
  const filtered = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchValue) || product.description.toLowerCase().includes(searchValue) || product.category.toLowerCase().includes(searchValue);
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesPrice = product.price <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const sorted = filtered.sort((a, b) => {
    if (sortValue === 'price-asc') return a.price - b.price;
    if (sortValue === 'price-desc') return b.price - a.price;
    if (sortValue === 'rating-desc') return b.rating - a.rating;
    return 0;
  });

  elements.productGrid.innerHTML = '';
  if (!sorted.length) {
    elements.productGrid.innerHTML = '<p class="empty-message">No products match your search. Try another category or adjust the price slider.</p>';
    return;
  }

  sorted.forEach((product) => {
    elements.productGrid.appendChild(createProductCard(product));
  });
}

function renderBestsellers() {
  const bestsellers = products.filter((product) => product.bestseller).slice(0, 6);
  elements.bestsellerGrid.innerHTML = '';
  bestsellers.forEach((product) => {
    elements.bestsellerGrid.appendChild(createProductCard(product));
  });
}

function renderWishlist() {
  elements.wishlistGrid.innerHTML = '';
  if (!wishlist.length) {
    elements.wishlistGrid.innerHTML = '<p class="empty-message">Your wishlist is empty. Add items you love to save them for later.</p>';
    return;
  }
  wishlist.forEach((productId) => {
    const product = products.find((item) => item.id === productId);
    if (product) elements.wishlistGrid.appendChild(createProductCard(product));
  });
}

function renderCart() {
  elements.cartItems.innerHTML = '';
  if (!cart.length) {
    elements.cartItems.innerHTML = '<p class="empty-message">Your cart is empty. Add products to see them here.</p>';
    updateCartSummary();
    return;
  }

  cart.forEach((cartItem) => {
    const product = products.find((item) => item.id === cartItem.id);
    if (!product) return;
    const itemCard = document.createElement('article');
    itemCard.className = 'cart-item';
    itemCard.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="cart-item-details">
        <h4>${product.name}</h4>
        <span class="product-category">${product.category}</span>
        <p>₵${formatCurrency(product.price)} each</p>
        <div class="quantity-control">
          <button data-action="decrease" data-id="${product.id}">-</button>
          <span>${cartItem.quantity}</span>
          <button data-action="increase" data-id="${product.id}">+</button>
        </div>
      </div>
      <div class="cart-item-actions">
        <button class="button button--outline" data-action="remove-cart" data-id="${product.id}">Remove</button>
      </div>
    `;
    elements.cartItems.appendChild(itemCard);
  });
  updateCartSummary();
}

function updateCartSummary() {
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return product ? sum + item.quantity * product.price : sum;
  }, 0);
  const delivery = subtotal > 0 ? 20 : 0;
  elements.cartSubtotal.textContent = formatCurrency(subtotal);
  elements.deliveryFee.textContent = formatCurrency(delivery);
  elements.cartTotal.textContent = formatCurrency(subtotal + delivery);
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  elements.cartCount.textContent = count;
}

function renderAdminProducts() {
  elements.adminProducts.innerHTML = '';
  products.slice().reverse().forEach((product) => {
    const article = document.createElement('article');
    article.innerHTML = `
      <div class="admin-card-text">
        <h4>${product.name}</h4>
        <p>${product.category} • ₵${formatCurrency(product.price)} • ${product.rating}⭐</p>
      </div>
      <div class="admin-card-actions">
        <button class="button button--outline" data-action="edit-product" data-id="${product.id}">Edit</button>
        <button class="button button--primary" data-action="delete-product" data-id="${product.id}">Delete</button>
      </div>
    `;
    elements.adminProducts.appendChild(article);
  });
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  elements.toastContainer?.appendChild?.(toast);
  setTimeout(() => toast.remove(), 2800);
}

function syncStorage() {
  saveStorage(storageKeys.products, products);
  saveStorage(storageKeys.cart, cart);
  saveStorage(storageKeys.wishlist, wishlist);
}

function showPage(pageId) {
  pageBlocks.forEach((page) => {
    page.classList.toggle('active', page.id === pageId);
  });
  navLinks.forEach((link) => {
    const linkHash = link.getAttribute('href');
    const targetPage = linkHash === '#home' ? 'homePage' : `${linkHash.slice(1)}Page`;
    link.classList.toggle('active', targetPage === pageId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resolvePageFromHash(hash) {
  if (!hash || hash === '#home') return 'homePage';
  const value = hash.replace('#', '');
  return `${value}Page`;
}

function setPageFromHash() {
  const target = resolvePageFromHash(window.location.hash);
  const pageExists = Array.from(pageBlocks).some((page) => page.id === target);
  showPage(pageExists ? target : 'homePage');
}

function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  syncStorage();
  updateCartBadge();
  renderCart();
  showToast('Product added to cart');
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  syncStorage();
  updateCartBadge();
  renderCart();
  showToast('Product removed from cart');
}

function changeQuantity(productId, delta) {
  cart = cart.map((item) => {
    if (item.id === productId) {
      const updated = { ...item, quantity: item.quantity + delta };
      return updated.quantity < 1 ? null : updated;
    }
    return item;
  }).filter(Boolean);
  syncStorage();
  updateCartBadge();
  renderCart();
}

function addToWishlist(productId) {
  if (!wishlist.includes(productId)) {
    wishlist.push(productId);
    syncStorage();
    renderWishlist();
    showToast('Added to wishlist');
  } else {
    showToast('Already in wishlist');
  }
}

function removeFromWishlist(productId) {
  wishlist = wishlist.filter((id) => id !== productId);
  syncStorage();
  renderWishlist();
  showToast('Removed from wishlist');
}

function openQuickView(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  activeQuickProduct = product;
  elements.quickViewImage.src = product.image;
  elements.quickViewTitle.textContent = product.name;
  elements.quickViewDescription.textContent = product.description;
  elements.quickViewPrice.textContent = formatCurrency(product.price);
  elements.quickViewRating.textContent = product.rating;
  elements.quickViewCategory.textContent = product.category;
  elements.quickViewModal.classList.add('active');
  elements.quickViewModal.setAttribute('aria-hidden', 'false');
}

function closeQuickView() {
  elements.quickViewModal.classList.remove('active');
  elements.quickViewModal.setAttribute('aria-hidden', 'true');
  activeQuickProduct = null;
}

function setTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  elements.themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
  saveStorage(storageKeys.theme, theme);
}

function populatePreview() {
  const url = elements.productImage.value.trim();
  if (url) {
    elements.imagePreview.innerHTML = `<img src="${url}" alt="preview image" />`;
  } else {
    elements.imagePreview.textContent = 'Preview will appear here';
  }
}

function resetForm() {
  elements.productForm.reset();
  elements.editProductId.value = '';
  elements.productImage.value = '';
  elements.imagePreview.textContent = 'Preview will appear here';
  elements.saveProductBtn.textContent = 'Add Product';
}

function submitProductForm(event) {
  event.preventDefault();
  const name = elements.productName.value.trim();
  const category = elements.productCategory.value;
  const description = elements.productDescription.value.trim();
  const price = Number(elements.productPrice.value);
  const rating = Number(elements.productRating.value);
  const image = elements.productImage.value.trim();
  if (!name || !description || !image || price <= 0 || rating < 1) {
    showToast('Please complete all product details.');
    return;
  }
  const editingId = elements.editProductId.value;
  if (editingId) {
    products = products.map((product) => product.id === editingId ? { ...product, name, category, description, price, rating, image } : product);
    showToast('Product updated successfully');
  } else {
    const id = `p${Math.floor(Math.random() * 10000) + 1000}`;
    products.push({ id, name, category, description, price, rating, image, featured: false, bestseller: false });
    showToast('Product added successfully');
  }
  syncStorage();
  renderCategoryOptions();
  renderProducts();
  renderBestsellers();
  renderAdminProducts();
  resetForm();
}

function editProduct(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  elements.productName.value = product.name;
  elements.productCategory.value = product.category;
  elements.productDescription.value = product.description;
  elements.productPrice.value = product.price;
  elements.productRating.value = product.rating;
  elements.productImage.value = product.image;
  elements.editProductId.value = product.id;
  elements.saveProductBtn.textContent = 'Save Changes';
  populatePreview();
  window.location.hash = '#admin';
}

function deleteProduct(productId) {
  products = products.filter((item) => item.id !== productId);
  cart = cart.filter((item) => item.id !== productId);
  wishlist = wishlist.filter((id) => id !== productId);
  syncStorage();
  renderCategoryOptions();
  renderProducts();
  renderBestsellers();
  renderWishlist();
  renderCart();
  renderAdminProducts();
  showToast('Product deleted successfully');
}

function setupEventHandlers() {
  elements.searchInput.addEventListener('input', renderProducts);
  elements.categorySelect.addEventListener('change', renderProducts);
  elements.sortSelect.addEventListener('change', renderProducts);
  elements.priceRange.addEventListener('input', () => {
    elements.priceValue.textContent = elements.priceRange.value;
    renderProducts();
  });

  elements.productGrid.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const action = button.dataset.action;
    const productId = button.dataset.id;
    if (action === 'add-cart') addToCart(productId);
    if (action === 'add-wishlist') addToWishlist(productId);
    if (action === 'quickview') openQuickView(productId);
  });

  elements.bestsellerGrid.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const action = button.dataset.action;
    const productId = button.dataset.id;
    if (action === 'add-cart') addToCart(productId);
    if (action === 'add-wishlist') addToWishlist(productId);
    if (action === 'quickview') openQuickView(productId);
  });

  elements.wishlistGrid.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const action = button.dataset.action;
    const productId = button.dataset.id;
    if (action === 'add-cart') addToCart(productId);
    if (action === 'add-wishlist') removeFromWishlist(productId);
    if (action === 'quickview') openQuickView(productId);
  });

  elements.cartItems.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const action = button.dataset.action;
    const productId = button.dataset.id;
    if (action === 'remove-cart') removeFromCart(productId);
    if (action === 'increase') changeQuantity(productId, 1);
    if (action === 'decrease') changeQuantity(productId, -1);
  });

  elements.adminProducts.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const action = button.dataset.action;
    const productId = button.dataset.id;
    if (action === 'edit-product') editProduct(productId);
    if (action === 'delete-product') deleteProduct(productId);
  });

  elements.productImage.addEventListener('input', populatePreview);
  elements.productForm.addEventListener('submit', submitProductForm);
  elements.resetFormBtn.addEventListener('click', resetForm);
  elements.closeModal.addEventListener('click', closeQuickView);
  elements.quickAddCart.addEventListener('click', () => {
    if (activeQuickProduct) addToCart(activeQuickProduct.id);
    closeQuickView();
  });
  elements.quickAddWishlist.addEventListener('click', () => {
    if (activeQuickProduct) addToWishlist(activeQuickProduct.id);
    closeQuickView();
  });

  window.addEventListener('click', (event) => {
    if (event.target === elements.quickViewModal) closeQuickView();
  });

  elements.themeToggle.addEventListener('click', () => {
    const theme = document.body.classList.contains('dark') ? 'light' : 'dark';
    setTheme(theme);
  });

  elements.newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    showToast('Subscribed! Thank you for joining GEOJOY CARE.');
    elements.newsletterForm.reset();
  });

  elements.contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    showToast('Message sent! We will contact you soon.');
    elements.contactForm.reset();
  });

  elements.mobileNavToggle.addEventListener('click', () => {
    elements.mainNav.classList.toggle('open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      elements.mainNav.classList.remove('open');
    });
  });

  window.addEventListener('hashchange', setPageFromHash);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeQuickProduct) closeQuickView();
  });

  document.getElementById('categories').addEventListener('click', (event) => {
    const card = event.target.closest('[data-category]');
    if (!card) return;
    const category = card.dataset.category;
    elements.categorySelect.value = category;
    renderProducts();
    window.location.hash = '#products';
  });
}

function init() {
  loadAppState();
  renderCategoryOptions();
  renderProducts();
  renderBestsellers();
  renderWishlist();
  renderCart();
  renderAdminProducts();
  updateCartBadge();
  elements.priceValue.textContent = elements.priceRange.value;
  setupEventHandlers();
  setPageFromHash();
}

init();
