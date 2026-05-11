// Navigation Scroll Effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Mobile Navigation
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileNavClose = document.getElementById('mobileNavClose');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

hamburger.addEventListener('click', () => {
  mobileNav.classList.add('open');
});

mobileNavClose.addEventListener('click', () => {
  mobileNav.classList.remove('open');
});

mobileNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
  });
});

// ───────── CARD 360 SPIN LOGIC ─────────
// The card has been replaced by a hero image, so the logic below is disabled.
/*
const cardWrapper = document.getElementById('cardWrapper');
const cardInner = document.getElementById('cardInner');

let isDragging = false;
let startX = 0;
let currentRotY = 0;
let previousRotY = 0;

// Initialize with landing animation
setTimeout(() => {
  cardInner.classList.add('card-spin-intro');
  // After intro animation finishes, setup manual rotation base
  setTimeout(() => {
    cardInner.classList.remove('card-spin-intro');
    cardInner.style.transform = `rotateY(0deg)`;
  }, 2000);
}, 500);

// Mouse/Touch Drag
const startDrag = (x) => {
  isDragging = true;
  startX = x;
  cardInner.style.transition = 'none'; // Remove transition for smooth drag
};

const doDrag = (x) => {
  if (!isDragging) return;
  const deltaX = x - startX;
  // Sensitivity factor
  currentRotY = previousRotY + (deltaX * 0.5);
  cardInner.style.transform = `rotateY(${currentRotY}deg)`;
};

const endDrag = () => {
  if (!isDragging) return;
  isDragging = false;
  previousRotY = currentRotY;
  cardInner.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
  
  // Snap to nearest 180deg (face or back)
  const snapRot = Math.round(currentRotY / 180) * 180;
  currentRotY = snapRot;
  previousRotY = currentRotY;
  cardInner.style.transform = `rotateY(${currentRotY}deg)`;
};

// Mouse Events
cardWrapper.addEventListener('mousedown', (e) => startDrag(e.clientX));
window.addEventListener('mousemove', (e) => doDrag(e.clientX));
window.addEventListener('mouseup', endDrag);

// Touch Events
cardWrapper.addEventListener('touchstart', (e) => startDrag(e.touches[0].clientX));
window.addEventListener('touchmove', (e) => doDrag(e.touches[0].clientX));
window.addEventListener('touchend', endDrag);

// Spin once on first scroll past hero
let hasScrolledPastHero = false;
window.addEventListener('scroll', () => {
  if (!hasScrolledPastHero && window.scrollY > window.innerHeight * 0.3) {
    hasScrolledPastHero = true;
    currentRotY += 360; // full spin
    previousRotY = currentRotY;
    cardInner.style.transition = 'transform 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    cardInner.style.transform = `rotateY(${currentRotY}deg)`;
  }
});
*/


// ───────── WORK PORTFOLIO FILTERING ─────────
const tabBtns = document.querySelectorAll('.tab-btn');
const workCards = document.querySelectorAll('.work-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Active state
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const cat = btn.getAttribute('data-cat');

    workCards.forEach(card => {
      if (cat === 'all' || card.getAttribute('data-cat') === cat) {
        card.style.display = 'block';
        setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        setTimeout(() => { card.style.display = 'none'; }, 300);
      }
    });
  });
});

// ───────── REVIEWS CAROUSEL ─────────
const track = document.getElementById('reviewsTrack');
const dots = document.querySelectorAll('.rev-dot');
const prevBtn = document.getElementById('revPrev');
const nextBtn = document.getElementById('revNext');

let currentSlide = 0;
const totalSlides = dots.length;

const updateCarousel = () => {
  // Move track
  const slideWidth = 100 / (window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1);
  track.style.transform = `translateX(-${currentSlide * (100 / (window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1)) + (currentSlide > 0 ? currentSlide * 2 : 0)}%)`;

  // Update dots
  dots.forEach(d => d.classList.remove('active'));
  dots[currentSlide].classList.add('active');
};

nextBtn.addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateCarousel();
});

prevBtn.addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateCarousel();
});

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentSlide = index;
    updateCarousel();
  });
});

// Handle resize for carousel
window.addEventListener('resize', updateCarousel);

// Form Submit dummy
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  btn.textContent = 'Sent Successfully! ✔';
  btn.style.background = '#20c997';
  btn.style.color = '#fff';
  setTimeout(() => {
    btn.textContent = 'Send Message ♠';
    btn.style.background = 'var(--text-main)';
    btn.style.color = 'var(--bg-primary)';
    e.target.reset();
  }, 3000);
});
