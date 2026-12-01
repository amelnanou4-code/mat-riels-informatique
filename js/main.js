'use strict';
/* ==========================================================================
   Mat-Riels Informatique — main.js
   Logique partagée : header, recherche, panier (localStorage), drawer,
   toasts, favoris, animations, rendu des cartes produit.
   ========================================================================== */

/* ---------- Stockage panier ---------- */
const CART_KEY = 'mr_cart_v1';
const WISH_KEY = 'mr_wish_v1';

const store = {
  get cart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch { return []; }
  },
  set cart(v) { localStorage.setItem(CART_KEY, JSON.stringify(v)); },
  get wish() {
    try { return new Set(JSON.parse(localStorage.getItem(WISH_KEY)) || []); }
    catch { return new Set(); }
  },
  set wish(v) { localStorage.setItem(WISH_KEY, JSON.stringify([...v])); }
};

function cartCount() { return store.cart.reduce((n, l) => n + l.qty, 0); }
function cartSubtotal() {
  return store.cart.reduce((s, l) => {
    const p = productById(l.id);
    return p ? s + p.price * l.qty : s;
  }, 0);
}

function addToCart(id, qty = 1) {
  const p = productById(id);
  if (!p) return;
  const cart = store.cart;
  const line = cart.find(l => l.id === id);
  if (line) line.qty = Math.min(line.qty + qty, 20);
  else cart.push({ id, qty: Math.min(qty, 20) });
  store.cart = cart;
  updateCartBadge();
  renderDrawer();
  openDrawer();
  toast(`${p.name} ajouté au panier`, 'cart');
}

function setQty(id, qty) {
  let cart = store.cart;
  const line = cart.find(l => l.id === id);
  if (!line) return;
  line.qty = Math.max(0, Math.min(qty, 20));
  if (line.qty === 0) cart = cart.filter(l => l.id !== id);
  store.cart = cart;
  updateCartBadge();
  renderDrawer();
}

function removeLine(id) { setQty(id, 0); }

function clearCart() { store.cart = []; updateCartBadge(); renderDrawer(); }

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const n = cartCount();
  badge.textContent = n > 99 ? '99+' : n;
  badge.classList.toggle('show', n > 0);
}

/* ---------- Drawer panier ---------- */
let drawerEls = null;

function drawer() {
  if (!drawerEls) {
    drawerEls = {
      root: document.getElementById('cartDrawer'),
      body: document.getElementById('drawerBody'),
      foot: document.getElementById('drawerFoot'),
      scrim: document.getElementById('scrim')
    };
  }
  return drawerEls;
}

function renderDrawer() {
  const d = drawer();
  if (!d.root) return;
  const cart = store.cart;
  if (!cart.length) {
    d.body.innerHTML = `
      <div class="drawer-empty">
        <svg class="icon"><use href="#i-cart"/></svg>
        <p>Votre panier est vide.</p>
        <a class="btn btn-ghost btn-sm" href="produits.html" style="margin-top:1rem">Découvrir le catalogue</a>
      </div>`;
    d.foot.innerHTML = '';
    return;
  }
  const sub = cartSubtotal();
  const rest = Math.max(0, FREE_SHIPPING_FROM - sub);
  d.body.innerHTML = `
    <div class="free-ship-bar">
      <p>${rest > 0
        ? `Plus que <strong>${fmtDA(rest)}</strong> pour la <strong>livraison offerte</strong>`
        : `<strong> Livraison offerte</strong> sur cette commande`}
      </p>
      <div class="fs-track"><div class="fs-fill" style="width:${Math.min(100, (sub / FREE_SHIPPING_FROM) * 100)}%"></div></div>
    </div>
    ${cart.map(line => {
      const p = productById(line.id);
      if (!p) return '';
      return `
      <div class="mini-line">
        <a class="ml-media" href="produit.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
        <div>
          <a class="ml-name" href="produit.html?id=${p.id}">${p.name}</a>
          <div class="ml-price">${fmtDA(p.price)} / unité</div>
          <div class="ml-qty">
            <button type="button" data-dq="${p.id}" aria-label="Diminuer la quantité"><svg class="icon icon-sm"><use href="#i-minus"/></svg></button>
            <span>${line.qty}</span>
            <button type="button" data-iq="${p.id}" aria-label="Augmenter la quantité"><svg class="icon icon-sm"><use href="#i-plus"/></svg></button>
            <button type="button" data-rm="${p.id}" aria-label="Retirer" style="margin-left:.4rem"><svg class="icon icon-sm"><use href="#i-trash"/></svg></button>
          </div>
        </div>
        <div class="ml-total">${fmtDA(p.price * line.qty)}</div>
      </div>`;
    }).join('')}`;
  d.foot.innerHTML = `
    <div class="sum-row"><span>Sous-total</span><strong>${fmtDA(sub)}</strong></div>
    <p class="sum-note">Livraison calculée à l'étape suivante · paiement à la livraison possible</p>
    <a class="btn btn-gold btn-block" href="panier.html" style="margin-top:.9rem">Voir le panier</a>`;
}

