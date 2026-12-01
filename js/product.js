'use strict';
/* ==========================================================================
   Mat-Riels Informatique — product.js (page produit.html)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const id = new URLSearchParams(location.search).get('id');
  const p = productById(id);
  if (!p) { location.replace('produits.html'); return; }

  document.title = `${p.name} — ${fmtDA(p.price)} | Mat-Riels Informatique`;

  /* Fil d'Ariane */
  document.getElementById('pCrumbs').innerHTML = `
    <a href="index.html">Accueil</a>
    <svg class="icon"><use href="#i-chev-right"/></svg>
    <a href="produits.html?cat=${p.category}">${catLabel(p.category)}</a>
    <svg class="icon"><use href="#i-chev-right"/></svg>
    <span>${p.name}</span>`;

  /* Galerie */
  const img = document.getElementById('galImg');
  img.src = p.image;
  img.alt = p.name;
  const badge = document.getElementById('galBadge');
  if (p.badge) { badge.textContent = BADGES[p.badge]; badge.className = `badge ${p.badge}`; }
  else badge.remove();

  /* Infos */
  document.getElementById('pBrand').textContent = p.brand;
  document.getElementById('pName').textContent = p.name;
  document.getElementById('pRating').innerHTML =
    `${starsHTML(p.rating)}<span>${p.rating.toFixed(1)} · ${p.reviews} avis vérifiés</span>`;
  document.getElementById('pPrice').textContent = fmtDA(p.price);

  const oldEl = document.getElementById('pOldPrice');
  const offEl = document.getElementById('pDiscount');
  if (p.oldPrice) {
    oldEl.textContent = fmtDA(p.oldPrice);
    offEl.textContent = `−${Math.round((1 - p.price / p.oldPrice) * 100)} %`;
  } else { oldEl.remove(); offEl.remove(); }

  document.getElementById('pStock').outerHTML = stockPill(p.stock);

  document.getElementById('pShortLead').textContent = p.short;
  document.getElementById('pFeatures').innerHTML = p.features
    .map(f => `<li><svg class="icon"><use href="#i-check"/></svg><span>${f}</span></li>`).join('');

  /* Onglets */
  document.getElementById('tabDesc').innerHTML = `<p>${p.desc}</p>`;
  document.getElementById('tabSpecs').innerHTML = `
    <table class="spec-table"><tbody>
      ${p.specs.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}
    </tbody></table>`;
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
      document.querySelectorAll('.tab-panel').forEach(panel =>
        panel.hidden = panel.id !== btn.getAttribute('aria-controls'));
    });
  });

  /* Quantité */
  const qtyInput = document.getElementById('qtyInput');
  document.getElementById('qtyMinus').addEventListener('click', () => {
    qtyInput.value = Math.max(1, Math.min(20, +qtyInput.value - 1));
  });
  document.getElementById('qtyPlus').addEventListener('click', () => {
    qtyInput.value = Math.max(1, Math.min(20, +qtyInput.value + 1));
  });
  qtyInput.addEventListener('change', () => {
    qtyInput.value = Math.max(1, Math.min(20, +qtyInput.value || 1));
  });

  document.getElementById('addBtn').addEventListener('click', () => addToCart(p.id, +qtyInput.value));
  document.getElementById('buyBtn').addEventListener('click', () => {
    addToCart(p.id, +qtyInput.value);
    location.href = 'panier.html';
  });
  document.getElementById('mobileAdd').addEventListener('click', () => addToCart(p.id, +qtyInput.value));
  document.getElementById('mobilePrice').textContent = fmtDA(p.price);

  /* Estimateur de livraison */
  const sel = document.getElementById('wilayaSel');
  fillWilayas(sel, 16);
  const result = document.getElementById('shipResult');
  const updateShip = () => {
    const code = +sel.value;
    const zone = zoneOf(code);
    if (p.price >= FREE_SHIPPING_FROM) {
      result.innerHTML = `<svg class="icon"><use href="#i-truck"/></svg>
        Livraison <strong>offerte</strong> vers ${WILAYAS.find(w => w[0] === code)[1]} · ${zone.delay}`;
    } else {
      result.innerHTML = `<svg class="icon"><use href="#i-truck"/></svg>
        Livraison ${fmtDA(zone.fee)} vers ${WILAYAS.find(w => w[0] === code)[1]} · ${zone.delay}`;
    }
  };
  sel.addEventListener('change', updateShip);
  updateShip();

  /* Produits similaires */
  let related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id);
  if (related.length < 4) {
    related = related.concat(PRODUCTS.filter(x => x.id !== p.id && !related.includes(x))
      .sort((a, b) => b.rating - a.rating));
  }
  document.getElementById('relatedGrid').innerHTML =
    related.slice(0, 4).map(x => productCard(x)).join('');

  observeReveals();
});
