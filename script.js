/* ======= JS (inti saja) ======= */
const $  = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const links   = $$('.nav-menu a');
const navMenu = $('#navMenu');

// Smooth scroll + tutup menu di HP
links.forEach(link => link.addEventListener('click', e => {
  e.preventDefault();
  $(link.hash).scrollIntoView({ behavior: 'smooth' });
  navMenu.classList.remove('show');
}));

// Hamburger (HP)
$('.menu-toggle').addEventListener('click', () => navMenu.classList.toggle('show'));

// Bantu: jalankan fungsi saat elemen masuk layar
function observe(selector, threshold, fn) {
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) fn(entry.target, io);
  }), { threshold });
  $$(selector).forEach(el => io.observe(el));
}

// Nav aktif mengikuti scroll
observe('section[id]', 0.5, section => links.forEach(link =>
  link.classList.toggle('active', link.hash === '#' + section.id)));

// Tombol kembali ke atas
const keAtas = $('#keAtas');
addEventListener('scroll', () => keAtas.classList.toggle('show', scrollY > 400));
keAtas.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));