// RP Electrical — Progressive Enhancement Script
// Uses Modern Web Guidance patterns: Popover navbar measurement, :user-invalid ARIA sync, and direct WhatsApp inquiry pre-fill.

const BUSINESS_WHATSAPP = '919820451200';

// 1. Conditional Popover Polyfill for older browsers
if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
}

// 2. Responsive Navbar: collapse to native popover only when inline row overflows
(() => {
  const header = document.querySelector('.site-header');
  const inner = header?.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  if (!header || !inner || !menu) return;

  let lastCollapsedWidth = 0;

  const measureLayout = () => {
    const wasOpen = !header.classList.contains('is-wide') && menu.matches(':popover-open');

    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    menu.removeAttribute('popover');

    const fits = inner.scrollWidth <= inner.clientWidth + 1;

    if (!fits) {
      header.classList.remove('is-wide');
      menu.setAttribute('popover', 'auto');
      lastCollapsedWidth = header.clientWidth;
      if (wasOpen && typeof menu.showPopover === 'function') {
        try {
          menu.showPopover();
        } catch {
          // Ignore if top-layer unavailable
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  };

  // Close mobile popover when clicking an anchor link inside it
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    if (!header.classList.contains('is-wide') && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // Already closed
      }
    }
  });

  const ro = new ResizeObserver(() => {
    const isWide = header.classList.contains('is-wide');
    if (isWide || header.clientWidth > lastCollapsedWidth) {
      measureLayout();
    }
  });

  ro.observe(header);
  ro.observe(menu);
  if (document.fonts?.ready) {
    document.fonts.ready.then(measureLayout);
  }
  measureLayout();
})();

// 3. Service Schedule "Request quote" buttons -> pre-select service & focus inquiry form
document.querySelectorAll('[data-prefill-service]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const service = btn.getAttribute('data-prefill-service');
    const select = document.getElementById('service-type');
    const formSection = document.getElementById('inquire');
    if (select && service) {
      select.value = service;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('customer-name');
      setTimeout(() => nameInput?.focus({ preventScroll: true }), 350);
    }
  });
});

// 4. Form Validation & ARIA Sync (Modern Web Guidance :user-invalid + fallback)
(() => {
  const form = document.getElementById('inquiry-form');
  if (!form) return;

  const statusBox = document.getElementById('form-status');
  const statusText = document.getElementById('form-status-text');
  const waConfirmLink = document.getElementById('form-whatsapp-link');
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  // Polite live region for screen-reader error announcements
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 450);
  };

  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const syncControl = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    let invalid = false;

    if (supportsUserInvalid) {
      invalid = el.matches(':user-invalid');
    } else {
      const state = dirtyState.get(el);
      if (state?.hasBlurred && state?.hasInteracted) {
        invalid = !el.validity.valid;
        el.classList.toggle('user-invalid-fallback', invalid);
        el.classList.toggle('user-valid-fallback', !invalid);
      }
    }

    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  form.querySelectorAll('input, select, textarea').forEach((el) => {
    el.setAttribute('aria-invalid', 'false');
  });

  form.addEventListener('input', (e) => {
    const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
    state.hasInteracted = true;
    dirtyState.set(e.target, state);
    if (e.target.hasAttribute('aria-invalid')) syncControl(e.target, false);
  });

  form.addEventListener(
    'blur',
    (e) => {
      const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyState.set(e.target, state);
      syncControl(e.target, true);
    },
    true
  );

  form.addEventListener(
    'change',
    (e) => {
      const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      state.hasBlurred = true;
      dirtyState.set(e.target, state);
      syncControl(e.target, true);
    },
    true
  );

  form.addEventListener(
    'invalid',
    (e) => {
      dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
      announced.add(e.target);
      syncControl(e.target, false);
    },
    true
  );

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const service = String(data.get('service') || 'General electrical inquiry').trim();
    const urgency = String(data.get('urgency') || 'Standard scheduling').trim();
    const location = String(data.get('location') || '').trim();
    const details = String(data.get('details') || '').trim();

    const messageLines = [
      'Hello RP Electrical, I would like to request a quote:',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Urgency: ${urgency}`,
      location ? `Area / Address: ${location}` : '',
      details ? `Details: ${details}` : ''
    ].filter(Boolean);

    const waUrl = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(messageLines.join('\n'))}`;

    if (waConfirmLink) {
      waConfirmLink.href = waUrl;
    }
    if (statusText) {
      statusText.textContent = `Inquiry ready for ${name}. Send it directly on WhatsApp for the fastest response, or call +91 98204 51200.`;
    }
    if (statusBox) {
      statusBox.hidden = false;
      statusBox.focus?.();
    }
  });
})();

