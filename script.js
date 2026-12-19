// ====================================================
// 1. TYPING EFFECT IN THE HERO
// ====================================================
const roles = [
  'a Web Developer',
  'a Python Developer',
  'an AI/ML Enthusiast',
  'an IT Support Specialist'
];

const typedText = document.getElementById('typedText');
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  typedText.textContent = current.slice(0, charIndex);

  let delay = deleting ? 50 : 100;

  if (!deleting && charIndex === current.length) {
    delay = 1500;
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeLoop, delay);
}
typeLoop();


// ====================================================
// 2. DARK / LIGHT THEME TOGGLE
// ====================================================
const themeToggle = document.getElementById('themeToggle');

if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light');
}
updateThemeIcon();

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  updateThemeIcon();
});

function updateThemeIcon() {
  themeToggle.textContent =
    document.body.classList.contains('light') ? '☀️' : '🌙';
}


// ====================================================
// 3. MOBILE MENU
// ====================================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});


// ====================================================
// 4. AUTO-UPDATE COPYRIGHT YEAR
// ====================================================
document.getElementById('year').textContent = new Date().getFullYear();