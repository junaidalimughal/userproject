/* Capital Cabs Islamabad — Main JS */

// === Dynamic copyright year ===
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// === Mobile nav toggle ===
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close nav when a link is clicked
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close nav on outside click
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// === Active nav link on scroll ===
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

const observerOptions = {
  rootMargin: '-60px 0px -40% 0px',
  threshold: 0,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// === Set minimum date/time for booking form ===
const dateInput = document.getElementById('date');
if (dateInput) {
  const now = new Date();
  // Offset for PKT (UTC+5)
  const pktOffset = 5 * 60;
  const localOffset = now.getTimezoneOffset();
  const pktNow = new Date(now.getTime() + (pktOffset + localOffset) * 60000);
  // Format: YYYY-MM-DDTHH:MM
  const pad = n => String(n).padStart(2, '0');
  const minVal = `${pktNow.getFullYear()}-${pad(pktNow.getMonth()+1)}-${pad(pktNow.getDate())}T${pad(pktNow.getHours())}:${pad(pktNow.getMinutes())}`;
  dateInput.min = minVal;
}

// === Booking form submission ===
const bookingForm = document.getElementById('bookingForm');
const formSuccess = document.getElementById('formSuccess');

if (bookingForm && formSuccess) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      return;
    }

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const pickup = document.getElementById('pickup').value.trim();
    const dropoff = document.getElementById('dropoff').value.trim();
    const date = document.getElementById('date').value;
    const vehicle = document.getElementById('vehicle').value;
    const notes = document.getElementById('notes').value.trim();

    // Build WhatsApp message
    const msg = [
      `*New Booking Request — Capital Cabs*`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Pickup: ${pickup}`,
      `Drop-off: ${dropoff}`,
      `Date/Time: ${date}`,
      vehicle ? `Vehicle: ${vehicle}` : null,
      notes ? `Notes: ${notes}` : null,
    ].filter(Boolean).join('\n');

    const waUrl = `https://wa.me/923001234567?text=${encodeURIComponent(msg)}`;

    // Open WhatsApp in new tab
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    // Show success message
    bookingForm.hidden = true;
    formSuccess.hidden = false;
  });
}

// === Smooth scroll for anchor links (fallback for older browsers) ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const headerH = document.querySelector('.site-header')?.offsetHeight || 68;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// === Sticky header shadow on scroll ===
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10
      ? '0 2px 20px rgba(0,0,0,0.3)'
      : 'none';
  }, { passive: true });
}
