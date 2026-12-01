'use strict';
/* ==========================================================================
   Mat-Riels Informatique — contact.js (formulaire + FAQ)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (form) {
    const validators = {
      cfName: v => v.trim().length >= 3 || 'Indiquez votre nom complet',
      cfEmail: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Adresse e-mail invalide',
      cfPhone: v => v.trim() === '' || /^(\+213|0)[0-9\s.-]{8,}$/.test(v.trim()) || 'Numéro invalide',
      cfSubject: v => v !== '' || 'Choisissez un sujet',
      cfMessage: v => v.trim().length >= 10 || 'Votre message est un peu court (10 caractères min.)'
    };

    Object.keys(validators).forEach(id => {
      const input = document.getElementById(id);
      input.addEventListener('input', () => input.closest('.field').classList.remove('invalid'));
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      Object.entries(validators).forEach(([id, fn]) => {
        const input = document.getElementById(id);
        const res = fn(input.value);
        const field = input.closest('.field');
        if (res !== true) {
          valid = false;
          field.classList.add('invalid');
          const msg = field.querySelector('.err-msg');
          if (msg) msg.textContent = res;
        }
      });
      if (!valid) return;

      form.hidden = true;
      document.getElementById('formSuccess').classList.add('show');
      toast('Message envoyé — nous vous répondons sous 24 h');
    });
  }

  /* FAQ accordéon */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    const panel = item.querySelector('.faq-a');
    btn.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = '0px';
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
});
