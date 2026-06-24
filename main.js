/* =============================================
   BO SHELBY XIX — main.js
   Full Multi-Page E-Commerce Experience
   ============================================= */

// Global Product Database
const products = {
  1: {
    id: 1,
    name: 'The Ivory Classic',
    collection: 'classic',
    collectionName: 'Classic Series',
    price: 4800,
    priceFormatted: 'EGP 4,800',
    desc: 'A timeless two-piece in pure ivory linen. Understated luxury at its finest. The cut is slim yet relaxed — engineered for comfort in Cairo\'s golden afternoons.',
    img: 'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=700&q=80',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=700&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80'
    ],
    color: 'ivory',
    colorName: 'Ivory',
    colorHex: '#F5F0E8',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'New'
  },
  2: {
    id: 2,
    name: 'The Coastal Sand',
    collection: 'coastal',
    collectionName: 'Coastal Series',
    price: 5200,
    priceFormatted: 'EGP 5,200',
    desc: 'Born from Mediterranean shores. Warm sand tones that carry the spirit of the sea. A signature piece that moves as freely as the tide.',
    img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=700&q=80',
      'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=700&q=80'
    ],
    color: 'sand',
    colorName: 'Sand',
    colorHex: '#C4A882',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Signature'
  },
  3: {
    id: 3,
    name: 'The Midnight Traveller',
    collection: 'travel',
    collectionName: 'Travel Series',
    price: 5600,
    priceFormatted: 'EGP 5,600',
    desc: 'Elegance that transcends time zones. Crafted for the man always on the move, from departure lounges to candlelit dinners.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80',
      'https://images.unsplash.com/photo-1555069519-127aadecd35b?w=700&q=80'
    ],
    color: 'black',
    colorName: 'Black',
    colorHex: '#1a1a1a',
    sizes: ['S', 'M', 'L', 'XL'],
    badge: ''
  },
  4: {
    id: 4,
    name: 'The Stone Gentleman',
    collection: 'classic',
    collectionName: 'Classic Series',
    price: 4500,
    priceFormatted: 'EGP 4,500',
    desc: 'Refined stone grey linen — a quiet statement of impeccable taste. For the man who knows that restraint is the ultimate luxury.',
    img: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80'
    ],
    color: 'stone',
    colorName: 'Stone',
    colorHex: '#8A8A7A',
    sizes: ['M', 'L', 'XL', 'XXL'],
    badge: ''
  },
  5: {
    id: 5,
    name: 'The Olive Reserve',
    collection: 'coastal',
    collectionName: 'Coastal Series',
    price: 6000,
    priceFormatted: 'EGP 6,000',
    desc: 'Limited edition olive linen. Where nature meets refined masculine style. Each piece hand-finished by our senior artisans.',
    img: 'https://images.unsplash.com/photo-1598808503746-f34cfeb47c89?w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1598808503746-f34cfeb47c89?w=700&q=80',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=700&q=80'
    ],
    color: 'olive',
    colorName: 'Olive',
    colorHex: '#7D8C6B',
    sizes: ['S', 'M', 'L'],
    badge: 'Limited'
  },
  6: {
    id: 6,
    name: 'The Wanderer',
    collection: 'travel',
    collectionName: 'Travel Series',
    price: 5400,
    priceFormatted: 'EGP 5,400',
    desc: 'Wrinkle-resistant linen blend. From departure lounge to dinner table seamlessly. Twelve countries tested. Zero compromises.',
    img: 'https://images.unsplash.com/photo-1555069519-127aadecd35b?w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1555069519-127aadecd35b?w=700&q=80',
      'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=700&q=80'
    ],
    color: 'stone',
    colorName: 'Stone',
    colorHex: '#8A8A7A',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: ''
  },
  7: {
    id: 7,
    name: 'The Royal Charcoal',
    collection: 'classic',
    collectionName: 'Classic Series',
    price: 6200,
    priceFormatted: 'EGP 6,200',
    desc: 'Deep charcoal grey linen suit. Symmetrical tailoring, sharp double-vent cut.',
    img: 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=700&q=80',
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700&q=80'
    ],
    color: 'charcoal',
    colorName: 'Charcoal',
    colorHex: '#2c2c2c',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'New'
  },
  8: {
    id: 8,
    name: 'The Azure Breeze',
    collection: 'coastal',
    collectionName: 'Coastal Series',
    price: 5800,
    priceFormatted: 'EGP 5,800',
    desc: 'Light sky-blue breathable linen. Inspired by Aegean harbor breezes.',
    img: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=700&q=80',
      'https://images.unsplash.com/photo-1598808503746-f34cfeb47c89?w=700&q=80'
    ],
    color: 'blue',
    colorName: 'Azure',
    colorHex: '#A9C3D6',
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Limited'
  },
  9: {
    id: 9,
    name: 'The Sahara Dusk',
    collection: 'travel',
    collectionName: 'Travel Series',
    price: 6400,
    priceFormatted: 'EGP 6,400',
    desc: 'Warm terracotta-tinted copper linen. Packable, crease-recovery technology.',
    img: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=700&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80'
    ],
    color: 'terracotta',
    colorName: 'Terracotta',
    colorHex: '#C17D62',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Signature'
  }
};

