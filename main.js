/* A small, dependency-free enhancement. Calls and service information work without JavaScript. */
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const setMenuOpen = (open) => {
    if (!toggle || !menu) return;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };

  toggle?.addEventListener('click', () => setMenuOpen(menu.hidden));
  menu?.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu && !menu.hidden) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (menu && !menu.hidden && !event.target.closest('.site-header')) setMenuOpen(false);
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
    if (event.matches) setMenuOpen(false);
  });

  const form = document.getElementById('inquiry-form');
  const service = document.getElementById('service-type');
  const status = document.getElementById('form-status');
  const sendLink = document.getElementById('form-whatsapp-link');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('[data-service]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (!form || !service) return;
      event.preventDefault();
      service.value = link.dataset.service;
      if (status) status.hidden = true;
      document.getElementById('inquire').scrollIntoView({ behavior: prefersReducedMotion.matches ? 'instant' : 'smooth' });
      document.getElementById('customer-name').focus({ preventScroll: true });
      history.replaceState(null, '', '#inquire');
    });
  });

  if (form && status && sendLink) {
    form.addEventListener('input', () => { status.hidden = true; });
    form.addEventListener('change', () => { status.hidden = true; });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      if (name.length < 2) {
        const input = document.getElementById('customer-name');
        input.setCustomValidity('Please enter your name using at least two characters.');
        input.reportValidity();
        input.addEventListener('input', () => input.setCustomValidity(''), { once: true });
        return;
      }
      const details = String(data.get('details') || '').trim();
      const message = [
        'Hello Rohit, I would like to inquire about an electrical service.',
        `Name: ${name}`,
        `Area: ${data.get('area')}`,
        `Service: ${data.get('service')}`,
        details ? `Details: ${details}` : ''
      ].filter(Boolean).join('\n');
      sendLink.href = `https://wa.me/919284701166?text=${encodeURIComponent(message)}`;
      status.hidden = false;
      status.focus({ preventScroll: true });
      status.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'instant' : 'smooth', block: 'nearest' });
    });
  }

  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
