// ==========================================================================
// DC Technology Company Limited - Client-side interactivity
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollReveal();
  initCounters();
  initContactForm();
  initNavLinkAutoClose();
});

/* ---------- Mobile hamburger nav ---------- */
function initMobileNav() {
  const toggle = document.getElementById('navbar-toggle');
  const nav = document.getElementById('navbar-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Close the mobile menu after a nav link is tapped
function initNavLinkAutoClose() {
  const nav = document.getElementById('navbar-nav');
  const toggle = document.getElementById('navbar-toggle');
  if (!nav || !toggle) return;

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- Scroll reveal for cards/sections ---------- */
function initScrollReveal() {
  const targets = document.querySelectorAll('.card, .product-card, .testimonial');
  targets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------- Animated stat counters ---------- */
function initCounters() {
  const counters = document.querySelectorAll('.stat__number');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.target) || 0;
    const duration = 1600;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(eased * target).toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString();
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* ---------- Contact form submission ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('.form__submit');
    const submitText = form.querySelector('.form__submit-text');
    const originalText = submitText.textContent;

    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      message: form.message.value.trim(),
    };

    submitBtn.disabled = true;
    submitText.textContent = 'Sending...';
    status.textContent = '';
    status.className = 'form__status';

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        status.textContent = data.message;
        status.classList.add('is-success');
        form.reset();
      } else {
        status.textContent = data.error || 'Something went wrong. Please try again.';
        status.classList.add('is-error');
      }
    } catch (err) {
      status.textContent = 'Network error. Please check your connection and try again.';
      status.classList.add('is-error');
    } finally {
      submitBtn.disabled = false;
      submitText.textContent = originalText;
    }
  });
}
