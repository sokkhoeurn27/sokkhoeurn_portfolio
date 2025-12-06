/* ============================================
   SOKKHOEURN'S PORTFOLIO - JAVASCRIPT
   ============================================ */

// ============================================
// TYPING EFFECT
// ============================================

function typeEffect() {
  const element = document.querySelector('.typing-effect');
  if (!element) return;

  const texts = [
    'Web Developer',
    'Full Stack developer',

  ];

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentText = texts[textIndex];
    const displayText = isDeleting
      ? currentText.substring(0, charIndex - 1)
      : currentText.substring(0, charIndex + 1);

    element.textContent = displayText;

    if (!isDeleting && charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(type, 2000);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      setTimeout(type, 500);
      return;
    }

    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
    setTimeout(type, isDeleting ? 50 : 100);
  }

  type();
}

// ============================================
// NAVIGATION MENU
// ============================================

function initializeNavigation() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
  }

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      menuToggle?.classList.remove('active');
      navLinks?.classList.remove('active');
    });
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ============================================
// THEME TOGGLE (Dark/Light Mode)
// ============================================

function initializeThemeToggle() {
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';

  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    if (themeToggle) themeToggle.textContent = '🌙 Dark';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      const isLight = document.body.classList.contains('light-mode');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      themeToggle.textContent = isLight ? '🌙 Dark' : '☀️ Light';
    });
  }
}

// ============================================
// SKILL BARS ANIMATION
// ============================================

function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('data-width');
        entry.target.style.width = width;
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  skillBars.forEach(bar => observer.observe(bar));
}

// ============================================
// FORM VALIDATION AND SUBMISSION
// ============================================

function initializeContactForm() {
  const form = document.querySelector('.contact-form form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.querySelector('input[name="name"]').value.trim();
    const email = document.querySelector('input[name="email"]').value.trim();
    const message = document.querySelector('textarea[name="message"]').value.trim();

    if (!name || !email || !message) {
      showNotification('Please fill in all fields', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showNotification('Please enter a valid email', 'error');
      return;
    }

    // Simulate form submission
    showNotification('Message sent successfully! 🎉', 'success');
    form.reset();

    // In production, you would send this data to a server
    console.log({ name, email, message });
  });
}

function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    z-index: 2000;
    animation: slideIn 0.3s ease-out;
    font-weight: 600;
  `;

  if (type === 'success') {
    notification.style.background = 'rgba(76, 175, 80, 0.9)';
    notification.style.color = 'white';
  } else if (type === 'error') {
    notification.style.background = 'rgba(244, 67, 54, 0.9)';
    notification.style.color = 'white';
  } else {
    notification.style.background = 'rgba(0, 212, 255, 0.9)';
    notification.style.color = '#000';
  }

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out forwards';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

function initializeFadeInAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.skill-category, .favorite-card, .project-card, .trait-card').forEach(el => {
    observer.observe(el);
  });
}

// ============================================
// CV DOWNLOAD
// ============================================

function initializeCVDownload() {
  const cvBtn = document.querySelector('.cv-download');
  if (cvBtn) {
    cvBtn.addEventListener('click', () => {
      // In production, replace with actual CV file
      alert('CV download will be available soon! 📄');
    });
  }
}

// ============================================
// ACTIVE NAV LINK
// ============================================

function updateActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-links a');
  
  window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section').forEach(section => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// ============================================
// NAVBAR BACKGROUND ON SCROLL
// ============================================

function initializeNavbarScroll() {
  const navBar = document.querySelector('.nav-bar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navBar.style.background = 'rgba(10, 14, 39, 0.98)';
      navBar.style.boxShadow = '0 4px 30px rgba(0, 212, 255, 0.2)';
    } else {
      navBar.style.background = 'rgba(10, 14, 39, 0.95)';
      navBar.style.boxShadow = '0 4px 20px rgba(0, 212, 255, 0.1)';
    }
  });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  typeEffect();
  initializeNavigation();
  initializeThemeToggle();
  animateSkillBars();
  initializeContactForm();
  initializeFadeInAnimations();
  initializeCVDownload();
  updateActiveNavLink();
  initializeNavbarScroll();

  // Add CSS for animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }

    .nav-links a.active {
      color: var(--primary-color);
    }

    .nav-links a.active::after {
      width: 100%;
    }
  `;
  document.head.appendChild(style);
});
