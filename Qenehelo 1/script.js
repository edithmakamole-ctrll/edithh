// script.js

// Dark mode
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
  themeToggle.textContent = '☀️ Light';
} else {
  themeToggle.textContent = '🌙 Dark';
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? '☀️ Light' : '🌙 Dark';
});

// Mobile menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Back to Top
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});
backToTop.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Animated Counters
const counters = document.querySelectorAll('.counter-number');
const speed = 200;
counters.forEach(counter => {
  const updateCount = () => {
    const target = parseInt(counter.getAttribute('data-target'));
    const count = parseInt(counter.innerText);
    const increment = target / speed;
    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };
  updateCount();
});

// Apply Modal
const applyButtons = document.querySelectorAll('.apply-btn');
const modal = document.getElementById('applyModal');
const closeModal = document.querySelector('.close');
const applyForm = document.getElementById('applyForm');
if (applyButtons.length) {
  applyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const jobTitle = btn.closest('li')?.querySelector('h4')?.innerText || 'position';
      document.getElementById('job-title').value = jobTitle;
      modal.style.display = 'flex';
    });
  });
}
if (closeModal) {
  closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
  });
  window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
  });
}
if (applyForm) {
  applyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('✅ Application submitted! (Demo)');
    modal.style.display = 'none';
    applyForm.reset();
  });
}

// Lightbox for staff images
const staffImages = document.querySelectorAll('.staff-card img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
if (staffImages.length) {
  staffImages.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('active');
    });
  });
  lightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });
}