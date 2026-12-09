const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

const indicatorButtons = document.querySelectorAll('.indicator');
const indicatorName = document.getElementById('indicatorName');
const indicatorInfo = document.getElementById('indicatorInfo');

indicatorButtons.forEach((button) => {
  button.addEventListener('click', () => {
    indicatorButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    indicatorName.textContent = button.dataset.name;
    indicatorInfo.textContent = button.dataset.info;
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
