/* ══════════════════════════════════
   ПСИХЕЯ — script.js
   ══════════════════════════════════ */

// ── Nav scroll shadow ──────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar')
    .classList.toggle('scrolled', window.scrollY > 40);
});

// ── Intersection Observer: fade-up & fade-in ───
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.fade-up, .fade-in')
  .forEach(el => fadeObserver.observe(el));

// ── Intersection Observer: stagger children ────
const staggerObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        Array.from(entry.target.children).forEach((child, i) => {
          setTimeout(() => child.classList.add('visible'), i * 90);
        });
        staggerObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.stagger')
  .forEach(el => staggerObserver.observe(el));

// ── Pill toggle ────────────────────────────────
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.pill')
      .forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
  });
});

// ── Booking form submit ────────────────────────
function handleSubmit(e) {
  e.preventDefault();

  const form    = document.getElementById('bookingForm');
  const success = document.getElementById('formSuccess');

  // Simple validation feedback
  const inputs = form.querySelectorAll('input[required]');
  let valid = true;
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = '#FF5B5B';
      valid = false;
      input.addEventListener('input', () => {
        input.style.borderColor = '';
      }, { once: true });
    }
  });
  if (!valid) return;

  // Save data to localStorage (optional persistence)
  const data = {
    firstName : form.firstName.value.trim(),
    lastName  : form.lastName.value.trim(),
    phone     : form.phone.value.trim(),
    email     : form.email.value.trim(),
    comment   : form.comment.value.trim(),
    timestamp : new Date().toISOString(),
  };
  try {
    const existing = JSON.parse(localStorage.getItem('psykheia_bookings') || '[]');
    existing.push(data);
    localStorage.setItem('psykheia_bookings', JSON.stringify(existing));
  } catch (_) { /* storage not available */ }

  // Show success state
  form.style.opacity = '0';
  form.style.transition = 'opacity .3s';
  setTimeout(() => {
    form.style.display = 'none';
    success.classList.add('visible');
  }, 300);
}

// ── Phone number auto-format ───────────────────
const phoneInput = document.getElementById('phone');
if (phoneInput) {
  phoneInput.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.startsWith('38')) val = val.slice(2);
    if (val.startsWith('0')) {
      val = '+38 (' + val.slice(0, 3) + ') ' + val.slice(3, 6) + '-' + val.slice(6, 8) + '-' + val.slice(8, 10);
    }
    // Don't override if user is just deleting
    if (e.inputType !== 'deleteContentBackward') {
      e.target.value = val.substring(0, 18);
    }
  });
}

// ── Hero animations on page load ──────────────
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .fade-up, .hero .fade-in')
    .forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 200 + i * 150);
    });
});

// ── Smooth scroll for all anchor links ─────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80; // nav height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
