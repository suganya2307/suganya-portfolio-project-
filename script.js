/* ==========================================================================
   Suganya M — Full Stack Developer Portfolio
   Interactive Tabs, Project Modal, Animations & Working Contact Form
   ========================================================================== */

/**
 * Optional Google Sheets endpoint:
 * Paste your deployed Google Apps Script Web App URL (ending in /exec) below
 * to store contact form submissions directly in Google Sheets.
 * See google-apps-script.gs and README.md for setup instructions.
 */
const GOOGLE_SCRIPT_URL = '';
const CONTACT_EMAIL = 'suganya.murugesan236@gmail.com';

const PROJECT_DETAILS = {
  lms: {
    category: 'Desktop Application',
    title: 'Library Management System',
    description: 'Developed a desktop application to manage library records using Java and MySQL, integrating database connectivity via JDBC inside NetBeans.',
    tech: ['Java', 'JDBC', 'MySQL', 'NetBeans'],
    highlights: [
      'Manages library records using structured MySQL database tables.',
      'Connects Java desktop interface to MySQL through JDBC.',
      'Applies Core Java, OOP principles, SQL queries, and CRUD operations.'
    ],
    github: 'https://github.com/suganya2307/Suganya-M'
  },
  chatbot: {
    category: 'Web Application · Deployed on Vercel',
    title: 'AI Chatbot Application',
    description: 'Developed an AI-powered chatbot with API integration and deployed it using Vercel.',
    tech: ['Next.js', 'Ollama API', 'Vercel'],
    highlights: [
      'Integrated Ollama API to power conversational AI responses.',
      'Built responsive chat interaction workflow using Next.js.',
      'Deployed the application live using Vercel.'
    ],
    github: 'https://github.com/suganya2307/Suganya-M'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initScrollEffects();
  initMobileNav();
  initScrollSpy();
  initTypedRole();
  initRevealAnimations();
  initStatCounters();
  initAboutTabs();
  initSpotlightCards();
  initProjectModal();
  initCopyButtons();
  initContactForm();
});

function initYear() {
  const el = document.getElementById('currentYear');
  if (el) el.textContent = String(new Date().getFullYear());
}

function initScrollEffects() {
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (progress) progress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    if (backToTop) backToTop.classList.toggle('visible', y > 400);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
}

function initMobileNav() {
  const toggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (!toggle || !navLinks) return;

  const close = () => {
    toggle.classList.remove('open');
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });

  navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !toggle.contains(e.target)) {
      close();
    }
  });
}

function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const links = Array.from(document.querySelectorAll('.nav-links .nav-link[href^="#"]'));
  if (!sections.length || !links.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
}

function initTypedRole() {
  const target = document.getElementById('typedRole');
  if (!target) return;

  const roles = ['Full Stack Development', 'Java & MySQL Applications', 'API & AI Integration'];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.textContent = roles[0];
    return;
  }

  let r = 0;
  let c = roles[0].length;
  let deleting = false;

  const tick = () => {
    const word = roles[r];
    if (!deleting) {
      c += 1;
      target.textContent = word.slice(0, c);
      if (c >= word.length) {
        deleting = true;
        window.setTimeout(tick, 2200);
        return;
      }
      window.setTimeout(tick, 62);
    } else {
      c -= 1;
      target.textContent = word.slice(0, c);
      if (c <= 0) {
        deleting = false;
        r = (r + 1) % roles.length;
        window.setTimeout(tick, 320);
        return;
      }
      window.setTimeout(tick, 34);
    }
  };

  window.setTimeout(() => {
    deleting = true;
    tick();
  }, 2400);
}

