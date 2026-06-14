function toggleNav() {
  const nav = document.getElementById('main-nav');
  const btn = document.getElementById('nav-toggle-btn');
  nav.classList.toggle('collapsed');
  btn.textContent = nav.classList.contains('collapsed') ? '☰ منو' : '✕ بستن';
}

function handleNavOnResize() {
  const nav = document.getElementById('main-nav');
  if (window.innerWidth <= 768) {
    nav.classList.add('collapsed');
    document.getElementById('nav-toggle-btn').style.display = 'flex';
  } else {
    nav.classList.remove('collapsed');
    document.getElementById('nav-toggle-btn').style.display = 'none';
  }
}

handleNavOnResize();
window.addEventListener('resize', handleNavOnResize);

let current = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');

function goSlide(n) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = n;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

setInterval(() => goSlide((current + 1) % slides.length), 5000);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', function () {
    const orig = this.textContent;
    this.textContent = '✓ اضافه شد!';
    this.style.background = 'var(--gold)';
    setTimeout(() => {
      this.textContent = orig;
      this.style.background = '';
    }, 1500);
  });
});
