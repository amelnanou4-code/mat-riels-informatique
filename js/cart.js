'use strict';
/* ==========================================================================
   Mat-Riels Informatique — cart.js (page panier.html)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const wrap = document.getElementById('cartItems');
  if (!wrap) return;

  const els = {
    empty: document.getElementById('emptyCart'),
    layout: document.getElementById('cartLayout'),
    sumSub: document.getElementById('sumSubtotal'),
    sumShip: document.getElementById('sumShipping'),
    promoRow: document.getElementById('sumPromoRow'),
    sumPromo: document.getElementById('sumPromo'),
    sumTotal: document.getElementById('sumTotal'),
    wilaya: document.getElementById('wilayaCart'),
    promoInput: document.getElementById('promoInput'),
    promoMsg: document.getElementById('promoMsg'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    modal: document.getElementById('checkoutModal'),
    form: document.getElementById('checkoutForm'),
    okView: document.getElementById('orderOk')
  };

  let promo = null;
  try { promo = JSON.parse(sessionStorage.getItem('mr_promo')); } catch { promo = null; }

  fillWilayas(els.wilaya, 16);

  function totals() {
    const sub = cartSubtotal();
    const discount = promo ? Math.round(sub * promo.rate) : 0;
    const ship = shippingFor(sub - discount, +els.wilaya.value);
    return { sub, discount, ship, total: sub - discount + ship };
  }

  function render() {
    const cart = store.cart;
    const empty = cart.length === 0;
    els.empty.hidden = !empty;
    els.layout.hidden = empty;

    if (empty) return;

    wrap.innerHTML = cart.map(line => {
      const p = productById(line.id);
      if (!p) return '';
      return `
      <div class="cart-line">
        <a class="cl-media" href="produit.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a>
        <div class="cl-body">
          <span class="cl-brand">${p.brand}</span>
          <a class="cl-name" href="produit.html?id=${p.id}">${p.name}</a>
          <p class="cl-short">${p.short}</p>
          <div class="cl-actions">
            <div class="qty sm">
              <button type="button" data-dq="${p.id}" aria-label="Diminuer"><svg class="icon icon-sm"><use href="#i-minus"/></svg></button>
              <input type="text" inputmode="numeric" value="${line.qty}" data-qty-input="${p.id}" aria-label="Quantité">
              <button type="button" data-iq="${p.id}" aria-label="Augmenter"><svg class="icon icon-sm"><use href="#i-plus"/></svg></button>
            </div>
            <button type="button" class="cl-remove" data-rm="${p.id}">
              <svg class="icon"><use href="#i-trash"/></svg> Retirer
            </button>
          </div>
        </div>
        <div class="cl-total">
          <span class="unit">${fmtDA(p.price)} × ${line.qty}</span>
          <strong>${fmtDA(p.price * line.qty)}</strong>
        </div>
      </div>`;
    }).join('');

    const t = totals();
    els.sumSub.textContent = fmtDA(t.sub);
    els.sumShip.innerHTML = t.ship === 0
      ? '<span class="free">Offerte</span>'
      : fmtDA(t.ship);
    if (promo) {
      els.promoRow.hidden = false;
      els.sumPromo.textContent = `− ${fmtDA(t.discount)} (${promo.code})`;
    } else {
      els.promoRow.hidden = true;
    }
    els.sumTotal.textContent = fmtDA(t.total);
    document.getElementById('shipZoneNote').textContent =
      `Délai estimé : ${zoneOf(+els.wilaya.value).delay}`;
  }

  /* Quantité saisie manuellement */
  wrap.addEventListener('change', e => {
    const input = e.target.closest('[data-qty-input]');
    if (!input) return;
    const qty = Math.max(1, Math.min(20, parseInt(input.value, 10) || 1));
    input.value = qty;
    setQty(input.dataset.qtyInput, qty);
    render();
  });

  /* Mise à jour après +/- / suppression (délégué dans main.js) */
  const refresh = () => render();
  wrap.addEventListener('click', e => {
    if (e.target.closest('[data-iq]') || e.target.closest('[data-dq]') || e.target.closest('[data-rm]')) {
      setTimeout(refresh, 0);
    }
  });

  els.wilaya.addEventListener('change', render);

  /* Code promo */
  document.getElementById('promoApply').addEventListener('click', () => {
    const code = els.promoInput.value.trim().toUpperCase();
    if (!code) return;
    if (PROMOS[code]) {
      promo = { code, rate: PROMOS[code] };
      sessionStorage.setItem('mr_promo', JSON.stringify(promo));
      els.promoMsg.textContent = `Code ${code} appliqué : −${Math.round(PROMOS[code] * 100)} %`;
      els.promoMsg.className = 'promo-msg ok';
      toast(`Code promo ${code} appliqué`);
    } else {
      promo = null;
      sessionStorage.removeItem('mr_promo');
      els.promoMsg.textContent = 'Code promo invalide ou expiré.';
      els.promoMsg.className = 'promo-msg err';
    }
    render();
  });

  /* Commande */
  els.checkoutBtn.addEventListener('click', () => {
    if (!store.cart.length) return;
    els.modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  function closeModal() {
    els.modal.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.getElementById('modalClose').addEventListener('click', closeModal);
  els.modal.addEventListener('click', e => { if (e.target === els.modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* Validation du formulaire de commande */
  const fields = ['coName', 'coPhone', 'coAddress'];
  const validators = {
    coName: v => v.trim().length >= 3 || 'Indiquez votre nom complet',
    coPhone: v => /^(\+213|0)[0-9\s.-]{8,}$/.test(v.trim()) || 'Numéro de téléphone invalide',
    coAddress: v => v.trim().length >= 5 || 'Indiquez une adresse de livraison'
  };

  fields.forEach(f => {
    const input = document.getElementById(f);
    input.addEventListener('input', () => input.closest('.field').classList.remove('invalid'));
  });

  els.form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    fields.forEach(f => {
      const input = document.getElementById(f);
      const res = validators[f](input.value);
      const field = input.closest('.field');
      if (res !== true) {
        valid = false;
        field.classList.add('invalid');
        field.querySelector('.err-msg').textContent = res;
      }
    });
    if (!valid) return;

    const t = totals();
    const ref = 'MRI-' + new Date().getFullYear() + '-' +
      Math.random().toString(36).slice(2, 6).toUpperCase();
    const wilayaName = WILAYAS.find(w => w[0] === +els.wilaya.value)[1];

    els.form.hidden = true;
    els.okView.hidden = false;
    document.getElementById('orderRef').textContent = ref;
    document.getElementById('orderRecap').innerHTML = `
      <div class="sum-row"><span>${cartCount()} article(s)</span><span>${fmtDA(t.sub)}</span></div>
      ${promo ? `<div class="sum-row"><span>Remise ${promo.code}</span><span>− ${fmtDA(t.discount)}</span></div>` : ''}
      <div class="sum-row"><span>Livraison vers ${wilayaName}</span><span>${t.ship === 0 ? 'Offerte' : fmtDA(t.ship)}</span></div>
      <div class="sum-row total"><span>Total à payer</span><span>${fmtDA(t.total)}</span></div>`;
    document.getElementById('okName').textContent =
      document.getElementById('coName').value.trim().split(' ')[0];

    clearCart();
    promo = null;
    sessionStorage.removeItem('mr_promo');
    els.empty.hidden = false;
    els.layout.hidden = true;
    toast('Commande enregistrée — nous vous appellerons pour confirmer', 'check');
  });

  render();
});
