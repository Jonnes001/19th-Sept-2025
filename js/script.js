const navToggle = document.querySelector('.nav-toggle');
const navBar = document.querySelector('.nav-bar');
const themeToggle = document.querySelector('.theme-toggle');
const loader = document.querySelector('.loader');
const backToTop = document.querySelector('.back-to-top');

if (navToggle) {
  navToggle.addEventListener('click', () => navBar.classList.toggle('open'));
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

window.addEventListener('load', () => {
  setTimeout(() => loader?.classList.add('hidden'), 800);
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) backToTop.style.display = 'block';
  else backToTop.style.display = 'none';
});

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
