const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.2 });
const revealElements = Array.from(reveals);
revealElements.forEach((item) => observer.observe(item));

function createHearts(count = 18) {
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = '❤';
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.top = `${Math.random() * 100}vh`;
    heart.style.animationDuration = `${4 + Math.random() * 3}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
  }
}
setInterval(createHearts, 1800);

function createConfetti() {
  for (let i = 0; i < 20; i += 1) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.top = '-20px';
    piece.style.background = ['#ff4d88', '#f7b731', '#ff8cb6', '#ffffff'][Math.floor(Math.random() * 4)];
    piece.style.setProperty('--x', `${(Math.random() - 0.5) * 200}px`);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2600);
  }
}

function createFireworks() {
  for (let i = 0; i < 10; i += 1) {
    const firework = document.createElement('div');
    firework.className = 'firework';
    firework.style.left = `${Math.random() * 100}vw`;
    firework.style.top = `${Math.random() * 100}vh`;
    firework.style.background = ['#ff4d88', '#ffd36f', '#fff'][Math.floor(Math.random() * 3)];
    firework.style.setProperty('--dx', `${Math.cos(i) * 80}px`);
    firework.style.setProperty('--dy', `${Math.sin(i) * 80}px`);
    document.body.appendChild(firework);
    setTimeout(() => firework.remove(), 1200);
  }
}

document.querySelector('.gift-box')?.addEventListener('click', () => {
  document.querySelector('.gift-box').classList.add('open');
  document.querySelector('.surprise-box').classList.add('open');
  createConfetti();
  createFireworks();
  createHearts(40);
});

window.addEventListener('scroll', () => {
  const letters = document.querySelector('.letter');
  if (letters) {
    const rect = letters.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) letters.classList.add('visible');
  }
});
