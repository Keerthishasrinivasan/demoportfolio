// Page Navigation
const pages = document.querySelectorAll('.page');
const navButtons = document.querySelectorAll('.navbtn');
const linkButtons = document.querySelectorAll('[data-target]');

function showPage(targetId) {
  // Hide all pages
  pages.forEach(page => page.classList.remove('active'));
  
  // Show target page
  const targetPage = document.getElementById(targetId);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  // Update nav buttons
  navButtons.forEach(btn => {
    if (btn.getAttribute('data-target') === targetId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// Navigation button listeners
navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-target');
    showPage(target);
  });
});

// Link button listeners (for inline links like "View Projects", "Contact")
linkButtons.forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.getAttribute('href').startsWith('#')) {
      e.preventDefault();
      const target = link.getAttribute('data-target');
      showPage(target);
      window.scrollTo(0, 0);
    }
  });
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const isDarkMode = localStorage.getItem('darkMode') === 'true';

if (isDarkMode) {
  document.body.classList.add('dark-mode');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkMode', isDark);
  themeToggle.textContent = isDark ? '☀️' : '🌙';
});

// Initialize
showPage('home');
