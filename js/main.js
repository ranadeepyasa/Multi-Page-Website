/* ==========================================================================
   FORMA Atelier — Shared Client-Side Interactions
   Vanilla JavaScript (no external frameworks)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Editable Studio Configuration
     Replace STUDIO_CONFIG.email with your real contact address before launch.
     ------------------------------------------------------------------------ */
  const STUDIO_CONFIG = {
    name: 'FORMA Atelier',
    email: 'studio@forma-atelier.example'
  };

  /* ------------------------------------------------------------------------
     Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  function initStickyHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Active Navigation State
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    const path = window.location.pathname;
    let currentFile = path.substring(path.lastIndexOf('/') + 1).toLowerCase();
    if (!currentFile || currentFile === '') {
      currentFile = 'index.html';
    }

    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      const targetFile = href.split('#')[0] || 'index.html';
      const isMatch = targetFile === currentFile;

      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    const setDrawerOpen = (isOpen) => {
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      drawer.hidden = !isOpen;
      document.body.classList.toggle('nav-open', isOpen);
    };

    toggle.addEventListener('click', () => {
      const currentlyOpen = toggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    // Close menu when selecting any link inside the drawer
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setDrawerOpen(false);
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        toggle.focus();
      }
    });

    // Reset if viewport widens back to desktop navigation
    window.addEventListener('resize', () => {
      if (window.innerWidth > 880 && toggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  function initCopyrightYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll('[data-current-year]').forEach((el) => {
      el.textContent = year;
    });
  }

  /* ------------------------------------------------------------------------
     Graceful Image Fallback Handling
     ------------------------------------------------------------------------ */
  function initImageFallbacks() {
    document.querySelectorAll('.media-frame img').forEach((img) => {
      const frame = img.closest('.media-frame');
      if (!frame) return;

      const markBroken = () => {
        frame.classList.add('is-broken');
        if (!frame.getAttribute('data-fallback-label')) {
          frame.setAttribute('data-fallback-label', img.alt || STUDIO_CONFIG.name);
        }
      };

      if (img.complete && img.naturalWidth === 0) {
        markBroken();
      } else {
        img.addEventListener('error', markBroken, { once: true });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Subtle Scroll Reveal (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal');
    if (targets.length === 0) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Transparent mailto: Flow
     (No backend or database is configured.)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const fields = {
      name: document.getElementById('full-name'),
      email: document.getElementById('email'),
      phone: document.getElementById('phone'),
      projectType: document.getElementById('project-type'),
      budget: document.getElementById('budget'),
      message: document.getElementById('message')
    };

    const submitBtn = document.getElementById('contact-submit-btn');
    const statusBox = document.getElementById('form-status');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // Sync placeholder email links with STUDIO_CONFIG.email
    document.querySelectorAll('[data-studio-email]').forEach((node) => {
      node.textContent = STUDIO_CONFIG.email;
      if (node.tagName === 'A') {
        node.setAttribute('href', `mailto:${STUDIO_CONFIG.email}`);
      }
    });

    function setFieldError(input, message) {
      if (!input) return;
      const errEl = document.getElementById(`${input.id}-error`);
      if (message) {
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
        if (errEl) errEl.textContent = message;
      } else {
        input.classList.remove('is-invalid');
        input.removeAttribute('aria-invalid');
        if (errEl) errEl.textContent = '';
      }
    }

    function clearStatus() {
      if (!statusBox) return;
      statusBox.hidden = true;
      statusBox.className = 'form-status';
      statusBox.textContent = '';
    }

    function validateField(key) {
      const input = fields[key];
      if (!input) return true;
      const value = input.value.trim();

      if (key === 'name') {
        if (!value) {
          setFieldError(input, 'Please enter your full name.');
          return false;
        }
        if (value.length < 2) {
          setFieldError(input, 'Name should be at least 2 characters.');
          return false;
        }
      }

      if (key === 'email') {
        if (!value) {
          setFieldError(input, 'Please enter your email address.');
          return false;
        }
        if (!emailRegex.test(value)) {
          setFieldError(input, 'Please enter a valid email address (for example, name@domain.com).');
          return false;
        }
      }

      if (key === 'phone' && value) {
        const cleaned = value.replace(/[^\d+\-()\s]/g, '');
        const digitsOnly = cleaned.replace(/\D/g, '');
        if (digitsOnly.length < 7 || cleaned.length !== value.length) {
          setFieldError(input, 'Please enter a valid phone number or leave this field blank.');
          return false;
        }
      }

      if (key === 'projectType') {
        if (!value) {
          setFieldError(input, 'Please select a project type.');
          return false;
        }
      }

      if (key === 'message') {
        if (!value) {
          setFieldError(input, 'Please tell us briefly about your space or project goals.');
          return false;
        }
        if (value.length < 15) {
          setFieldError(input, 'Please include at least a short sentence (15+ characters).');
          return false;
        }
      }

      setFieldError(input, '');
      return true;
    }

    // Live inline validation cleanup
    Object.keys(fields).forEach((key) => {
      const input = fields[key];
      if (!input) return;
      input.addEventListener('blur', () => validateField(key));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          validateField(key);
        }
        if (!statusBox.hidden && statusBox.classList.contains('form-status--error')) {
          clearStatus();
        }
      });
    });

    function buildInquiryText(data) {
      const lines = [
        `Hello ${STUDIO_CONFIG.name},`,
        '',
        'I would like to discuss a new interior design project.',
        '',
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || 'Not provided'}`,
        `Project Type: ${data.projectType}`,
        `Approximate Budget: ${data.budget || 'Not specified'}`,
        '',
        'Project Details:',
        data.message
      ];
      return lines.join('\n');
    }

    function showErrorSummary() {
      statusBox.hidden = false;
      statusBox.className = 'form-status form-status--error';
      statusBox.textContent = '';

      const p = document.createElement('p');
      p.textContent = 'Please review the highlighted fields above before preparing your inquiry.';
      statusBox.appendChild(p);
    }

    function showPreparedState(mailtoUrl, plainText) {
      statusBox.hidden = false;
      statusBox.className = 'form-status form-status--success';
      statusBox.textContent = '';

      const title = document.createElement('strong');
      title.textContent = 'Your inquiry is ready to send.';

      const desc = document.createElement('p');
      desc.textContent =
        `Because this is a frontend-only website with no backend server, nothing was stored or emailed automatically. ` +
        `Click below to open your email app addressed to ${STUDIO_CONFIG.email}, or copy the formatted inquiry text.`;

      const actions = document.createElement('div');
      actions.className = 'form-status-actions';

      const mailLink = document.createElement('a');
      mailLink.href = mailtoUrl;
      mailLink.className = 'btn btn--primary btn--sm';
      mailLink.textContent = 'Open Email Draft';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn--outline btn--sm';
      copyBtn.textContent = 'Copy Inquiry Text';
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(plainText)
            .then(() => {
              copyBtn.textContent = 'Copied to Clipboard';
              setTimeout(() => {
                copyBtn.textContent = 'Copy Inquiry Text';
              }, 2600);
            })
            .catch(() => {
              copyBtn.textContent = 'Copy Unavailable';
            });
        } else {
          const helper = document.createElement('textarea');
          helper.value = plainText;
          helper.setAttribute('readonly', '');
          helper.style.position = 'fixed';
          helper.style.opacity = '0';
          document.body.appendChild(helper);
          helper.select();
          try {
            document.execCommand('copy');
            copyBtn.textContent = 'Copied to Clipboard';
          } catch (err) {
            copyBtn.textContent = 'Copy Unavailable';
          }
          helper.remove();
          setTimeout(() => {
            copyBtn.textContent = 'Copy Inquiry Text';
          }, 2600);
        }
      });

      actions.append(mailLink, copyBtn);
      statusBox.append(title, desc, actions);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearStatus();

      const keys = ['name', 'email', 'phone', 'projectType', 'message'];
      let allValid = true;
      let firstInvalid = null;

      keys.forEach((key) => {
        const ok = validateField(key);
        if (!ok && allValid) {
          allValid = false;
          firstInvalid = fields[key];
        }
      });

      if (!allValid) {
        showErrorSummary();
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const data = {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim(),
        projectType: fields.projectType.value.trim(),
        budget: fields.budget.value.trim(),
        message: fields.message.value.trim()
      };

      const subject = `Project Inquiry — ${data.projectType} (${data.name})`;
      const bodyText = buildInquiryText(data);
      const mailtoUrl =
        `mailto:${STUDIO_CONFIG.email}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(bodyText)}`;

      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Preparing Draft…';

      window.setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
        showPreparedState(mailtoUrl, `Subject: ${subject}\n\n${bodyText}`);
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 320);
    });

    form.addEventListener('reset', () => {
      Object.values(fields).forEach((input) => setFieldError(input, ''));
      clearStatus();
    });
  }

  /* ------------------------------------------------------------------------
     Initialize All Shared Behaviors
     ------------------------------------------------------------------------ */
  function init() {
    initStickyHeader();
    initActiveNav();
    initMobileMenu();
    initCopyrightYear();
    initImageFallbacks();
    initScrollReveal();
    initContactForm();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
