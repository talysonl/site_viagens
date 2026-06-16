// ===== MOBILE NAVIGATION TOGGLE =====
const hamburger = document.getElementById('hamburger-btn');
const mainNav = document.getElementById('main-nav');

hamburger.addEventListener('click', () => {
  mainNav.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Close nav when clicking a link (mobile)
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ===== HEADER BACKGROUND ON SCROLL =====
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    header.style.background = 'rgba(44, 62, 80, 0.95)';
    header.style.backdropFilter = 'blur(10px)';
    header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
  } else {
    header.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 100%)';
    header.style.backdropFilter = 'none';
    header.style.boxShadow = 'none';
  }
});

// ===== SEARCH FORM =====
const searchForm = document.getElementById('search-widget');

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const dest = document.getElementById('destination-input').value;
  const departure = document.getElementById('departure-date').value;
  const returnDate = document.getElementById('return-date').value;

  if (dest) {
    alert(`Buscando viagens para: ${dest}\nPartida: ${departure || 'A definir'}\nRetorno: ${returnDate || 'A definir'}`);
  }
});

// ===== NEWSLETTER FORM =====
const newsletterForm = document.getElementById('newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletter-email').value;
  if (email) {
    alert(`Obrigado! Seu e-mail ${email} foi cadastrado com sucesso.`);
    document.getElementById('newsletter-email').value = '';
  }
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
