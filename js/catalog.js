'use strict';
/* ==========================================================================
   Mat-Riels Informatique — catalog.js (page produits.html)
   Filtres, tri, recherche, pagination « Afficher plus », synchronisation URL.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  const PRICE_MAX = 300000;
  const STEP = 9;

  const els = {
    catList: document.getElementById('filterCats'),
    brandList: document.getElementById('filterBrands'),
    rangeMin: document.getElementById('rangeMin'),
    rangeMax: document.getElementById('rangeMax'),
    minVal: document.getElementById('minVal'),
    maxVal: document.getElementById('maxVal'),
    rangeFill: document.getElementById('rangeFill'),
    stockChk: document.getElementById('stockChk'),
    sortSel: document.getElementById('sortSel'),
    search: document.getElementById('toolSearch'),
    chips: document.getElementById('activeChips'),
    loadMore: document.getElementById('loadMore'),
    loadNote: document.getElementById('loadNote'),
    resCount: document.getElementById('resultCount'),
    empty: document.getElementById('emptyState'),
    title: document.getElementById('catTitle'),
    filters: document.getElementById('filters')
  };

  /* ---------- État ---------- */
  const state = { cat: 'all', brands: [], min: 0, max: PRICE_MAX, stock: false, q: '', sort: 'popular', shown: STEP };

  /* ---------- Lecture de l'URL ---------- */
  const params = new URLSearchParams(location.search);
  if (params.get('cat') && catById(params.get('cat'))) state.cat = params.get('cat');
  if (params.get('q')) state.q = params.get('q');
  if (params.get('brands')) state.brands = params.get('brands').split(',').filter(Boolean);
  if (params.get('max')) state.max = Math.min(PRICE_MAX, parseInt(params.get('max'), 10) || PRICE_MAX);
  if (params.get('stock') === '1') state.stock = true;
  if (params.get('sort')) state.sort = params.get('sort');

  /* ---------- Construction des filtres ---------- */
  const brands = [...new Set(PRODUCTS.map(p => p.brand))].sort((a, b) => a.localeCompare(b, 'fr'));

  els.catList.innerHTML =
    `<label class="cat-radio"><input type="radio" name="cat" value="all" ${state.cat === 'all' ? 'checked' : ''}>
       <span><svg class="icon icon-sm"><use href="#i-grid"/></svg>Tous les produits<small>${PRODUCTS.length}</small></span></label>` +
    CATEGORIES.map(c => {
      const n = PRODUCTS.filter(p => p.category === c.id).length;
      return `<label class="cat-radio"><input type="radio" name="cat" value="${c.id}" ${state.cat === c.id ? 'checked' : ''}>
        <span><svg class="icon icon-sm"><use href="#i-${c.icon}"/></svg>${c.label}<small>${n}</small></span></label>`;
    }).join('');

  els.brandList.innerHTML = brands.map(b => {
    const n = PRODUCTS.filter(p => p.brand === b).length;
    return `<label class="check"><input type="checkbox" value="${b}" ${state.brands.includes(b) ? 'checked' : ''}>
      ${b}<small>${n}</small></label>`;
  }).join('');

  els.rangeMin.value = state.min;
  els.rangeMax.value = state.max;
  els.stockChk.checked = state.stock;
  els.sortSel.value = state.sort;
  if (els.search) els.search.value = state.q;

  /* ---------- Filtrage & tri ---------- */
  function filtered() {
    const q = state.q.toLowerCase();
    let list = PRODUCTS.filter(p => {
      if (state.cat !== 'all' && p.category !== state.cat) return false;
      if (state.brands.length && !state.brands.includes(p.brand)) return false;
      if (p.price < state.min || p.price > state.max) return false;
      if (state.stock && p.stock !== 'in') return false;
      if (q && !(p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) ||
        catLabel(p.category).toLowerCase().includes(q) || p.short.toLowerCase().includes(q))) return false;
      return true;
    });
    switch (state.sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews); break;
      case 'new': list.sort((a, b) => (b.badge === 'new') - (a.badge === 'new') || b.reviews - a.reviews); break;
      case 'name': list.sort((a, b) => a.name.localeCompare(b.name, 'fr')); break;
      default: list.sort((a, b) => b.reviews - a.reviews);
    }
    return list;
  }

  /* ---------- Chips ---------- */
  function renderChips() {
    const chips = [];
    if (state.cat !== 'all') {
      chips.push({ key: 'cat', label: catLabel(state.cat) });
    }
    state.brands.forEach(b => chips.push({ key: `brand:${b}`, label: b }));
    if (state.min > 0 || state.max < PRICE_MAX) {
      chips.push({ key: 'price', label: `${fmtDA(state.min)} – ${fmtDA(state.max)}` });
    }
    if (state.stock) chips.push({ key: 'stock', label: 'En stock' });
    if (state.q) chips.push({ key: 'q', label: `« ${state.q} »` });
    els.chips.innerHTML = chips.map(c =>
      `<span class="chip">${c.label}<button type="button" data-chip="${c.key}" aria-label="Retirer le filtre ${c.label}">
        <svg class="icon"><use href="#i-close"/></svg></button></span>`).join('');
  }

  /* ---------- Rendu ---------- */
  function render() {
    const list = filtered();
    const visible = list.slice(0, state.shown);

    grid.innerHTML = visible.map(p => productCard(p)).join('');
    els.empty.hidden = list.length > 0;
    els.loadMore.hidden = state.shown >= list.length;

    els.title.textContent = state.cat === 'all'
      ? (state.q ? `Résultats pour « ${state.q} »` : 'Tout le catalogue')
      : catLabel(state.cat);
    els.resCount.textContent = `${list.length} produit${list.length > 1 ? 's' : ''} trouvé${list.length > 1 ? 's' : ''}`
      + (list.length > visible.length ? ` — ${visible.length} affichés` : '');
    if (els.loadNote) {
      els.loadNote.textContent = list.length > state.shown
        ? `Affichage de ${visible.length} sur ${list.length} produits`
        : '';
    }

    renderChips();
    updateRangeUI();
    syncURL();
    observeReveals(grid);
  }

  function updateRangeUI() {
    const lo = Math.min(+els.rangeMin.value, +els.rangeMax.value);
    const hi = Math.max(+els.rangeMin.value, +els.rangeMax.value);
    els.minVal.textContent = fmtDA(lo);
    els.maxVal.textContent = fmtDA(hi);
    const a = (lo / PRICE_MAX) * 100, b = (hi / PRICE_MAX) * 100;
    els.rangeFill.style.left = a + '%';
    els.rangeFill.style.width = (b - a) + '%';
  }

  function syncURL() {
    const p = new URLSearchParams();
    if (state.cat !== 'all') p.set('cat', state.cat);
    if (state.q) p.set('q', state.q);
    if (state.brands.length) p.set('brands', state.brands.join(','));
    if (state.max < PRICE_MAX) p.set('max', state.max);
    if (state.stock) p.set('stock', '1');
    if (state.sort !== 'popular') p.set('sort', state.sort);
    const qs = p.toString();
    history.replaceState(null, '', qs ? `produits.html?${qs}` : 'produits.html');
  }

  function reset() {
    Object.assign(state, { cat: 'all', brands: [], min: 0, max: PRICE_MAX, stock: false, q: '', sort: 'popular', shown: STEP });
    els.catList.querySelector('input[value="all"]').checked = true;
    els.brandList.querySelectorAll('input').forEach(i => i.checked = false);
    els.rangeMin.value = 0; els.rangeMax.value = PRICE_MAX;
    els.stockChk.checked = false;
    els.sortSel.value = 'popular';
    if (els.search) els.search.value = '';
    render();
  }

  /* ---------- Événements ---------- */
  els.catList.addEventListener('change', e => {
    if (e.target.name === 'cat') { state.cat = e.target.value; state.shown = STEP; render(); }
  });

  els.brandList.addEventListener('change', e => {
    const b = e.target.value;
    if (e.target.checked) state.brands.push(b);
    else state.brands = state.brands.filter(x => x !== b);
    state.shown = STEP;
    render();
  });

  function clampRange() {
    let lo = +els.rangeMin.value, hi = +els.rangeMax.value;
    if (lo > hi - 5000) {
      if (document.activeElement === els.rangeMin) lo = hi - 5000;
      else hi = lo + 5000;
    }
    els.rangeMin.value = Math.max(0, lo);
    els.rangeMax.value = Math.min(PRICE_MAX, hi);
    state.min = +els.rangeMin.value;
    state.max = +els.rangeMax.value;
    render();
  }
  els.rangeMin.addEventListener('input', clampRange);
  els.rangeMax.addEventListener('input', clampRange);

  els.stockChk.addEventListener('change', () => { state.stock = els.stockChk.checked; state.shown = STEP; render(); });

  els.sortSel.addEventListener('change', () => { state.sort = els.sortSel.value; render(); });

  let searchTimer;
  els.search?.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.q = els.search.value.trim(); state.shown = STEP; render(); }, 250);
  });

  els.loadMore.addEventListener('click', () => { state.shown += STEP; render(); });

  els.chips.addEventListener('click', e => {
    const btn = e.target.closest('[data-chip]');
    if (!btn) return;
    const key = btn.dataset.chip;
    if (key === 'cat') state.cat = 'all';
    else if (key === 'price') { state.min = 0; state.max = PRICE_MAX; els.rangeMin.value = 0; els.rangeMax.value = PRICE_MAX; }
    else if (key === 'stock') { state.stock = false; els.stockChk.checked = false; }
    else if (key === 'q') { state.q = ''; if (els.search) els.search.value = ''; }
    else if (key.startsWith('brand:')) {
      state.brands = state.brands.filter(b => b !== key.slice(6));
      els.brandList.querySelectorAll('input').forEach(i => i.checked = state.brands.includes(i.value));
    }
    state.shown = STEP;
    render();
  });

  document.querySelectorAll('[data-reset]').forEach(b => b.addEventListener('click', reset));

  /* Filtres mobiles */
  document.getElementById('filtersToggle')?.addEventListener('click', () => {
    els.filters.classList.add('open');
    document.getElementById('scrim').classList.add('show');
  });
  document.getElementById('filtersClose')?.addEventListener('click', () => {
    els.filters.classList.remove('open');
    document.getElementById('scrim').classList.remove('show');
  });

  render();
});
