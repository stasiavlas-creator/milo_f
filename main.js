/* ═══════════════════════════════════════════
   MILO HOMEDECOR — SHARED JAVASCRIPT
   ═══════════════════════════════════════════ */

/* ── Sticky nav shadow ── */
(function initNav() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });
})();

/* ── Mobile burger ── */
(function initBurger() {
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  if (!burger || !navLinks) return;

  burger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
})();

/* ── Card reveal on scroll ── */
(function initCardReveal() {
  const cards = document.querySelectorAll('.card');
  if (!cards.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 60);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  cards.forEach(c => io.observe(c));
})();

/* ── Render star rating ── */
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  let html = '<span class="stars" aria-hidden="true">';
  html += '★'.repeat(full);
  if (half) html += '⯨';
  html += '☆'.repeat(empty);
  html += '</span>';
  return html;
}

/* ── Format review count ── */
function formatCount(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace('.0', '') + 'k';
  return n.toString();
}

/* ── Badge class helper ── */
function badgeClass(badge) {
  if (!badge) return '';
  if (badge === 'Pinterest Favorite') return 'badge--pinterest';
  if (badge === 'Best Seller')        return 'badge--seller';
  if (badge === 'Under $25')          return 'badge--under25';
  if (badge === "Editor's Pick")      return 'badge--editor';
  return '';
}

/* ── Build product card HTML ── */
function buildCard(product, wide = false) {
  const badgeCls = badgeClass(product.badge);
  return `
  <article class="card${wide ? ' card--wide' : ''}" data-id="${product.id}" data-category="${product.category}">
    <div class="card-img">
      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
        width="600"
        height="750"
      >
      ${product.badge ? `<span class="badge ${badgeCls}">${product.badge}</span>` : ''}
    </div>
    <div class="card-body">
      <div class="card-cat">${product.category.replace('-', ' ')}</div>
      <h3 class="card-name">${product.name}</h3>
      <p class="card-desc">${product.description}</p>
      <div class="card-rating">
        ${renderStars(product.amazonRating)}
        <span class="rating-num">${product.amazonRating}</span>
        <span class="review-count">(${formatCount(product.amazonReviewCount)})</span>
      </div>
      <div class="card-foot">
        <span class="price">$${product.price.toFixed(2)}</span>
        <a href="${product.amazonAffiliateUrl}" target="_blank" rel="noopener sponsored" class="btn-amazon">
          Get on Amazon
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      </div>
    </div>
  </article>`;
}

/* ── Render a grid of products ── */
function renderGrid(container, products, gridClass = 'product-grid') {
  if (!container) return;
  if (!products.length) {
    container.innerHTML = '<div class="empty-state"><p>No products found.</p></div>';
    return;
  }
  container.innerHTML = products.map((p, i) => buildCard(p)).join('');
  initCardReveal();
}

/* ── Sort helpers ── */
function sortProducts(products, method) {
  const arr = [...products];
  switch (method) {
    case 'rating':
      return arr.sort((a, b) => b.amazonRating - a.amazonRating);
    case 'reviews':
      return arr.sort((a, b) => b.amazonReviewCount - a.amazonReviewCount);
    case 'price-asc':
      return arr.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return arr.sort((a, b) => b.price - a.price);
    case 'new':
    default:
      return arr.sort((a, b) => b.id - a.id);
  }
}

/* ── Sort bar init ── */
function initSortBar(containerId, products, gridId) {
  const bar = document.getElementById(containerId);
  const grid = document.getElementById(gridId);
  if (!bar || !grid) return;

  let current = products;

  bar.querySelectorAll('.sort-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const sorted = sortProducts(current, btn.dataset.sort);
      renderGrid(grid, sorted);
    });
  });
}

/* ── Search ── */
function initSearch(inputId, products, gridId, countId) {
  const input = document.getElementById(inputId);
  const grid  = document.getElementById(gridId);
  const count = document.getElementById(countId);
  if (!input || !grid) return;

  let sortMethod = 'new';

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    const filtered = q
      ? products.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        )
      : products;
    renderGrid(grid, sortProducts(filtered, sortMethod));
    if (count) count.textContent = `${filtered.length} objects`;
  });
}

/* ── Category pill filter ── */
function initCategoryPills(pillsId, products, gridId, countId) {
  const pills = document.getElementById(pillsId);
  const grid  = document.getElementById(gridId);
  const count = document.getElementById(countId);
  if (!pills || !grid) return;

  let activeCategory = 'all';
  let sortMethod = 'new';

  pills.querySelectorAll('.cat-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      pills.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.cat;
      const filtered = activeCategory === 'all'
        ? products
        : products.filter(p => p.category === activeCategory);
      renderGrid(grid, sortProducts(filtered, sortMethod));
      if (count) count.textContent = `${filtered.length} objects`;
    });
  });
}

/* ── Lazy image loading fallback ── */
(function initLazyImages() {
  if ('loading' in HTMLImageElement.prototype) return; // native lazy loading supported
  const imgs = document.querySelectorAll('img[loading="lazy"]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const img = e.target;
        img.src = img.dataset.src || img.src;
        io.unobserve(img);
      }
    });
  });
  imgs.forEach(img => io.observe(img));
})();

/* ── Mark active nav link ── */
(function markActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === path) a.classList.add('active');
  });
})();