function initRevealAnimations() {
  const items = Array.from(document.querySelectorAll('.reveal'));
  if (!items.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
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
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

function initStatCounters() {
  const counters = Array.from(document.querySelectorAll('.stat-num[data-count]'));
  if (!counters.length || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const duration = 1000;

    const frame = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = target.toFixed(decimals) + suffix;
    };

    requestAnimationFrame(frame);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((c) => observer.observe(c));
}

/* Smooth Sliding Tabs: Skills | Experience | Education */
function initAboutTabs() {
  const buttons = Array.from(document.querySelectorAll('.tab-btn'));
  const panels = Array.from(document.querySelectorAll('.tab-panel'));
  const indicator = document.getElementById('tabIndicator');
  if (!buttons.length || !panels.length) return;

  const moveIndicator = (activeBtn) => {
    if (!indicator || !activeBtn) return;
    indicator.style.width = `${activeBtn.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  };

  const activate = (tabKey) => {
    let activeBtn = null;
    buttons.forEach((btn) => {
      const isActive = btn.dataset.tab === tabKey;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      if (isActive) activeBtn = btn;
    });

    panels.forEach((panel) => {
      const isMatch = panel.id === `tab-${tabKey}`;
      panel.classList.toggle('active', isMatch);
      panel.hidden = !isMatch;
    });

    moveIndicator(activeBtn);
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => activate(btn.dataset.tab));
  });

  window.addEventListener('resize', () => {
    const activeBtn = buttons.find((b) => b.classList.contains('active'));
    moveIndicator(activeBtn);
  });

  // Initial position after layout/fonts settle
  requestAnimationFrame(() => moveIndicator(buttons.find((b) => b.classList.contains('active'))));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveIndicator(buttons.find((b) => b.classList.contains('active'))));
  }
}

/* Cursor Spotlight Glow */
function initSpotlightCards() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
}

/* Project Details Modal */
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalClose');
  const doneBtn = document.getElementById('modalDone');
  const triggers = document.querySelectorAll('[data-project]');
  if (!modal || !triggers.length) return;

  const catEl = document.getElementById('modalCategory');
  const titleEl = document.getElementById('modalTitle');
  const descEl = document.getElementById('modalDesc');
  const tagsEl = document.getElementById('modalTags');
  const highlightsEl = document.getElementById('modalHighlights');
  const githubEl = document.getElementById('modalGithub');

  let lastTrigger = null;

  const openModal = (key, trigger) => {
    const data = PROJECT_DETAILS[key];
    if (!data) return;
    lastTrigger = trigger;

    catEl.textContent = data.category;
    titleEl.textContent = data.title;
    descEl.textContent = data.description;
    tagsEl.innerHTML = data.tech.map((t) => `<li>${t}</li>`).join('');
    highlightsEl.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
    githubEl.href = data.github;

    modal.hidden = false;
    document.body.classList.add('modal-open');
    closeBtn.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTrigger) lastTrigger.focus();
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project, btn));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (doneBtn) doneBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
}

/* Copy Utility */
async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
}

function initCopyButtons() {
  document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await copyText(btn.dataset.copy);
      showToast(`Copied: ${btn.dataset.copy}`);
    });
  });
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

/* Working Contact Form (Google Sheets ready + Instant Email Draft fallback) */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const statusEl = document.getElementById('formStatus');
  if (!form || !submitBtn || !statusEl) return;

  const fields = {
    name: {
      input: document.getElementById('contactName'),
      error: document.getElementById('errorName'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).')
    },
    email: {
      input: document.getElementById('contactEmail'),
      error: document.getElementById('errorEmail'),
      validate: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.')
    },
    subject: {
      input: document.getElementById('contactSubject'),
      error: document.getElementById('errorSubject'),
      validate: (v) => (v.trim().length >= 3 ? '' : 'Please enter a brief subject.')
    },
    message: {
      input: document.getElementById('contactMessage'),
      error: document.getElementById('errorMessage'),
      validate: (v) => (v.trim().length >= 10 ? '' : 'Please write a message (at least 10 characters).')
    }
  };

  const setError = (field, message) => {
    const group = field.input.closest('.form-group');
    if (group) group.classList.toggle('invalid', Boolean(message));
    if (field.error) field.error.textContent = message;
  };

  const clearStatus = () => {
    statusEl.className = 'form-status';
    statusEl.innerHTML = '';
  };

  Object.values(fields).forEach((field) => {
    field.input.addEventListener('input', () => {
      if (field.input.closest('.form-group')?.classList.contains('invalid')) {
        setError(field, field.validate(field.input.value));
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearStatus();

    const hp = document.getElementById('hpWebsite');
    if (hp && hp.value.trim() !== '') {
      statusEl.className = 'form-status show success';
      statusEl.textContent = 'Thank you! Your message has been received.';
      form.reset();
      return;
    }

    let valid = true;
    Object.values(fields).forEach((field) => {
      const msg = field.validate(field.input.value);
      setError(field, msg);
      if (msg) valid = false;
    });

    if (!valid) {
      statusEl.className = 'form-status show error';
      statusEl.textContent = 'Please correct the highlighted fields and try again.';
      return;
    }

    const name = fields.name.input.value.trim();
    const email = fields.email.input.value.trim();
    const subject = fields.subject.input.value.trim();
    const message = fields.message.input.value.trim();

    const formattedBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBody)}`;

    const hasSheetsUrl = /^https:\/\/script\.google\.com\//.test(GOOGLE_SCRIPT_URL.trim());

    if (hasSheetsUrl) {
      const labelEl = submitBtn.querySelector('.btn-label');
      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;
      if (labelEl) labelEl.textContent = 'Sending...';

      try {
        const res = await fetch(GOOGLE_SCRIPT_URL.trim(), {
          method: 'POST',
          body: new FormData(form)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        let data = { result: 'success' };
        try { data = await res.json(); } catch { /* ignore opaque/text response */ }
        if (data.result === 'error') throw new Error(data.error || 'Submission failed');

        statusEl.className = 'form-status show success';
        statusEl.textContent = 'Thank you! Your message has been sent successfully.';
        showToast('Message sent!');
        form.reset();
      } catch (err) {
        console.error('Form submit error:', err);
        statusEl.className = 'form-status show error';
        statusEl.innerHTML = `Could not send directly right now. Use the button below to email Suganya directly.<div class="status-actions"><a class="status-btn" href="${mailtoHref}">Open Email App</a><button type="button" class="status-btn secondary" id="copyDraftBtn">Copy Message</button></div>`;
        bindCopyDraft(formattedBody);
      } finally {
        submitBtn.classList.remove('is-loading');
        submitBtn.disabled = false;
        if (labelEl) labelEl.textContent = 'Send Message';
      }
      return;
    }

    // Immediate working action without requiring backend configuration:
    statusEl.className = 'form-status show success';
    statusEl.innerHTML = `Message prepared for <strong>${CONTACT_EMAIL}</strong>. Click below to send via your email app or copy your message.<div class="status-actions"><a class="status-btn" href="${mailtoHref}">Send via Email</a><button type="button" class="status-btn secondary" id="copyDraftBtn">Copy Message</button></div>`;
    bindCopyDraft(`Subject: ${subject}\n${formattedBody}`);
    showToast('Ready to send!');

    // Launch default mail client cleanly for instant sending
    const tempLink = document.createElement('a');
    tempLink.href = mailtoHref;
    tempLink.style.display = 'none';
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
  });

  function bindCopyDraft(text) {
    const btn = document.getElementById('copyDraftBtn');
    if (btn) {
      btn.addEventListener('click', async () => {
        await copyText(text);
        showToast('Message copied to clipboard!');
      });
    }
  }
}
