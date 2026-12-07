/* ==========================================================================
   OSMOCHEESE — OCEAN BLUE DIGITAL STORE
   Full Storefront, WhatsApp Direct Checkout & Dynamic Admin Management
   ========================================================================== */

   (function () {
    'use strict';
  
    const STORAGE_KEYS = {
      PRODUCTS: 'osmocheese_products_v1',
      CATEGORIES: 'osmocheese_categories_v1',
      TESTIMONIALS: 'osmocheese_testimonials_v1',
      SETTINGS: 'osmocheese_settings_v1',
      ADMIN_SESSION: 'osmocheese_admin_logged_in'
    };
  
    const DEFAULT_CATEGORIES = [
      { id: 'cat-canva', name: 'Canva Premium', description: 'Akses penuh elemen, font, dan fitur desain Pro' },
      { id: 'cat-editing', name: 'Editing Apps', description: 'CapCut Pro & aplikasi edit foto/video aesthetic' },
      { id: 'cat-streaming', name: 'Streaming & Entertainment', description: 'Hiburan musik & film favorit bebas iklan' },
      { id: 'cat-templates', name: 'Digital Templates', description: 'Planner, Notion, CV & template feed Instagram' },
      { id: 'cat-other', name: 'Other Digital Products', description: 'Berbagai kebutuhan digital pilihan lainnya' }
    ];
  
    // Default Store Settings (Editable via Admin Dashboard without touching code)
    const DEFAULT_SETTINGS = {
      whatsappNumber: '6282354921009',
      instagramHandle: '@osmocheese',
      instagramUrl: 'https://instagram.com/osmocheese',
      heroTagline: 'Curated Ocean Blue Digital Boutique',
      supabaseUrl: 'https://hxruxlmaxoquxuqayshq.supabase.co',
      supabaseAnonKey: 'sb_publishable_WV35fiJoh1Gn5Wikz6UAzg_ZNrpHzQl'
    };
  
    // Clean Initial Product Catalog
    const DEFAULT_PRODUCTS = [
      {
        id: 'prod-canva-pro',
        name: 'Canva Pro',
        category: 'Canva Premium',
        description: 'Akses fitur Canva Pro termasuk ribuan template premium, Magic Resize, Background Remover, dan koleksi font lengkap.',
        price: 15000,
        duration: '1 Bulan',
        variants: [
          { label: '1 Bulan', price: 15000 },
          { label: '3 Bulan', price: 35000 },
          { label: '1 Tahun', price: 85000 }
        ],
        image: '',
        available: true,
        bestSeller: true
      },
      {
        id: 'prod-canva-edu-team',
        name: 'Canva Designer Pack',
        category: 'Canva Premium',
        description: 'Paket akses desain Canva untuk kebutuhan konten media sosial, presentasi kuliah, dan materi bisnis kreatif.',
        price: 25000,
        duration: '1 Tahun',
        variants: [
          { label: '6 Bulan', price: 18000 },
          { label: '1 Tahun', price: 25000 }
        ],
        image: '',
        available: true,
        bestSeller: false
      },
      {
        id: 'prod-capcut-pro',
        name: 'CapCut Pro',
        category: 'Editing Apps',
        description: 'Edit video Reels & TikTok lebih estetik dengan efek transisi Pro, auto-caption, dan ekspor kualitas tinggi tanpa watermark.',
        price: 20000,
        duration: '1 Bulan',
        variants: [
          { label: '1 Bulan', price: 20000 },
          { label: '3 Bulan', price: 52000 }
        ],
        image: '',
        available: true,
        bestSeller: true
      },
      {
        id: 'prod-lightroom-presets',
        name: 'Ocean Breeze Lightroom Presets',
        category: 'Editing Apps',
        description: 'Koleksi 15 preset foto bernuansa biru laut lembut dan clean aesthetic untuk feed Instagram yang harmonis.',
        price: 19000,
        duration: 'Lifetime File',
        variants: [
          { label: 'Mobile DNG (15 Presets)', price: 19000 },
          { label: 'Mobile + Desktop Bundle', price: 29000 }
        ],
        image: '',
        available: true,
        bestSeller: false
      },
      {
        id: 'prod-music-streaming',
        name: 'Music Streaming Premium',
        category: 'Streaming & Entertainment',
        description: 'Nikmati playlist favorit bebas iklan, kualitas audio jernih, dan mode offline untuk menemani aktivitas harianmu.',
        price: 22000,
        duration: '1 Bulan',
        variants: [
          { label: '1 Bulan', price: 22000 },
          { label: '2 Bulan', price: 40000 }
        ],
        image: '',
        available: true,
        bestSeller: true
      },
      {
        id: 'prod-notion-planner',
        name: 'Aesthetic Ocean Digital Planner',
        category: 'Digital Templates',
        description: 'Template Notion & PDF Planner serbaguna untuk mengatur jadwal kuliah, keuangan pribadi, habit tracker, dan to-do list.',
        price: 25000,
        duration: 'Lifetime Access',
        variants: [
          { label: 'Notion Template', price: 25000 },
          { label: 'Notion + GoodNotes PDF', price: 38000 }
        ],
        image: '',
        available: true,
        bestSeller: true
      },
      {
        id: 'prod-ig-feed-kit',
        name: 'Instagram Soft Blue Feed Kit',
        category: 'Digital Templates',
        description: '30 template Canva siap edit untuk feed dan story Instagram bertema minimalis biru lembut.',
        price: 29000,
        duration: 'Lifetime Access',
        variants: [
          { label: '30 Feed + 15 Story Templates', price: 29000 }
        ],
        image: '',
        available: true,
        bestSeller: false
      },
      {
        id: 'prod-cloud-note-plus',
        name: 'Productivity & Cloud Note Pro',
        category: 'Other Digital Products',
        description: 'Aplikasi catatan digital dan penyimpanan dokumen praktis untuk menunjang produktivitas belajar dan kerja.',
        price: 18000,
        duration: '1 Bulan',
        variants: [
          { label: '1 Bulan', price: 18000 },
          { label: '3 Bulan', price: 48000 }
        ],
        image: '',
        available: true,
        bestSeller: false
      }
    ];
  
    // Application State
    let products = [];
    let categories = [];
    let testimonials = [];
    let settings = { ...DEFAULT_SETTINGS };
    let activeCategoryFilter = 'All';
    let searchQuery = '';
    let supabaseClient = null;
    let isAdminAuthenticated = sessionStorage.getItem(STORAGE_KEYS.ADMIN_SESSION) === 'true';
  
    // ==========================================================================
    // UTILITIES & FORMATTING
    // ==========================================================================
    function formatRupiah(amount) {
      const num = Number(amount) || 0;
      return 'Rp ' + num.toLocaleString('id-ID');
    }
  
    function showToast(message) {
      const container = document.getElementById('toastContainer');
      if (!container) return;
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.textContent = message;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-8px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 260);
      }, 2800);
    }
  
    function escapeHtml(str) {
      const div = document.createElement('div');
      div.textContent = str == null ? '' : String(str);
      return div.innerHTML;
    }
  
    // ==========================================================================
    // WHATSAPP DIRECT CHECKOUT SYSTEM
    // ==========================================================================
    function buildWhatsAppOrderUrl(productName, productPriceFormatted, variantLabel) {
      const cleanPhone = (settings.whatsappNumber || DEFAULT_SETTINGS.whatsappNumber).replace(/[^0-9]/g, '');
      const message =
        `Halo Admin! 👋\n` +
        `Saya tertarik untuk membeli produk berikut:\n` +
        `Produk: ${productName}\n` +
        `Harga: ${productPriceFormatted}\n` +
        `Varian: ${variantLabel || 'Standar'}\n` +
        `Apakah produknya masih tersedia? Saya ingin melakukan pemesanan.\n` +
        `Terima kasih!`;
  
      return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    }
  
    function buildWhatsAppGeneralUrl() {
      const cleanPhone = (settings.whatsappNumber || DEFAULT_SETTINGS.whatsappNumber).replace(/[^0-9]/g, '');
      const message =
        `Halo Admin Osmocheese! 👋\n` +
        `Saya ingin bertanya seputar produk digital yang tersedia di katalog. Terima kasih!`;
      return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    }
  
    function openWhatsAppUrl(url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  
    // ==========================================================================
    // STORAGE & SUPABASE DATABASE SYNC
    // ==========================================================================
    function initSupabaseIfConfigured() {
      supabaseClient = null;
      const badge = document.getElementById('dbModeBadge');
      if (settings.supabaseUrl && settings.supabaseAnonKey && window.supabase) {
        try {
          supabaseClient = window.supabase.createClient(settings.supabaseUrl, settings.supabaseAnonKey);
          if (badge) badge.textContent = 'Supabase Cloud Connected';
        } catch (err) {
          console.warn('Supabase init warning:', err);
          if (badge) badge.textContent = 'Local Storage Mode';
        }
      } else {
        if (badge) badge.textContent = 'Local Storage Mode';
      }
    }
  
    async function loadInitialData() {
      // Load Settings
      try {
        const savedSettings = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || 'null');
        if (savedSettings) {
          const cleanUrl = (savedSettings.supabaseUrl || DEFAULT_SETTINGS.supabaseUrl).replace(/\/rest\/v1\/?$/, '');
          settings = {
            ...DEFAULT_SETTINGS,
            ...savedSettings,
            supabaseUrl: cleanUrl || DEFAULT_SETTINGS.supabaseUrl,
            supabaseAnonKey: savedSettings.supabaseAnonKey || DEFAULT_SETTINGS.supabaseAnonKey
          };
        }
      } catch (_) {}
  
      initSupabaseIfConfigured();
  
      // Load Categories
      try {
        const savedCategories = JSON.parse(localStorage.getItem(STORAGE_KEYS.CATEGORIES) || 'null');
        categories = Array.isArray(savedCategories) && savedCategories.length > 0
          ? savedCategories
          : JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
      } catch (_) {
        categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
      }
  
      if (supabaseClient) {
        try {
          const { data, error } = await supabaseClient
            .from('categories')
            .select('*')
            .order('created_at', { ascending: true });
          if (!error && Array.isArray(data) && data.length > 0) {
            categories = data.map((row) => ({
              id: row.id,
              name: row.name,
              description: row.description || ''
            }));
            localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
          } else if (!error && Array.isArray(data) && data.length === 0) {
            await supabaseClient.from('categories').insert(DEFAULT_CATEGORIES);
          }
        } catch (_) {}
      }
  
      // Load Products
      let loadedFromCloud = false;
      if (supabaseClient) {
        try {
          const { data, error } = await supabaseClient
            .from('products')
            .select('*')
            .order('created_at', { ascending: true });
          if (!error && Array.isArray(data) && data.length > 0) {
            products = data.map(normalizeProductRow);
            localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
            loadedFromCloud = true;
          }
        } catch (err) {
          console.warn('Cloud fetch fallback to local:', err);
        }
      }
  
      if (!loadedFromCloud) {
        try {
          const savedProducts = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS) || 'null');
          if (Array.isArray(savedProducts) && savedProducts.length > 0) {
            products = savedProducts;
          } else {
            products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
            localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
          }
        } catch (_) {
          products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
        }
      }
  
      // Load Testimonials
      try {
        const savedTestimonials = JSON.parse(localStorage.getItem(STORAGE_KEYS.TESTIMONIALS) || 'null');
        testimonials = Array.isArray(savedTestimonials) ? savedTestimonials : [];
      } catch (_) {
        testimonials = [];
      }
  
      if (supabaseClient) {
        try {
          const { data, error } = await supabaseClient
            .from('testimonials')
            .select('*')
            .order('created_at', { ascending: false });
          if (!error && Array.isArray(data)) {
            testimonials = data;
            localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(testimonials));
          }
        } catch (_) {}
      }
    }
  
    function normalizeProductRow(row) {
      return {
        id: row.id,
        name: row.name,
        category: row.category,
        description: row.description,
        price: Number(row.price) || 0,
        duration: row.duration || 'Standar',
        variants: Array.isArray(row.variants) ? row.variants : [],
        image: row.image || '',
        available: row.available !== false,
        bestSeller: Boolean(row.best_seller ?? row.bestSeller)
      };
    }
  
    async function persistProducts() {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    }
  
    async function persistCategories() {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    }
  
    async function persistTestimonials() {
      localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(testimonials));
    }
  
    function persistSettings() {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      initSupabaseIfConfigured();
    }
  
    // ==========================================================================
    // RENDER STOREFRONT UI
    // ==========================================================================
    function applyStoreSettingsToUI() {
      const taglineEl = document.getElementById('heroTaglineText');
      if (taglineEl) taglineEl.textContent = settings.heroTagline;
  
      const igLink = document.getElementById('footerIgLink');
      const igHandle = document.getElementById('footerIgHandle');
      if (igLink) igLink.href = settings.instagramUrl || 'https://instagram.com';
      if (igHandle) igHandle.textContent = settings.instagramHandle || '@osmocheese';
    }
  
    function renderCategoryCards() {
      const grid = document.getElementById('categoryGrid');
      if (!grid) return;
  
      grid.innerHTML = categories
        .map((cat) => {
          const count = products.filter((p) => p.category === cat.name).length;
          return `
            <button type="button" class="category-card" data-category="${escapeHtml(cat.name)}">
              <div class="cat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                  <path d="M12 2L14.8 8.5L22 9.3L16.5 14L18.2 21L12 17.3L5.8 21L7.5 14L2 9.3L9.2 8.5L12 2Z" stroke-linejoin="round"/>
                </svg>
              </div>
              <h3>${escapeHtml(cat.name)}</h3>
              <p>${escapeHtml(cat.description)}</p>
              <span class="cat-count">${count} Produk</span>
            </button>
          `;
        })
        .join('');
    }
  
    function renderCategoryFilterPills() {
      const container = document.getElementById('categoryFilterPills');
      if (!container) return;
  
      const allPill = `<button type="button" class="filter-pill ${activeCategoryFilter === 'All' ? 'active' : ''}" data-filter="All">All Products</button>`;
      const catPills = categories
        .map(
          (cat) => `
          <button type="button" class="filter-pill ${activeCategoryFilter === cat.name ? 'active' : ''}" data-filter="${escapeHtml(cat.name)}">
            ${escapeHtml(cat.name)}
          </button>
        `
        )
        .join('');
  
      container.innerHTML = allPill + catPills;
    }
  
    function renderProductCategoryOptions() {
      const select = document.getElementById('prodCategory');
      if (!select) return;
      const currentVal = select.value;
      select.innerHTML = categories
        .map((cat) => `<option value="${escapeHtml(cat.name)}">${escapeHtml(cat.name)}</option>`)
        .join('');
      if (currentVal && categories.some((c) => c.name === currentVal)) {
        select.value = currentVal;
      }
    }
  
    function renderAdminCategoriesList() {
      const list = document.getElementById('adminCategoriesList');
      if (!list) return;
  
      if (categories.length === 0) {
        list.innerHTML = `<p class="text-sm text-muted">Belum ada kategori tersimpan.</p>`;
        return;
      }
  
      list.innerHTML = categories
        .map((cat) => {
          const count = products.filter((p) => p.category === cat.name).length;
          return `
            <div class="admin-testi-item">
              <div>
                <strong>${escapeHtml(cat.name)}</strong> <span class="text-sm text-muted">(${count} produk)</span>
                <p class="text-sm mt-2">${escapeHtml(cat.description)}</p>
              </div>
              <div class="table-actions">
                <button type="button" class="btn-xs" data-edit-category="${escapeHtml(cat.id)}">Edit</button>
                <button type="button" class="btn-xs danger" data-delete-category="${escapeHtml(cat.id)}">Hapus</button>
              </div>
            </div>
          `;
        })
        .join('');
    }
  
    function startEditCategory(catId) {
      const target = categories.find((c) => c.id === catId);
      if (!target) return;
  
      const idInput = document.getElementById('editCategoryId');
      if (idInput) idInput.value = target.id;
      document.getElementById('catNameInput').value = target.name;
      document.getElementById('catDescInput').value = target.description || '';
  
      const submitBtn = document.getElementById('categorySubmitBtn');
      const cancelBtn = document.getElementById('cancelCategoryEditBtn');
      if (submitBtn) submitBtn.textContent = 'Simpan Perubahan';
      if (cancelBtn) cancelBtn.classList.remove('hidden');
  
      const form = document.getElementById('categoryForm');
      if (form) form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  
    function resetCategoryForm() {
      const form = document.getElementById('categoryForm');
      if (form) form.reset();
      const idInput = document.getElementById('editCategoryId');
      if (idInput) idInput.value = '';
  
      const submitBtn = document.getElementById('categorySubmitBtn');
      const cancelBtn = document.getElementById('cancelCategoryEditBtn');
      if (submitBtn) submitBtn.textContent = '+ Tambah Kategori';
      if (cancelBtn) cancelBtn.classList.add('hidden');
    }
  
    async function deleteCategoryById(catId) {
      const target = categories.find((c) => c.id === catId);
      if (!target) return;
      if (!confirm(`Hapus kategori "${target.name}"?`)) return;
  
      categories = categories.filter((c) => c.id !== catId);
      await persistCategories();
  
      if (supabaseClient) {
        try {
          await supabaseClient.from('categories').delete().eq('id', catId);
        } catch (_) {}
      }
  
      if (activeCategoryFilter === target.name) {
        activeCategoryFilter = 'All';
      }
  
      refreshAllViews();
      showToast('Kategori berhasil dihapus.');
    }
  
    function createProductCardHTML(product) {
      const formattedPrice = formatRupiah(product.price);
      const hasVariants = Array.isArray(product.variants) && product.variants.length > 0;
      const defaultVariant = hasVariants ? product.variants[0].label : product.duration;
      const displayPrice = hasVariants ? formatRupiah(product.variants[0].price) : formattedPrice;
  
      const mediaContent = product.image
        ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />`
        : `<div class="product-mockup-art">
             <div class="mockup-pearl-icon" aria-hidden="true">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                 <path d="M12 3l2.4 5.2L20 10.6l-5.6 2.4L12 18.2l-2.4-5.2L4 10.6l5.6-2.4L12 3z" stroke-linejoin="round"/>
               </svg>
             </div>
             <span class="mockup-cat-label">${escapeHtml(product.category)}</span>
           </div>`;
  
      return `
        <article class="product-card" data-product-id="${escapeHtml(product.id)}">
          <div class="product-media" data-action="detail" data-id="${escapeHtml(product.id)}">
            ${mediaContent}
            <div class="product-badges">
              ${product.bestSeller ? '<span class="badge-bestseller">✦ Best Seller</span>' : '<span></span>'}
              <span class="badge-stock ${product.available ? '' : 'out'}">
                ${product.available ? 'Tersedia' : 'Habis'}
              </span>
            </div>
          </div>
  
          <div class="product-body">
            <span class="product-cat-tag">${escapeHtml(product.category)}</span>
            <h3 class="product-title" data-action="detail" data-id="${escapeHtml(product.id)}">${escapeHtml(product.name)}</h3>
            <p class="product-desc">${escapeHtml(product.description)}</p>
  
            <div class="product-meta">
              <span class="product-price">${displayPrice}</span>
              <span class="product-duration">${escapeHtml(defaultVariant)}</span>
            </div>
  
            <div class="product-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-action="detail" data-id="${escapeHtml(product.id)}">
                Detail
              </button>
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-action="buy"
                data-id="${escapeHtml(product.id)}"
                ${product.available ? '' : 'disabled'}
              >
                ${product.available ? 'Buy Now' : 'Stok Habis'}
              </button>
            </div>
          </div>
        </article>
      `;
    }
  
    function renderBestSellers() {
      const grid = document.getElementById('bestSellerGrid');
      if (!grid) return;
      const bestSellers = products.filter((p) => p.bestSeller);
      if (bestSellers.length === 0) {
        grid.innerHTML = `<p class="text-muted">Belum ada produk yang ditandai sebagai Best Seller.</p>`;
        return;
      }
      grid.innerHTML = bestSellers.map(createProductCardHTML).join('');
    }
  
    function renderAllProducts() {
      const grid = document.getElementById('allProductsGrid');
      const emptyState = document.getElementById('emptyProductsState');
      if (!grid || !emptyState) return;
  
      const query = searchQuery.trim().toLowerCase();
      const filtered = products.filter((p) => {
        const matchesCat = activeCategoryFilter === 'All' || p.category === activeCategoryFilter;
        const matchesQuery =
          !query ||
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          (p.duration && p.duration.toLowerCase().includes(query));
        return matchesCat && matchesQuery;
      });
  
      if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
      } else {
        emptyState.classList.add('hidden');
        grid.innerHTML = filtered.map(createProductCardHTML).join('');
      }
    }
  
    function renderTestimonials() {
      const container = document.getElementById('testimonialsContainer');
      if (!container) return;
  
      if (!testimonials || testimonials.length === 0) {
        container.innerHTML = `
          <div class="testimonial-placeholder">
            <h3>Belum Ada Testimoni Ditampilkan</h3>
            <p>Ulasan pelanggan asli akan ditampilkan di sini setelah ditambahkan oleh admin Osmocheese.</p>
          </div>
        `;
        return;
      }
  
      container.innerHTML = `
        <div class="testimonial-grid">
          ${testimonials
            .map(
              (t) => `
            <article class="testimonial-card">
              <p class="testi-quote">“${escapeHtml(t.message)}”</p>
              <div class="testi-author">
                <div>
                  <strong>${escapeHtml(t.name)}</strong>
                  <span>Membeli: ${escapeHtml(t.product)}</span>
                </div>
                <span class="row-badge">Verified Buyer</span>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      `;
    }
  
    function refreshAllViews() {
      applyStoreSettingsToUI();
      renderCategoryCards();
      renderCategoryFilterPills();
      renderProductCategoryOptions();
      renderBestSellers();
      renderAllProducts();
      renderTestimonials();
      if (isAdminAuthenticated) {
        renderAdminOverview();
        renderAdminProductsTable();
        renderAdminCategoriesList();
        renderAdminTestimonialsList();
      }
    }
  
    // ==========================================================================
    // PRODUCT DETAIL MODAL & DYNAMIC VARIANT PRICING
    // ==========================================================================
    function openProductDetailModal(productId) {
      const product = products.find((p) => p.id === productId);
      if (!product) return;
  
      const modal = document.getElementById('productDetailModal');
      const body = document.getElementById('productDetailBody');
      if (!modal || !body) return;
  
      const variants =
        Array.isArray(product.variants) && product.variants.length > 0
          ? product.variants
          : [{ label: product.duration || 'Standar', price: product.price }];
  
      let selectedIndex = 0;
  
      function renderDetailContent() {
        const selectedVariant = variants[selectedIndex];
        const formattedPrice = formatRupiah(selectedVariant.price);
  
        const heroMedia = product.image
          ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />`
          : `<div class="product-mockup-art">
               <div class="mockup-pearl-icon" aria-hidden="true">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                   <path d="M12 3l2.4 5.2L20 10.6l-5.6 2.4L12 18.2l-2.4-5.2L4 10.6l5.6-2.4L12 3z" stroke-linejoin="round"/>
                 </svg>
               </div>
               <span class="mockup-cat-label">${escapeHtml(product.category)}</span>
             </div>`;
  
        body.innerHTML = `
          <div class="detail-hero-box">${heroMedia}</div>
          <span class="product-cat-tag">${escapeHtml(product.category)}</span>
          <h3 class="detail-title" id="detailModalTitle">${escapeHtml(product.name)}</h3>
          <p class="detail-desc">${escapeHtml(product.description)}</p>
  
          <span class="variant-selector-label">Pilih Varian / Durasi:</span>
          <div class="variant-options" id="detailVariantOptions">
            ${variants
              .map(
                (v, idx) => `
              <button
                type="button"
                class="variant-chip ${idx === selectedIndex ? 'active' : ''}"
                data-variant-idx="${idx}"
              >
                ${escapeHtml(v.label)} — ${formatRupiah(v.price)}
              </button>
            `
              )
              .join('')}
          </div>
  
          <div class="detail-checkout-bar">
            <div>
              <span class="detail-price-label">Total Harga (${escapeHtml(selectedVariant.label)})</span>
              <strong class="detail-price-val">${formattedPrice}</strong>
            </div>
  
            <button
              type="button"
              class="btn btn-primary btn-md"
              id="detailOrderWaBtn"
              ${product.available ? '' : 'disabled'}
            >
              ${product.available ? 'Order via WhatsApp' : 'Stok Habis'}
            </button>
          </div>
        `;
  
        body.querySelectorAll('[data-variant-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedIndex = Number(btn.getAttribute('data-variant-idx'));
            renderDetailContent();
          });
        });
  
        const orderBtn = document.getElementById('detailOrderWaBtn');
        if (orderBtn && product.available) {
          orderBtn.addEventListener('click', () => {
            const waUrl = buildWhatsAppOrderUrl(product.name, formattedPrice, selectedVariant.label);
            openWhatsAppUrl(waUrl);
          });
        }
      }
  
      renderDetailContent();
      modal.classList.remove('hidden');
    }
  
    function closeProductDetailModal() {
      const modal = document.getElementById('productDetailModal');
      if (modal) modal.classList.add('hidden');
    }
  
    // ==========================================================================
    // ADMIN DASHBOARD LOGIC
    // ==========================================================================
    function openAdminPortal() {
      const modal = document.getElementById('adminPortalModal');
      if (!modal) return;
      modal.classList.remove('hidden');
      syncAdminAuthUI();
    }
  
    function closeAdminPortal() {
      const modal = document.getElementById('adminPortalModal');
      if (modal) modal.classList.add('hidden');
    }
  
    function syncAdminAuthUI() {
      const loginView = document.getElementById('adminLoginView');
      const dashView = document.getElementById('adminDashboardView');
      const logoutBtn = document.getElementById('adminLogoutBtn');
  
      if (isAdminAuthenticated) {
        loginView.classList.add('hidden');
        dashView.classList.remove('hidden');
        logoutBtn.classList.remove('hidden');
        populateSettingsForm();
        renderAdminOverview();
        renderAdminProductsTable();
        renderAdminCategoriesList();
        renderProductCategoryOptions();
        renderAdminTestimonialsList();
      } else {
        loginView.classList.remove('hidden');
        dashView.classList.add('hidden');
        logoutBtn.classList.add('hidden');
      }
    }
  
    function renderAdminOverview() {
      const total = products.length;
      const available = products.filter((p) => p.available).length;
      const out = total - available;
      const best = products.filter((p) => p.bestSeller).length;
  
      document.getElementById('statTotalProducts').textContent = total;
      document.getElementById('statAvailableProducts').textContent = available;
      document.getElementById('statOutProducts').textContent = out;
      document.getElementById('statBestSellers').textContent = best;
  
      const tbody = document.getElementById('overviewTableBody');
      if (!tbody) return;
      tbody.innerHTML = products
        .map((p) => {
          const activePrice =
            Array.isArray(p.variants) && p.variants.length > 0 ? p.variants[0].price : p.price;
          return `
            <tr>
              <td><strong>${escapeHtml(p.name)}</strong></td>
              <td>${escapeHtml(p.category)}</td>
              <td>${formatRupiah(activePrice)}</td>
              <td>${p.available ? 'Tersedia' : 'Habis'}</td>
            </tr>
          `;
        })
        .join('');
    }
  
    function renderAdminProductsTable() {
      const tbody = document.getElementById('adminProductsTableBody');
      if (!tbody) return;
  
      tbody.innerHTML = products
        .map((p) => {
          const activePrice =
            Array.isArray(p.variants) && p.variants.length > 0 ? p.variants[0].price : p.price;
          const variantCount = Array.isArray(p.variants) ? p.variants.length : 0;
          return `
            <tr>
              <td>
                <strong>${escapeHtml(p.name)}</strong>
                ${p.bestSeller ? '<span class="row-badge">Best Seller</span>' : ''}
              </td>
              <td>${escapeHtml(p.category)}</td>
              <td>
                <strong>${formatRupiah(activePrice)}</strong>
                <div class="text-sm text-muted">${escapeHtml(p.duration)} ${variantCount > 1 ? `(${variantCount} varian)` : ''}</div>
              </td>
              <td>${p.available ? 'Tersedia' : 'Habis'}</td>
              <td>
                <div class="table-actions">
                  <button type="button" class="btn-xs" data-admin-edit="${escapeHtml(p.id)}">Edit</button>
                  <button type="button" class="btn-xs danger" data-admin-delete="${escapeHtml(p.id)}">Delete</button>
                </div>
              </td>
            </tr>
          `;
        })
        .join('');
    }
  
    function openProductEditor(product = null) {
      const form = document.getElementById('productEditorForm');
      const title = document.getElementById('productEditorTitle');
      if (!form || !title) return;
  
      form.classList.remove('hidden');
      if (product) {
        title.textContent = `Edit Produk: ${product.name}`;
        document.getElementById('editProductId').value = product.id;
        document.getElementById('prodName').value = product.name;
        document.getElementById('prodCategory').value = product.category;
        document.getElementById('prodPrice').value = product.price;
        document.getElementById('prodDuration').value = product.duration;
        document.getElementById('prodDescription').value = product.description;
        document.getElementById('prodImage').value = product.image || '';
        document.getElementById('prodAvailable').checked = Boolean(product.available);
        document.getElementById('prodBestSeller').checked = Boolean(product.bestSeller);
  
        const variantsText = Array.isArray(product.variants)
          ? product.variants.map((v) => `${v.label} | ${v.price}`).join('\n')
          : '';
        document.getElementById('prodVariants').value = variantsText;
      } else {
        title.textContent = 'Tambah Produk Baru';
        form.reset();
        document.getElementById('editProductId').value = '';
        document.getElementById('prodAvailable').checked = true;
        document.getElementById('prodBestSeller').checked = false;
      }
      form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  
    function closeProductEditor() {
      const form = document.getElementById('productEditorForm');
      if (form) form.classList.add('hidden');
    }
  
    function parseVariantsInput(rawText, fallbackLabel, fallbackPrice) {
      const lines = rawText
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
  
      if (lines.length === 0) {
        return [{ label: fallbackLabel || 'Standar', price: Number(fallbackPrice) || 0 }];
      }
  
      const parsed = [];
      for (const line of lines) {
        const parts = line.split('|');
        const label = (parts[0] || '').trim();
        const priceVal = Number((parts[1] || '').replace(/[^0-9]/g, ''));
        if (label) {
          parsed.push({
            label,
            price: priceVal > 0 ? priceVal : Number(fallbackPrice) || 0
          });
        }
      }
      return parsed.length > 0 ? parsed : [{ label: fallbackLabel || 'Standar', price: Number(fallbackPrice) || 0 }];
    }
  
    async function saveProductFromForm(e) {
      e.preventDefault();
      const existingId = document.getElementById('editProductId').value.trim();
      const name = document.getElementById('prodName').value.trim();
      const category = document.getElementById('prodCategory').value;
      const basePrice = Number(document.getElementById('prodPrice').value) || 0;
      const duration = document.getElementById('prodDuration').value.trim();
      const description = document.getElementById('prodDescription').value.trim();
      const image = document.getElementById('prodImage').value.trim();
      const available = document.getElementById('prodAvailable').checked;
      const bestSeller = document.getElementById('prodBestSeller').checked;
      const variantsRaw = document.getElementById('prodVariants').value;
  
      const variants = parseVariantsInput(variantsRaw, duration, basePrice);
      const effectivePrice = variants[0] ? variants[0].price : basePrice;
  
      const productPayload = {
        id: existingId || 'prod-' + Date.now(),
        name,
        category,
        description,
        price: effectivePrice,
        duration: variants[0] ? variants[0].label : duration,
        variants,
        image,
        available,
        bestSeller
      };
  
      if (existingId) {
        const idx = products.findIndex((p) => p.id === existingId);
        if (idx !== -1) products[idx] = productPayload;
      } else {
        products.push(productPayload);
      }
  
      await persistProducts();
  
      // Sync to Supabase if configured
      if (supabaseClient) {
        try {
          await supabaseClient.from('products').upsert({
            id: productPayload.id,
            name: productPayload.name,
            category: productPayload.category,
            description: productPayload.description,
            price: productPayload.price,
            duration: productPayload.duration,
            variants: productPayload.variants,
            image: productPayload.image,
            available: productPayload.available,
            best_seller: productPayload.bestSeller
          });
        } catch (err) {
          console.warn('Supabase product sync error:', err);
        }
      }
  
      closeProductEditor();
      refreshAllViews();
      showToast('Perubahan produk & harga berhasil disimpan!');
    }
  
    async function deleteProductById(productId) {
      const target = products.find((p) => p.id === productId);
      if (!target) return;
      if (!confirm(`Hapus produk "${target.name}" dari katalog?`)) return;
  
      products = products.filter((p) => p.id !== productId);
      await persistProducts();
  
      if (supabaseClient) {
        try {
          await supabaseClient.from('products').delete().eq('id', productId);
        } catch (_) {}
      }
  
      refreshAllViews();
      showToast('Produk berhasil dihapus.');
    }
  
    function renderAdminTestimonialsList() {
      const list = document.getElementById('adminTestimonialsList');
      if (!list) return;
  
      if (testimonials.length === 0) {
        list.innerHTML = `<p class="text-sm text-muted">Belum ada testimoni tersimpan.</p>`;
        return;
      }
  
      list.innerHTML = testimonials
        .map(
          (t) => `
          <div class="admin-testi-item">
            <div>
              <strong>${escapeHtml(t.name)}</strong> <span class="text-sm text-muted">(${escapeHtml(t.product)})</span>
              <p class="text-sm mt-2">“${escapeHtml(t.message)}”</p>
            </div>
            <button type="button" class="btn-xs danger" data-delete-testi="${escapeHtml(t.id)}">Hapus</button>
          </div>
        `
        )
        .join('');
    }
  
    function populateSettingsForm() {
      document.getElementById('settingWaNumber').value = settings.whatsappNumber || '';
      document.getElementById('settingIgHandle').value = settings.instagramHandle || '';
      document.getElementById('settingIgUrl').value = settings.instagramUrl || '';
      document.getElementById('settingHeroTagline').value = settings.heroTagline || '';
      document.getElementById('settingSupabaseUrl').value = settings.supabaseUrl || '';
      document.getElementById('settingSupabaseKey').value = settings.supabaseAnonKey || '';
    }
  
    // ==========================================================================
    // EVENT LISTENERS & INITIALIZATION
    // ==========================================================================
    function bindEvents() {
      // Mobile Menu Toggle
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      const mobileDrawer = document.getElementById('mobileDrawer');
      if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener('click', () => {
          const isOpen = mobileDrawer.classList.toggle('open');
          mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
          mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
        });
  
        mobileDrawer.querySelectorAll('a, button').forEach((item) => {
          item.addEventListener('click', () => {
            mobileDrawer.classList.remove('open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
          });
        });
      }
  
      // General WhatsApp CTA Buttons
      ['navWhatsappBtn', 'drawerWhatsappBtn', 'heroContactBtn', 'footerWaBtn', 'floatingWaBtn'].forEach((id) => {
        const btn = document.getElementById(id);
        if (btn) {
          btn.addEventListener('click', () => openWhatsAppUrl(buildWhatsAppGeneralUrl()));
        }
      });
  
      // Category Cards -> Smooth scroll & filter catalog
      const categoryGrid = document.getElementById('categoryGrid');
      if (categoryGrid) {
        categoryGrid.addEventListener('click', (e) => {
          const card = e.target.closest('.category-card');
          if (!card) return;
          activeCategoryFilter = card.getAttribute('data-category');
          renderCategoryFilterPills();
          renderAllProducts();
          const productsSection = document.getElementById('products');
          if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth' });
        });
      }
  
      // Search Input
      const searchInput = document.getElementById('productSearchInput');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          searchQuery = e.target.value;
          renderAllProducts();
        });
      }
  
      // Filter Pills
      const filterPillsContainer = document.getElementById('categoryFilterPills');
      if (filterPillsContainer) {
        filterPillsContainer.addEventListener('click', (e) => {
          const pill = e.target.closest('.filter-pill');
          if (!pill) return;
          activeCategoryFilter = pill.getAttribute('data-filter');
          renderCategoryFilterPills();
          renderAllProducts();
        });
      }
  
      // Add / Edit Category Form
      const categoryForm = document.getElementById('categoryForm');
      const cancelCatEditBtn = document.getElementById('cancelCategoryEditBtn');
      if (cancelCatEditBtn) {
        cancelCatEditBtn.addEventListener('click', resetCategoryForm);
      }
  
      if (categoryForm) {
        categoryForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          const idInput = document.getElementById('editCategoryId');
          const editId = idInput ? idInput.value.trim() : '';
          const name = document.getElementById('catNameInput').value.trim();
          const description = document.getElementById('catDescInput').value.trim();
          if (!name) return;
  
          if (categories.some((c) => c.id !== editId && c.name.toLowerCase() === name.toLowerCase())) {
            showToast('Kategori dengan nama tersebut sudah ada.');
            return;
          }
  
          if (editId) {
            const existing = categories.find((c) => c.id === editId);
            if (!existing) return;
  
            const oldName = existing.name;
            existing.name = name;
            existing.description = description || `Koleksi produk ${name}`;
            await persistCategories();
  
            if (supabaseClient) {
              try {
                await supabaseClient
                  .from('categories')
                  .update({ name: existing.name, description: existing.description })
                  .eq('id', editId);
              } catch (_) {}
            }
  
            if (oldName !== name) {
              let productsChanged = false;
              for (const prod of products) {
                if (prod.category === oldName) {
                  prod.category = name;
                  productsChanged = true;
                  if (supabaseClient) {
                    try {
                      await supabaseClient.from('products').update({ category: name }).eq('id', prod.id);
                    } catch (_) {}
                  }
                }
              }
              if (productsChanged) await persistProducts();
              if (activeCategoryFilter === oldName) activeCategoryFilter = name;
            }
  
            resetCategoryForm();
            refreshAllViews();
            showToast(`Kategori "${name}" berhasil diperbarui!`);
            return;
          }
  
          const newCat = {
            id: 'cat-' + Date.now(),
            name,
            description: description || `Koleksi produk ${name}`
          };
  
          categories.push(newCat);
          await persistCategories();
  
          if (supabaseClient) {
            try {
              await supabaseClient.from('categories').insert(newCat);
            } catch (_) {}
          }
  
          resetCategoryForm();
          refreshAllViews();
          showToast(`Kategori "${name}" berhasil ditambahkan!`);
        });
      }
  
      // Reset Filter Button
      const resetBtn = document.getElementById('resetFilterBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          searchQuery = '';
          activeCategoryFilter = 'All';
          if (searchInput) searchInput.value = '';
          renderCategoryFilterPills();
          renderAllProducts();
        });
      }
  
      // Delegated Clicks on Product Cards & Admin Buttons
      document.addEventListener('click', (e) => {
        const actionEl = e.target.closest('[data-action]');
        if (actionEl) {
          const action = actionEl.getAttribute('data-action');
          const id = actionEl.getAttribute('data-id');
          const product = products.find((p) => p.id === id);
          if (!product) return;
  
          if (action === 'detail') {
            openProductDetailModal(id);
          } else if (action === 'buy' && product.available) {
            const hasVariants = Array.isArray(product.variants) && product.variants.length > 0;
            const variantLabel = hasVariants ? product.variants[0].label : product.duration;
            const priceFormatted = hasVariants
              ? formatRupiah(product.variants[0].price)
              : formatRupiah(product.price);
            openWhatsAppUrl(buildWhatsAppOrderUrl(product.name, priceFormatted, variantLabel));
          }
        }
  
        const editId = e.target.getAttribute('data-admin-edit');
        if (editId) {
          const prod = products.find((p) => p.id === editId);
          if (prod) openProductEditor(prod);
        }
  
        const deleteId = e.target.getAttribute('data-admin-delete');
        if (deleteId) {
          deleteProductById(deleteId);
        }
  
        const deleteTestiId = e.target.getAttribute('data-delete-testi');
        if (deleteTestiId) {
          testimonials = testimonials.filter((t) => t.id !== deleteTestiId);
          persistTestimonials();
          if (supabaseClient) {
            supabaseClient.from('testimonials').delete().eq('id', deleteTestiId).then(() => {});
          }
          refreshAllViews();
          showToast('Testimoni dihapus.');
        }
  
        const editCatId = e.target.getAttribute('data-edit-category');
        if (editCatId) {
          startEditCategory(editCatId);
        }
  
        const deleteCatId = e.target.getAttribute('data-delete-category');
        if (deleteCatId) {
          deleteCategoryById(deleteCatId);
        }
      });
  
      // FAQ Accordion
      document.querySelectorAll('.faq-question').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.faq-item');
          const isOpen = item.classList.toggle('open');
          btn.setAttribute('aria-expanded', String(isOpen));
        });
      });
  
      // Product Detail Modal Close
      const closeDetailBtn = document.getElementById('closeDetailModalBtn');
      const detailModal = document.getElementById('productDetailModal');
      if (closeDetailBtn) closeDetailBtn.addEventListener('click', closeProductDetailModal);
      if (detailModal) {
        detailModal.addEventListener('click', (e) => {
          if (e.target === detailModal) closeProductDetailModal();
        });
      }
  
      // Admin Portal Open/Close
      const openAdminBtn = document.getElementById('openAdminPortalBtn');
      const closeAdminBtn = document.getElementById('closeAdminModalBtn');
      const adminModal = document.getElementById('adminPortalModal');
      if (openAdminBtn) openAdminBtn.addEventListener('click', openAdminPortal);
      if (closeAdminBtn) closeAdminBtn.addEventListener('click', closeAdminPortal);
      if (adminModal) {
        adminModal.addEventListener('click', (e) => {
          if (e.target === adminModal) closeAdminPortal();
        });
      }
  
      // Admin Login Form
      const loginForm = document.getElementById('adminLoginForm');
      if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          const email = document.getElementById('adminEmailInput').value.trim();
          const password = document.getElementById('adminPasswordInput').value;
          const errEl = document.getElementById('adminLoginError');
          errEl.classList.add('hidden');
  
          if (supabaseClient) {
            try {
              const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
              if (!error && data.session) {
                isAdminAuthenticated = true;
                sessionStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, 'true');
                syncAdminAuthUI();
                showToast('Login Supabase Admin berhasil!');
                return;
              }
            } catch (_) {}
          }
  
          if (email === 'mocheezeu@gmail.com' && password === 'mozaikaja26') {
            isAdminAuthenticated = true;
            sessionStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, 'true');
            syncAdminAuthUI();
            showToast('Selamat datang di Admin Dashboard!');
          } else {
            errEl.textContent = 'Email atau password administrator salah.';
            errEl.classList.remove('hidden');
          }
        });
      }
  
      // Admin Logout
      const logoutBtn = document.getElementById('adminLogoutBtn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
          isAdminAuthenticated = false;
          sessionStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
          if (supabaseClient) {
            try { await supabaseClient.auth.signOut(); } catch (_) {}
          }
          syncAdminAuthUI();
          showToast('Berhasil logout dari Admin Portal.');
        });
      }
  
      // Admin Tabs Navigation
      document.querySelectorAll('.admin-tab').forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          const targetTab = tabBtn.getAttribute('data-admin-tab');
          document.querySelectorAll('.admin-tab').forEach((b) => b.classList.remove('active'));
          tabBtn.classList.add('active');
  
          document.querySelectorAll('.admin-panel').forEach((panel) => {
            panel.classList.toggle('hidden', panel.id !== `tab-${targetTab}`);
          });
  
          if (targetTab === 'categories') {
            renderAdminCategoriesList();
          }
        });
      });
  
      // Add / Edit Product Controls
      const showAddBtn = document.getElementById('showAddProductFormBtn');
      const cancelEditBtn = document.getElementById('cancelProductEditBtn');
      const productForm = document.getElementById('productEditorForm');
      if (showAddBtn) showAddBtn.addEventListener('click', () => openProductEditor(null));
      if (cancelEditBtn) cancelEditBtn.addEventListener('click', closeProductEditor);
      if (productForm) productForm.addEventListener('submit', saveProductFromForm);
  
      // Testimonial Form
      const testiForm = document.getElementById('testimonialForm');
      if (testiForm) {
        testiForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          const newTesti = {
            id: 'testi-' + Date.now(),
            name: document.getElementById('testiName').value.trim(),
            product: document.getElementById('testiProduct').value.trim(),
            message: document.getElementById('testiMessage').value.trim()
          };
          testimonials.unshift(newTesti);
          await persistTestimonials();
  
          if (supabaseClient) {
            try {
              await supabaseClient.from('testimonials').insert(newTesti);
            } catch (_) {}
          }
  
          testiForm.reset();
          refreshAllViews();
          showToast('Testimoni pelanggan berhasil ditambahkan!');
        });
      }
  
      // Store & Database Settings Form
      const settingsForm = document.getElementById('storeSettingsForm');
      if (settingsForm) {
        settingsForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          settings.whatsappNumber = document.getElementById('settingWaNumber').value.trim();
          settings.instagramHandle = document.getElementById('settingIgHandle').value.trim();
          settings.instagramUrl = document.getElementById('settingIgUrl').value.trim();
          settings.heroTagline = document.getElementById('settingHeroTagline').value.trim();
          settings.supabaseUrl = document.getElementById('settingSupabaseUrl').value.trim();
          settings.supabaseAnonKey = document.getElementById('settingSupabaseKey').value.trim();
  
          persistSettings();
          await loadInitialData();
          refreshAllViews();
          showToast('Pengaturan toko & WhatsApp berhasil disimpan!');
        });
      }
    }
  
    // Boot Application
    document.addEventListener('DOMContentLoaded', async () => {
      bindEvents();
      await loadInitialData();
      refreshAllViews();
    });
  })();