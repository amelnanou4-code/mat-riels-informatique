'use strict';
/* ==========================================================================
   Mat-Riels Informatique — home.js (page d'accueil)
   ========================================================================== */

const FEATURED_IDS = [
  'asus-tuf-f15', 'hp-laserjet-m404dn', 'epson-l3250', 'lg-24mp400',
  'pc-titan', 'logitech-mk270', 'dell-latitude-5440', 'samsung-980'
];

document.addEventListener('DOMContentLoaded', () => {
  /* Catégories */
  const catGrid = document.getElementById('catGrid');
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map((c, i) => {
      const count = PRODUCTS.filter(p => p.category === c.id).length;
      return `
      <a class="cat-card reveal ${['', 'd1', 'd2', 'd3'][i % 4]}" href="produits.html?cat=${c.id}">
        <span class="cat-ico"><svg class="icon icon-lg"><use href="#i-${c.icon}"/></svg></span>
        <h3>${c.label}</h3>
        <p>${c.blurb}</p>
        <span class="cat-foot">
          <span>${count} produit${count > 1 ? 's' : ''}</span>
          <svg class="icon icon-sm"><use href="#i-arrow-right"/></svg>
        </span>
      </a>`;
    }).join('');
  }

  /* Produits vedettes */
  const featured = document.getElementById('featuredGrid');
  if (featured) {
    featured.innerHTML = FEATURED_IDS
      .map((id, i) => productCard(productById(id), ['', 'd1', 'd2', 'd3'][i % 4]))
      .join('');
  }

  /* Offres de la semaine */
  const promoGrid = document.getElementById('promoGrid');
  if (promoGrid) {
    const promos = PRODUCTS.filter(p => p.oldPrice);
    promoGrid.innerHTML = promos.map(p => productCard(p)).join('');
  }

  /* Observer les nouveaux éléments révélés */
  observeReveals();
});