function openDrawer() {
  const d = drawer();
  if (!d.root) return;
  d.root.classList.add('open');
  d.scrim.classList.add('show');
}
function closeDrawer() {
  const d = drawer();
  if (!d.root) return;
  d.root.classList.remove('open');
  d.scrim.classList.remove('show');
}

/* ---------- Toasts ---------- */
function toast(msg, icon = 'check') {
  const wrap = document.getElementById('toasts');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<svg class="icon icon-sm"><use href="#i-${icon}"/></svg><span>${msg}</span>`;
  wrap.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, 2600);
}

/* ---------- Favoris ---------- */
function toggleWish(id, btn) {
  const wish = store.wish;
  if (wish.has(id)) { wish.delete(id); toast('Retiré des favoris', 'heart'); }
  else { wish.add(id); toast('Ajouté aux favoris', 'heart'); }
  store.wish = wish;
  syncWishButtons();
}

function syncWishButtons() {
  const wish = store.wish;
  document.querySelectorAll('[data-wish]').forEach(b => {
    const on = wish.has(b.dataset.wish);
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

/* ---------- Rendu carte produit ---------- */
function starsHTML(rating) {
  const pct = Math.round((rating / 5) * 100);
  return `<span class="stars" aria-hidden="true"><span class="stars-fill" style="width:${pct}%"></span></span>`;
}

function stockPill(stock) {
  return `<span class="stock-pill ${stock}">${STOCK_LABELS[stock]}</span>`;
}

function productCard(p, delayClass = '') {
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return `
  <article class="product-card reveal ${delayClass}">
    <a class="card-media" href="produit.html?id=${p.id}" aria-label="${p.name}">
      <img src="${p.image}" alt="${p.name}" loading="lazy" width="600" height="450">
      ${p.badge ? `<span class="badge ${p.badge}">${BADGES[p.badge]}</span>` : ''}
    </a>
    <button class="wish-btn" type="button" data-wish="${p.id}" aria-label="Ajouter ${p.name} aux favoris" aria-pressed="false">
      <svg class="icon icon-sm"><use href="#i-heart"/></svg>
    </button>
    <div class="card-body">
      <span class="card-brand">${p.brand}</span>
      <h3 class="card-title"><a href="produit.html?id=${p.id}">${p.name}</a></h3>
      <p class="card-short">${p.short}</p>
      <div class="card-rating">${starsHTML(p.rating)}<span>${p.rating.toFixed(1)} (${p.reviews} avis)</span></div>
      <div class="card-foot">
        <div class="price">
          <strong>${fmtDA(p.price)}</strong>
          ${p.oldPrice ? `<s>${fmtDA(p.oldPrice)}</s><span class="price-discount">−${discount}%</span>` : ''}
        </div>
        <button class="btn btn-gold btn-add" type="button" data-add="${p.id}" aria-label="Ajouter ${p.name} au panier">
          <svg class="icon icon-sm"><use href="#i-plus"/></svg>
        </button>
      </div>
      ${stockPill(p.stock)}
    </div>
  </article>`;
}

/* ---------- Remplissage des wilayas ---------- */
function fillWilayas(select, selectedCode = 16) {
  if (!select) return;
  select.innerHTML = WILAYAS.map(([code, name]) =>
    `<option value="${code}" ${code === selectedCode ? 'selected' : ''}>${String(code).padStart(2, '0')} — ${name}</option>`
  ).join('');
}

/* ---------- Apparition au scroll (partagé entre pages) ---------- */
let revealIO = null;
if ('IntersectionObserver' in window) {
  revealIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
    });
  }, { threshold: .12 });
}

function observeReveals(root = document) {
  if (!revealIO) {
    root.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    return;
  }
  root.querySelectorAll('.reveal:not(.in)').forEach(el => revealIO.observe(el));
}

/* ---------- Initialisation commune ---------- */
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderDrawer();
  syncWishButtons();

  /* Header : ombre au scroll */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
    const top = document.getElementById('toTop');
    if (top) top.classList.toggle('show', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.getElementById('toTop')?.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Menu mobile */
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn?.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileMenu?.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      document.body.classList.remove('menu-open');
    }));

  /* Drawer : fermeture */
  document.getElementById('drawerClose')?.addEventListener('click', closeDrawer);
  document.getElementById('scrim')?.addEventListener('click', () => {
    closeDrawer();
    document.getElementById('filters')?.classList.remove('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDrawer();
      document.getElementById('filters')?.classList.remove('open');
      document.getElementById('searchPop')?.classList.remove('open');
    }
  });

  /* Panier : ouverture du drawer */
  document.getElementById('cartBtn')?.addEventListener('click', openDrawer);

  /* Menus déroulants remplis depuis les données */
  const dd = document.getElementById('navDropdown');
  if (dd) {
    dd.innerHTML =
      CATEGORIES.map(c => `<a href="produits.html?cat=${c.id}">
        <svg class="icon icon-sm"><use href="#i-${c.icon}"/></svg>${c.label}
        <small>${PRODUCTS.filter(p => p.category === c.id).length}</small></a>`).join('') +
      `<a href="produits.html" style="color:var(--gold-deep);font-weight:700">
        <svg class="icon icon-sm"><use href="#i-grid"/></svg>Tout le catalogue
        <svg class="icon icon-sm" style="margin-left:auto"><use href="#i-arrow-right"/></svg></a>`;
  }
  const mc = document.getElementById('mobileCats');
  if (mc) {
    mc.innerHTML = CATEGORIES.map(c =>
      `<a href="produits.html?cat=${c.id}">${c.label}</a>`).join('');
  }

  /* Newsletter (démo) */
  document.getElementById('nlForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (input.value.trim()) { toast('Merci ! Vous êtes inscrit à la newsletter'); input.value = ''; }
  });

  /* Délégation : ajout panier, favoris, quantités drawer */
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.dataset.add, 1); return; }

    const wish = e.target.closest('[data-wish]');
    if (wish) { toggleWish(wish.dataset.wish, wish); return; }

    const iq = e.target.closest('[data-iq]');
    if (iq) {
      const line = store.cart.find(l => l.id === iq.dataset.iq);
      if (line) setQty(line.id, line.qty + 1);
      return;
    }
    const dq = e.target.closest('[data-dq]');
    if (dq) {
      const line = store.cart.find(l => l.id === dq.dataset.dq);
      if (line) setQty(line.id, line.qty - 1);
      return;
    }
    const rm = e.target.closest('[data-rm]');
    if (rm) { removeLine(rm.dataset.rm); return; }
  });

  /* Recherche header : suggestions */
  const searchInput = document.getElementById('searchInput');
  const searchPop = document.getElementById('searchPop');
  const searchForm = document.getElementById('searchForm');

  searchInput?.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!searchPop) return;
    if (q.length < 2) { searchPop.classList.remove('open'); return; }
    const results = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      catLabel(p.category).toLowerCase().includes(q) ||
      p.short.toLowerCase().includes(q)
    ).slice(0, 6);
    searchPop.innerHTML = results.length
      ? results.map(p => `
          <a href="produit.html?id=${p.id}">
            <img src="${p.image}" alt="">
            <span>
              <span class="sp-name">${p.name}</span><br>
              <span class="sp-meta">${catLabel(p.category)}</span>
            </span>
            <span class="sp-price">${fmtDA(p.price)}</span>
          </a>`).join('') +
        `<a href="produits.html?q=${encodeURIComponent(searchInput.value.trim())}">
          <svg class="icon" style="color:var(--gold-deep)"><use href="#i-search"/></svg>
          <span class="sp-name">Voir tous les résultats pour « ${searchInput.value.trim()} »</span>
        </a>`
      : `<div class="sp-empty">Aucun produit trouvé pour « ${searchInput.value.trim()} »</div>`;
    searchPop.classList.add('open');
  });

  searchForm?.addEventListener('submit', e => {
    e.preventDefault();
    const q = searchInput.value.trim();
    window.location.href = q ? `produits.html?q=${encodeURIComponent(q)}` : 'produits.html';
  });

  document.addEventListener('click', e => {
    if (searchPop && !e.target.closest('.search-box')) searchPop.classList.remove('open');
  });

  /* Animations d'apparition */
  observeReveals();

  /* Compteurs animés */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = parseFloat(el.dataset.count) || 0;
        const final = () => { el.textContent = target.toLocaleString('fr-FR'); };
        const dur = 1400;
        const t0 = performance.now();
        const tick = now => {
          const k = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.max(0, Math.min(target, Math.round(target * eased))).toLocaleString('fr-FR');
          if (k < 1) requestAnimationFrame(tick); else final();
        };
        requestAnimationFrame(tick);
        setTimeout(final, dur + 400); // sécurité : la valeur finale est garantie
        cio.unobserve(el);
      });
    }, { threshold: .5 });
    counters.forEach(c => cio.observe(c));
  }

  /* Année du footer */
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  /* Lien actif du menu selon la page */
  const page = document.body.dataset.page;
  document.querySelectorAll('.main-nav [data-nav]').forEach(a => {
    if (a.dataset.nav === page) a.classList.add('active');
  });
});