// Global Cart Utility
const Cart = {
  getItems() {
    return JSON.parse(localStorage.getItem('bs_cart') || '[]');
  },
  saveItems(items) {
    localStorage.setItem('bs_cart', JSON.stringify(items));
    window.dispatchEvent(new Event('cartUpdated'));
  },
  add(productId, size, color, quantity = 1) {
    const items = this.getItems();
    const existing = items.find(item => item.id === productId && item.size === size && item.color === color);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({ id: productId, size, color, quantity });
    }
    this.saveItems(items);
  },
  remove(productId, size, color) {
    let items = this.getItems();
    items = items.filter(item => !(item.id === productId && item.size === size && item.color === color));
    this.saveItems(items);
  },
  updateQty(productId, size, color, quantity) {
    const items = this.getItems();
    const item = items.find(item => item.id === productId && item.size === size && item.color === color);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveItems(items);
    }
  },
  clear() {
    this.saveItems([]);
  },
  count() {
    return this.getItems().reduce((total, item) => total + item.quantity, 0);
  },
  getCoupon() {
    return localStorage.getItem('bs_coupon') || null;
  },
  setCoupon(code) {
    if (code) {
      localStorage.setItem('bs_coupon', code.toUpperCase().trim());
    } else {
      localStorage.removeItem('bs_coupon');
    }
    window.dispatchEvent(new Event('cartUpdated'));
  },
  getDiscount(subtotal) {
    const coupon = this.getCoupon();
    if (!coupon) return 0;
    const code = coupon.toUpperCase().trim();
    if (code === 'SHELBY10') return subtotal * 0.10;
    if (code === 'SHELBY20') return subtotal * 0.20;
    if (code === 'BO30') return subtotal * 0.30;
    return 0;
  },
  subtotal() {
    return this.getItems().reduce((total, item) => {
      const p = products[item.id];
      return total + (p ? p.price * item.quantity : 0);
    }, 0);
  },
  discount() {
    return this.getDiscount(this.subtotal());
  },
  total() {
    const sub = this.subtotal();
    return Math.max(0, sub - this.getDiscount(sub));
  }
};

document.addEventListener('DOMContentLoaded', () => {

  /* =====================
     INIT i18n FIRST
  ===================== */
  if (typeof I18n !== 'undefined') I18n.init();

  /* =====================
     CUSTOM CURSOR
  ===================== */
  const cursor = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursor-dot');

  if (cursor && cursorDot && window.innerWidth > 640) {
    let mouseX = 0, mouseY = 0;
    let curX = 0, curY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top  = mouseY + 'px';
    });

    const animateCursor = () => {
      curX += (mouseX - curX) * 0.12;
      curY += (mouseY - curY) * 0.12;
      cursor.style.left = curX + 'px';
      cursor.style.top  = curY + 'px';
      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    document.addEventListener('mouseover', e => {
      const el = e.target.closest('a, button, .product-card, .look-item, .value-item, .filter-checkbox, .payment-method-option, .tab-control-btn');
      if (el) cursor.classList.add('hovered');
    });
    document.addEventListener('mouseout', e => {
      const el = e.target.closest('a, button, .product-card, .look-item, .value-item, .filter-checkbox, .payment-method-option, .tab-control-btn');
      if (el) cursor.classList.remove('hovered');
    });
  }

  /* =====================
     NAVBAR STATE & NAVIGATION
  ===================== */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* =====================
     HAMBURGER / MOBILE MENU
  ===================== */
  const hamburger = document.getElementById('hamburger');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const overlayClose = document.getElementById('overlay-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const openMenu = () => {
    hamburger.classList.add('open');
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    hamburger.classList.remove('open');
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (hamburger) hamburger.addEventListener('click', openMenu);
  if (overlayClose) overlayClose.addEventListener('click', closeMenu);
  mobileNavLinks.forEach(link => link.addEventListener('click', closeMenu));

  /* =====================
     BAG COUNTER UPDATE
  ===================== */
  const bagCountEl = document.getElementById('bag-count');
  const updateNavbarCount = () => {
    if (bagCountEl) {
      const totalCount = Cart.count();
      bagCountEl.textContent = totalCount;
      if (totalCount > 0) {
        bagCountEl.classList.add('visible');
      } else {
        bagCountEl.classList.remove('visible');
      }
    }
  };
  updateNavbarCount();
  window.addEventListener('cartUpdated', updateNavbarCount);

  /* =====================
     TOAST NOTIFICATION
  ===================== */
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  let toastTimer = null;

  const showToast = (msg = 'Added to bag') => {
    if (toastMsg) toastMsg.textContent = msg;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
  };

  /* =====================
     PRODUCT LIST RENDERER (SHOP PAGE)
  ===================== */
  const shopGrid = document.getElementById('shop-products-grid');
  const resultsCountEl = document.getElementById('results-count');

  if (shopGrid) {
    let currentFilters = {
      collection: 'all',
      color: 'all',
      size: 'all',
      sort: 'default'
    };

    const renderShopProducts = () => {
      let filtered = Object.values(products);

      // Collection filter
      if (currentFilters.collection !== 'all') {
        filtered = filtered.filter(p => p.collection === currentFilters.collection);
      }

      // Color filter
      if (currentFilters.color !== 'all') {
        filtered = filtered.filter(p => p.color === currentFilters.color);
      }

      // Size filter
      if (currentFilters.size !== 'all') {
        filtered = filtered.filter(p => p.sizes.includes(currentFilters.size));
      }

      // Sorting
      if (currentFilters.sort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (currentFilters.sort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
      }

      // Results count
      if (resultsCountEl) {
        const fl = typeof I18n !== 'undefined' ? I18n.t('products_found') : 'products found';
        resultsCountEl.innerHTML = '<strong>' + filtered.length + '</strong> ' + fl;
      }

      const gt = (k, fallback) => {
        if (typeof I18n === 'undefined') return fallback;
        const v = I18n.t(k);
        return (v && v !== k) ? v : fallback;
      };

      shopGrid.innerHTML = filtered.map(p => {
        const pName = gt('p' + p.id + '_name', p.name);
        const pColl = gt('p' + p.id + '_collection', p.collectionName);
        const pDesc = gt('p' + p.id + '_desc', p.desc);
        const badgeKey = p.badge ? 'badge_' + p.badge.toLowerCase() : null;
        const pBadge = badgeKey ? gt(badgeKey, p.badge) : '';
        const addLabel = gt('product_add_bag', 'Add to Bag');
        const quickLabel = gt('product_quick_view', 'Quick View');
        const detailLabel = gt('product_view_details', 'View Details');
        const sizeBtns = p.sizes.map((sz, i) => '<button class="card-size-btn' + (i===0?' active':'') + '" data-size="' + sz + '">' + sz + '</button>').join('');

        return '<div class="product-card" data-category="' + p.collection + '">' +
          '<div class="product-img-wrap">' +
            '<img src="' + p.img + '" alt="' + pName + '" class="product-img" loading="lazy" />' +
            '<div class="product-overlay">' +
              '<button class="overlay-btn-quick" data-product="' + p.id + '">' + quickLabel + '</button>' +
              '<a href="product-detail.html?id=' + p.id + '" class="overlay-btn-view">' + detailLabel + '</a>' +
            '</div>' +
            '<button class="wishlist-btn" aria-label="Add to wishlist">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
            '</button>' +
            (pBadge ? '<div class="product-badge">' + pBadge + '</div>' : '') +
          '</div>' +
          '<div class="product-info">' +
            '<div class="product-meta">' +
              '<span class="product-collection">' + pColl + '</span>' +
              '<span class="color-swatch-sm" style="background:' + p.colorHex + '" title="' + p.colorName + '"></span>' +
            '</div>' +
            '<h3 class="product-name"><a href="product-detail.html?id=' + p.id + '">' + pName + '</a></h3>' +
            '<p class="product-desc">' + pDesc + '</p>' +
            '<div class="card-sizes">' + sizeBtns + '</div>' +
            '<div class="product-footer">' +
              '<span class="product-price">' + p.priceFormatted + '</span>' +
              '<button class="add-to-bag" data-id="' + p.id + '">' +
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' +
                '<span>' + addLabel + '</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');

      shopGrid.querySelectorAll('.product-card').forEach(card => {
        card.querySelectorAll('.card-size-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            card.querySelectorAll('.card-size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
          });
        });
      });

      shopGrid.querySelectorAll('.add-to-bag').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = parseInt(btn.dataset.id);
          const p = products[id];
          const card = btn.closest('.product-card');
          const activeSize = card.querySelector('.card-size-btn.active');
          if (!activeSize) {
            const msg = typeof I18n !== 'undefined' ? I18n.t('select_size_prompt') : 'Please select a size first';
            showToast(msg);
            card.querySelectorAll('.card-size-btn').forEach(b => {
              b.classList.add('shake');
              setTimeout(() => b.classList.remove('shake'), 500);
            });
            return;
          }
          Cart.add(id, activeSize.dataset.size, p.color, 1);
          const pN = typeof I18n !== 'undefined' ? I18n.t('p' + id + '_name') : p.name;
          btn.classList.add('added');
          setTimeout(() => btn.classList.remove('added'), 1500);
          showToast('Added: ' + pN + ' (' + activeSize.dataset.size + ')');
        });
      });

      shopGrid.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          btn.classList.toggle('liked');
        });
      });

      shopGrid.querySelectorAll('.overlay-btn-quick[data-product]').forEach(btn => {
        btn.addEventListener('click', () => openModal(parseInt(btn.dataset.product)));
      });
    };

    window.__rerenderProducts = renderShopProducts;

    // Listen to Collection inputs
    document.querySelectorAll('input[name="collection"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        currentFilters.collection = e.target.value;
        renderShopProducts();
      });
    });

    // Listen to Color selection
    document.querySelectorAll('.filter-color-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        document.querySelectorAll('.filter-color-dot').forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        currentFilters.color = dot.dataset.color;
        renderShopProducts();
      });
    });

    // Listen to Size selection
    document.querySelectorAll('.filter-size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilters.size = btn.dataset.size;
        renderShopProducts();
      });
    });

    // Listen to Sort drop-down
    const sortSelect = document.getElementById('shop-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        currentFilters.sort = e.target.value;
        renderShopProducts();
      });
    }

    renderShopProducts();
  }

  /* =====================
     PRODUCT DETAIL RENDERER
  ===================== */
  const detailContainer = document.getElementById('product-detail-wrap');
  if (detailContainer) {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 1;
    const p = products[productId];

    if (p) {
      const renderProductDetail = () => {
        const pName = I18n.t('p' + p.id + '_name');
        const pColl = I18n.t('p' + p.id + '_collection');
        const pDesc = I18n.t('p' + p.id + '_desc');
        const pColor = I18n.t('p' + p.id + '_color');
        
        const labelColor = I18n.t('detail_color');
        const labelSelectSize = I18n.t('detail_select_size');
        const labelQuantity = I18n.t('detail_quantity');
        const labelAddBag = I18n.t('detail_add_bag');
        
        const matTitle = I18n.t('detail_material_title');
        const matDesc = I18n.t('detail_material_desc');
        const careTitle = I18n.t('detail_care_title');
        const careDesc = I18n.t('detail_care_desc');
        const delTitle = I18n.t('detail_delivery_title');
        const delDesc = I18n.t('detail_delivery_desc');

        const hl1 = I18n.t('detail_hl_1');
        const hl2 = I18n.t('detail_hl_2');
        const hl3 = I18n.t('detail_hl_3');

        document.title = `${pName} — Bo Shelby XIX`;

        const breadcrumbName = document.getElementById('breadcrumb-product-name');
        if (breadcrumbName) {
          breadcrumbName.textContent = pName;
        }

        detailContainer.innerHTML = `
          <div class="product-gallery">
            <div class="gallery-thumbs">
              ${p.images.map((imgUrl, idx) => `
                <button class="thumb-item ${idx === 0 ? 'active' : ''}" data-index="${idx}">
                  <img src="${imgUrl}" alt="${pName} view" />
                </button>
              `).join('')}
            </div>
            <div class="gallery-main">
              <img src="${p.img}" alt="${pName}" id="main-gallery-img" />
            </div>
          </div>

          <div class="detail-info">
            <span class="modal-collection">${pColl}</span>
            <h1 class="detail-title">${pName}</h1>
            <span class="detail-price">${p.priceFormatted}</span>
            <p class="detail-desc">${pDesc}</p>

            <div class="detail-divider"></div>

            <div class="detail-option">
              <span class="option-label">${labelColor}: <strong>${pColor}</strong></span>
              <div class="detail-colors">
                <span class="detail-color-dot active">
                  <span style="background:${p.colorHex}"></span>
                </span>
              </div>
            </div>

            <div class="detail-option">
              <span class="option-label">${labelSelectSize}</span>
              <div class="detail-sizes">
                ${p.sizes.map((sz, idx) => `
                  <button class="detail-size-btn ${idx === 0 ? 'active' : ''}" data-size="${sz}">${sz}</button>
                `).join('')}
              </div>
            </div>

            <div class="detail-option">
              <span class="option-label">${labelQuantity}</span>
              <div class="quantity-wrap">
                <button class="qty-btn" id="qty-minus">—</button>
                <input type="number" class="qty-input" id="qty-input" value="1" min="1" readonly />
                <button class="qty-btn" id="qty-plus">+</button>
              </div>
            </div>

            <div class="detail-actions">
              <button class="btn-primary full-width" id="add-to-bag-detail">
                <span>${labelAddBag}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              </button>
            </div>

            <div class="detail-highlights">
              <div class="highlight-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${hl1}</span>
              </div>
              <div class="highlight-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${hl2}</span>
              </div>
              <div class="highlight-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${hl3}</span>
              </div>
            </div>

            <div class="detail-accordion">
              <div class="accordion-item">
                <button class="accordion-header">
                  <span>${matTitle}</span>
                  <span class="acc-icon">+</span>
                </button>
                <div class="accordion-content">
                  <p>${matDesc}</p>
                </div>
              </div>
              <div class="accordion-item">
                <button class="accordion-header">
                  <span>${careTitle}</span>
                  <span class="acc-icon">+</span>
                </button>
                <div class="accordion-content">
                  <p>${careDesc}</p>
                </div>
              </div>
              <div class="accordion-item">
                <button class="accordion-header">
                  <span>${delTitle}</span>
                  <span class="acc-icon">+</span>
                </button>
                <div class="accordion-content">
                  <p>${delDesc}</p>
                </div>
              </div>
            </div>
          </div>
        `;

        const mainImg = document.getElementById('main-gallery-img');
        detailContainer.querySelectorAll('.thumb-item').forEach(thumb => {
          thumb.addEventListener('click', () => {
            detailContainer.querySelectorAll('.thumb-item').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            mainImg.src = p.images[parseInt(thumb.dataset.index)];
          });
        });

        let selectedSize = p.sizes[0];
        detailContainer.querySelectorAll('.detail-size-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            detailContainer.querySelectorAll('.detail-size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSize = btn.dataset.size;
          });
        });

        const qtyInput = document.getElementById('qty-input');
        document.getElementById('qty-minus').addEventListener('click', () => {
          let current = parseInt(qtyInput.value) || 1;
          if (current > 1) qtyInput.value = current - 1;
        });
        document.getElementById('qty-plus').addEventListener('click', () => {
          let current = parseInt(qtyInput.value) || 1;
          qtyInput.value = current + 1;
        });

        document.getElementById('add-to-bag-detail').addEventListener('click', () => {
          const qty = parseInt(qtyInput.value) || 1;
          Cart.add(productId, selectedSize, p.color, qty);
          showToast(`"${pName}" (${selectedSize}) added to bag`);
        });

        detailContainer.querySelectorAll('.accordion-header').forEach(header => {
          header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('.acc-icon');
            const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';

            detailContainer.querySelectorAll('.accordion-content').forEach(c => c.style.maxHeight = '0px');
            detailContainer.querySelectorAll('.acc-icon').forEach(i => i.textContent = '+');

            if (!isOpen) {
              content.style.maxHeight = content.scrollHeight + 'px';
              icon.textContent = '—';
            }
          });
        });
      };

      renderProductDetail();
      window.__rerenderDetail = renderProductDetail;
    } else {
      window.location.href = 'shop.html';
    }
  }

  /* =====================
     COUPON SYSTEM HANDLERS
  ===================== */
  const initCouponHandlers = (pageType) => {
    const input = document.getElementById('coupon-code-input');
    const btn = document.getElementById('apply-coupon-btn');
    const msg = document.getElementById('coupon-message');

    if (!btn || !input) return;

    const currentCoupon = Cart.getCoupon();
    if (currentCoupon) {
      input.value = currentCoupon;
    }

    const apply = () => {
      const code = input.value.trim().toUpperCase();
      if (!code) {
        Cart.setCoupon(null);
        if (msg) {
          msg.textContent = '';
          msg.className = 'coupon-message';
        }
        if (pageType === 'cart') renderCartItems();
        if (pageType === 'checkout') renderCheckout();
        return;
      }

      const validCodes = ['SHELBY10', 'SHELBY20', 'BO30'];
      if (validCodes.includes(code)) {
        Cart.setCoupon(code);
        if (msg) {
          msg.textContent = typeof I18n !== 'undefined' ? I18n.t('coupon_applied') : 'Coupon applied successfully!';
          msg.className = 'coupon-message success';
        }
        showToast(typeof I18n !== 'undefined' ? I18n.t('coupon_applied') : 'Coupon applied!');
      } else {
        Cart.setCoupon(null);
        if (msg) {
          msg.textContent = typeof I18n !== 'undefined' ? I18n.t('coupon_invalid') : 'Invalid coupon code.';
          msg.className = 'coupon-message error';
        }
        showToast(typeof I18n !== 'undefined' ? I18n.t('coupon_invalid') : 'Invalid code.');
      }

      if (pageType === 'cart') renderCartItems();
      if (pageType === 'checkout') renderCheckout();
    };

    btn.addEventListener('click', apply);
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        apply();
      }
    });
  };

  /* =====================
     CART PAGE RENDERER
  ===================== */
  const cartGridWrap = document.getElementById('cart-grid-wrap');

  const renderCartItems = () => {
    if (!cartGridWrap) return;

    const items = Cart.getItems();

    if (items.length === 0) {
      cartGridWrap.innerHTML = `
        <div class="cart-empty-message">
          <h2>Your bag is empty.</h2>
          <p style="color:var(--stone);margin-bottom:30px">Dressed in silence means starting with a clean slate.</p>
          <a href="shop.html" class="btn-primary">
            <span>Explore Collection</span>
          </a>
        </div>
      `;
      const summarySide = document.querySelector('.cart-summary');
      if (summarySide) summarySide.style.display = 'none';
      return;
    }

    const headProduct = typeof I18n !== 'undefined' ? I18n.t('cart_head_product') : 'Product';
    const headQuantity = typeof I18n !== 'undefined' ? I18n.t('cart_head_quantity') : 'Quantity';
    const headSubtotal = typeof I18n !== 'undefined' ? I18n.t('cart_head_subtotal') : 'Subtotal';

    cartGridWrap.innerHTML = `
      <table class="cart-table">
        <thead>
          <tr>
            <th>${headProduct}</th>
            <th>${headQuantity}</th>
            <th>${headSubtotal}</th>
            <th></th>
          </tr>
        </thead>
        <tbody id="cart-tbody">
        </tbody>
      </table>
    `;

    const tbody = document.getElementById('cart-tbody');
    tbody.innerHTML = items.map(item => {
      const p = products[item.id];
      if (!p) return '';
      const sub = p.price * item.quantity;
      
      const pName = typeof I18n !== 'undefined' ? I18n.t('p' + p.id + '_name') : p.name;
      const labelSize = typeof I18n !== 'undefined' ? I18n.t('cart_item_size') : 'Size';
      const labelColor = typeof I18n !== 'undefined' ? I18n.t('cart_item_color') : 'Color';
      const colorName = typeof I18n !== 'undefined' ? I18n.t('p' + p.id + '_color') : p.colorName;
      const labelRemove = typeof I18n !== 'undefined' ? I18n.t('cart_item_remove') : 'Remove';

      return `
        <tr>
          <td>
            <div class="cart-product-cell">
              <img src="${p.img}" alt="${pName}" class="cart-item-img" />
              <div class="cart-item-info">
                <h3><a href="product-detail.html?id=${p.id}">${pName}</a></h3>
                <span class="cart-item-meta">${labelSize}: ${item.size} | ${labelColor}: ${colorName}</span>
              </div>
            </div>
          </td>
          <td>
            <div class="cart-qty-wrap">
              <button class="cart-qty-btn minus-btn" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">—</button>
              <input type="text" class="cart-qty-input" value="${item.quantity}" readonly />
              <button class="cart-qty-btn plus-btn" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">+</button>
            </div>
          </td>
          <td>
            <span class="product-price">EGP ${(sub).toLocaleString()}</span>
          </td>
          <td style="text-align:right">
            <button class="cart-remove-btn remove-btn" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">${labelRemove}</button>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('.minus-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        const size = btn.dataset.size;
        const color = btn.dataset.color;
        const items = Cart.getItems();
        const cur = items.find(i => i.id === id && i.size === size && i.color === color);
        if (cur && cur.quantity > 1) {
          Cart.updateQty(id, size, color, cur.quantity - 1);
          renderCartItems();
        }
      });
    });

    tbody.querySelectorAll('.plus-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        const size = btn.dataset.size;
        const color = btn.dataset.color;
        const items = Cart.getItems();
        const cur = items.find(i => i.id === id && i.size === size && i.color === color);
        if (cur) {
          Cart.updateQty(id, size, color, cur.quantity + 1);
          renderCartItems();
        }
      });
    });

    tbody.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        const size = btn.dataset.size;
        const color = btn.dataset.color;
        Cart.remove(id, size, color);
        renderCartItems();
        showToast('Item removed from bag');
      });
    });

    const sub = Cart.subtotal();
    const disc = Cart.discount();
    const tot = Cart.total();

    const subtotalRow = document.getElementById('cart-subtotal-amount');
    const discountRow = document.getElementById('cart-discount-row');
    const discountAmount = document.getElementById('cart-discount-amount');
    const totalRow = document.getElementById('cart-total-amount');

    if (subtotalRow) subtotalRow.textContent = `EGP ${sub.toLocaleString()}`;
    if (discountRow && discountAmount) {
      if (disc > 0) {
        discountAmount.textContent = `-EGP ${disc.toLocaleString()}`;
        discountRow.style.display = 'flex';
      } else {
        discountRow.style.display = 'none';
      }
    }
    if (totalRow) totalRow.textContent = `EGP ${tot.toLocaleString()}`;
  };

  if (cartGridWrap) {
    renderCartItems();
    initCouponHandlers('cart');
    window.__rerenderCart = renderCartItems;
  }

  /* =====================
     CHECKOUT RENDERER
  ===================== */
  const checkoutItemsWrap = document.getElementById('checkout-items-list');
  const checkoutSubtotal = document.getElementById('checkout-subtotal');
  const checkoutTotal = document.getElementById('checkout-total');
  const checkoutForm = document.getElementById('checkout-order-form');

  const renderCheckout = () => {
    if (!checkoutItemsWrap) return;
    const items = Cart.getItems();

    if (items.length === 0) {
      window.location.href = 'shop.html';
      return;
    }

    checkoutItemsWrap.innerHTML = items.map(item => {
      const p = products[item.id];
      if (!p) return '';
      const pName = typeof I18n !== 'undefined' ? I18n.t('p' + p.id + '_name') : p.name;
      const labelSize = typeof I18n !== 'undefined' ? I18n.t('cart_item_size') : 'Size';
      return `
        <div class="order-item-row">
          <div class="order-item-desc">
            <h4>${pName} × ${item.quantity}</h4>
            <span>${labelSize}: ${item.size}</span>
          </div>
          <span class="order-item-price">EGP ${(p.price * item.quantity).toLocaleString()}</span>
        </div>
      `;
    }).join('');

    const sub = Cart.subtotal();
    const disc = Cart.discount();
    const tot = Cart.total();

    if (checkoutSubtotal) checkoutSubtotal.textContent = `EGP ${sub.toLocaleString()}`;
    
    const discountRow = document.getElementById('checkout-discount-row');
    const discountAmount = document.getElementById('checkout-discount-amount');
    if (discountRow && discountAmount) {
      if (disc > 0) {
        discountAmount.textContent = `-EGP ${disc.toLocaleString()}`;
        discountRow.style.display = 'flex';
      } else {
        discountRow.style.display = 'none';
      }
    }
    
    if (checkoutTotal) checkoutTotal.textContent = `EGP ${tot.toLocaleString()}`;
  };

  if (checkoutItemsWrap) {
    renderCheckout();
    initCouponHandlers('checkout');
    window.__rerenderCheckout = renderCheckout;

    // Payment Selection Toggle
    const paymentMethods = document.querySelectorAll('.payment-method-option');
    paymentMethods.forEach(method => {
      method.addEventListener('click', () => {
        paymentMethods.forEach(m => m.classList.remove('selected'));
        method.classList.add('selected');
        const radio = method.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
      });
    });

    // Order checkout completion form handler
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', e => {
        e.preventDefault();
        showToast('Processing order... ✦');

        // Simulate checkout success
        setTimeout(() => {
          Cart.clear();
          Cart.setCoupon(null); // Clear coupon on successful checkout
          showToast('Order placed successfully! Thank you.');
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 1500);
        }, 1500);
      });
    }
  }

  /* =====================
     QUICK VIEW MODAL (FALLBACK DIALOG RENDERER)
  ===================== */
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose   = document.getElementById('modal-close');
  const modalInner   = document.getElementById('modal-inner');

  const openModal = (productId) => {
    const p = products[productId];
    if (!p) return;

    modalInner.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="modal-img" />
      <div class="modal-details">
        <span class="modal-collection">${p.collectionName}</span>
        <h2 class="modal-name">${p.name}</h2>
        <span class="modal-price">${p.priceFormatted}</span>
        <p class="modal-desc">${p.desc}</p>
        <span class="modal-size-label">Select Size</span>
        <div class="modal-sizes">
          ${p.sizes.map(s => `<button class="size-btn">${s}</button>`).join('')}
        </div>
        <button class="btn-primary full-width modal-add-btn" style="margin-top:8px">
          <span>Add to Bag</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        </button>
      </div>
    `;

    // Size selection
    let selectedSize = p.sizes[0];
    const sizeBtns = modalInner.querySelectorAll('.size-btn');
    sizeBtns.forEach((btn, idx) => {
      if (idx === 0) btn.classList.add('selected');
      btn.addEventListener('click', () => {
        sizeBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedSize = btn.textContent;
      });
    });

    // Modal add to bag
    const modalAddBtn = modalInner.querySelector('.modal-add-btn');
    if (modalAddBtn) {
      modalAddBtn.addEventListener('click', () => {
        Cart.add(p.id, selectedSize, p.color, 1);
        showToast(`"${p.name}" added to bag`);
        closeModal();
      });
    }

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (modalOverlay) {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', e => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  /* =====================
     TESTIMONIALS SLIDER
  ===================== */
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots   = document.querySelectorAll('.testi-dot');
  let currentSlide = 0;
  let autoSlideTimer = null;

  const goToSlide = (index) => {
    if (!slides.length) return;
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  };

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      resetAutoSlide();
    });
  });

  const autoSlide = () => {
    if (!slides.length) return;
    const next = (currentSlide + 1) % slides.length;
    goToSlide(next);
  };

  const startAutoSlide = () => {
    if (slides.length) {
      autoSlideTimer = setInterval(autoSlide, 5000);
    }
  };

  const resetAutoSlide = () => {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  };

  if (slides.length) startAutoSlide();

  /* =====================
     SCROLL REVEAL
  ===================== */
  const revealEls = document.querySelectorAll(
    '.product-card, .section-header, .story-images, .story-content, ' +
    '.craft-feature, .value-item, .contact-item, .footer-col, ' +
    '.testimonial-inner, .newsletter-content, .newsletter-form, ' +
    '.lookbook-label, .look-item'
  );

  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* =====================
     NEWSLETTER FORM
  ===================== */
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const emailInput = document.getElementById('email-input');
      if (emailInput && emailInput.value) {
        showToast('Welcome to the Bo Shelby circle ✦');
        emailInput.value = '';
      }
    });
  }

  /* =====================
     CONTACT FORM
  ===================== */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      showToast('Message sent. We\'ll be in touch soon.');
      contactForm.reset();
    });
  }

  /* =====================
     SMOOTH ANCHOR SCROLL
  ===================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* =====================
     PARALLAX HERO
  ===================== */
  const heroImg = document.getElementById('hero-main-img');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroImg.style.transform = `scale(1) translateY(${scrolled * 0.12}px)`;
      }
    }, { passive: true });
  }

  /* =====================
     LOOKBOOK ITEM CLICK
  ===================== */
  const lookItems = {
    'look-1': 2,
    'look-2': 1,
    'look-3': 3,
    'look-4': 4,
  };

  Object.entries(lookItems).forEach(([lookId, productId]) => {
    const el = document.getElementById(lookId);
    if (el) {
      el.addEventListener('click', () => openModal(productId));
      el.style.cursor = 'none';
    }
  });

  /* =====================
     DELEGATED EVENT LISTENERS (GLOBAL QUICK VIEW & ADD TO BAG)
     ===================== */
  document.addEventListener('click', e => {
    // Quick View button delegation
    const quickBtn = e.target.closest('.quick-view-btn') || e.target.closest('.overlay-btn-quick');
    if (quickBtn) {
      const prodId = parseInt(quickBtn.dataset.product || quickBtn.dataset.id);
      if (prodId && typeof openModal === 'function') {
        openModal(prodId);
      }
    }
  });

  document.addEventListener('click', e => {
    // Add to Bag button delegation (for home page cards and tab grid cards)
    const addBtn = e.target.closest('.add-to-bag');
    if (addBtn) {
      if (addBtn.id === 'add-to-bag-detail') return; // Handled by details page logic
      
      const card = addBtn.closest('.product-card');
      if (!card) return;
      
      const id = parseInt(addBtn.dataset.id);
      if (!id) return;
      
      const sizeBtns = card.querySelectorAll('.card-size-btn');
      if (sizeBtns.length > 0) {
        const activeSize = card.querySelector('.card-size-btn.active');
        if (!activeSize) {
          const msg = typeof I18n !== 'undefined' ? I18n.t('select_size_prompt') : 'Please select a size first';
          showToast(msg);
          sizeBtns.forEach(b => {
            b.classList.add('shake');
            setTimeout(() => b.classList.remove('shake'), 500);
          });
          return;
        }
        
        const p = products[id];
        Cart.add(id, activeSize.dataset.size, p.color, 1);
        const pN = typeof I18n !== 'undefined' ? I18n.t('p' + id + '_name') : p.name;
        addBtn.classList.add('added');
        setTimeout(() => addBtn.classList.remove('added'), 1500);
        showToast('Added: ' + pN + ' (' + activeSize.dataset.size + ')');
      } else {
        // If card doesn't have visible sizes (like main featured collections on load), open quick view or add size M
        const p = products[id];
        Cart.add(id, 'M', p.color, 1);
        const pN = typeof I18n !== 'undefined' ? I18n.t('p' + id + '_name') : p.name;
        addBtn.classList.add('added');
        setTimeout(() => addBtn.classList.remove('added'), 1500);
        showToast('Added: ' + pN + ' (M)');
      }
    }
  });

  /* =====================
     CURATED COLLECTION CAROUSEL
     ===================== */
  const track = document.getElementById('home-products-grid');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const progressFill = document.getElementById('carousel-progress-fill');

  if (track) {
    const updateProgress = () => {
      if (!progressFill) return;
      const scrollPercent = (track.scrollLeft / (track.scrollWidth - track.clientWidth)) * 100;
      const normalizedPercent = Math.abs(scrollPercent);
      progressFill.style.width = `${Math.max(15, Math.min(100, normalizedPercent + 25))}%`;
    };

    track.addEventListener('scroll', updateProgress, { passive: true });
    
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const isRtl = document.documentElement.dir === 'rtl';
        const scrollAmount = track.clientWidth * 0.75;
        track.scrollBy({ left: isRtl ? scrollAmount : -scrollAmount, behavior: 'smooth' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const isRtl = document.documentElement.dir === 'rtl';
        const scrollAmount = track.clientWidth * 0.75;
        track.scrollBy({ left: isRtl ? -scrollAmount : scrollAmount, behavior: 'smooth' });
      });
    }

    setTimeout(updateProgress, 300);
  }

  /* =====================
     CATEGORIES TABS SYSTEM
     ===================== */
  const tabsGrid = document.getElementById('tabs-products-grid');
  const tabBtns = document.querySelectorAll('.tab-control-btn');

  if (tabsGrid) {
    const renderTabProducts = (collectionCode) => {
      let filtered = Object.values(products).filter(p => p.collection === collectionCode);
      
      const gt = (k, fallback) => {
        if (typeof I18n === 'undefined') return fallback;
        const v = I18n.t(k);
        return (v && v !== k) ? v : fallback;
      };

      tabsGrid.innerHTML = filtered.map(p => {
        const pName = gt('p' + p.id + '_name', p.name);
        const pColl = gt('p' + p.id + '_collection', p.collectionName);
        const pDesc = gt('p' + p.id + '_desc', p.desc);
        const badgeKey = p.badge ? 'badge_' + p.badge.toLowerCase() : null;
        const pBadge = badgeKey ? gt(badgeKey, p.badge) : '';
        const addLabel = gt('product_add_bag', 'Add to Bag');
        const quickLabel = gt('product_quick_view', 'Quick View');
        const detailLabel = gt('product_view_details', 'View Details');
        const sizeBtns = p.sizes.map((sz, i) => '<button class="card-size-btn' + (i===0?' active':'') + '" data-size="' + sz + '">' + sz + '</button>').join('');

        return '<div class="product-card reveal visible" data-category="' + p.collection + '">' +
          '<div class="product-img-wrap">' +
            '<img src="' + p.img + '" alt="' + pName + '" class="product-img" loading="lazy" />' +
            '<div class="product-overlay">' +
              '<button class="overlay-btn-quick" data-product="' + p.id + '">' + quickLabel + '</button>' +
              '<a href="product-detail.html?id=' + p.id + '" class="overlay-btn-view">' + detailLabel + '</a>' +
            '</div>' +
            '<button class="wishlist-btn" aria-label="Add to wishlist">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
            '</button>' +
            (pBadge ? '<div class="product-badge">' + pBadge + '</div>' : '') +
          '</div>' +
          '<div class="product-info">' +
            '<div class="product-meta">' +
              '<span class="product-collection">' + pColl + '</span>' +
              '<span class="color-swatch-sm" style="background:' + p.colorHex + '" title="' + p.colorName + '"></span>' +
            '</div>' +
            '<h3 class="product-name"><a href="product-detail.html?id=' + p.id + '">' + pName + '</a></h3>' +
            '<p class="product-desc">' + pDesc + '</p>' +
            '<div class="card-sizes">' + sizeBtns + '</div>' +
            '<div class="product-footer">' +
              '<span class="product-price">' + p.priceFormatted + '</span>' +
              '<button class="add-to-bag" data-id="' + p.id + '">' +
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' +
                '<span>' + addLabel + '</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');

      // Local interactive buttons bindings
      tabsGrid.querySelectorAll('.product-card').forEach(card => {
        card.querySelectorAll('.card-size-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            card.querySelectorAll('.card-size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
          });
        });
      });

      tabsGrid.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          btn.classList.toggle('liked');
        });
      });
    };

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const col = btn.dataset.tabCollection;
        
        tabsGrid.style.opacity = '0';
        tabsGrid.style.transform = 'translateY(8px)';
        
        setTimeout(() => {
          renderTabProducts(col);
          tabsGrid.style.opacity = '1';
          tabsGrid.style.transform = 'translateY(0)';
        }, 200);
      });
    });

    renderTabProducts('classic');
    window.__rerenderTabs = () => {
      const activeBtn = document.querySelector('.tab-control-btn.active');
      if (activeBtn) renderTabProducts(activeBtn.dataset.tabCollection);
    };
  }

  /* =====================
     INIT COMPLETE
     ===================== */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  setTimeout(() => { document.body.style.opacity = '1'; }, 60);

});
