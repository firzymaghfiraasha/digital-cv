/* =========================================================
   SCRIPT.JS - Fitur interaktif My Digital CV
   1 Menu mobile | 2 Mode gelap | 3 Efek mengetik | 4 Scroll (progres, menu aktif, tombol atas)
   5 Skills (bar & tab) | 6 Angka naik | 7 Portfolio (filter & pop-up) | 8 Form kontak | 9 Salin email
   ========================================================= */

/* Fungsi bantu: menampilkan pesan kecil di bawah layar */
const toast = document.querySelector('#toast');
function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ---------- 1. MENU MOBILE ---------- */
const navMenu = document.querySelector('#nav-menu');
document.querySelector('#menu-btn').addEventListener('click', () => navMenu.classList.toggle('open'));
navMenu.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => navMenu.classList.remove('open')) // menu menutup setelah dipilih
);

/* ---------- 2. MODE GELAP / TERANG ---------- */
const themeBtn = document.querySelector('#theme-btn');
function setTheme(mode) {
  document.documentElement.dataset.theme = mode;          // mengubah atribut data-theme di <html>
  themeBtn.textContent = mode === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', mode);                    // pilihan diingat saat halaman dibuka lagi
}
setTheme(localStorage.getItem('theme') || 'light');
themeBtn.addEventListener('click', () =>
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')
);

/* ---------- 3. EFEK MENGETIK DI HOME ---------- */
const roles = ['Mahasiswa Teknologi Informasi', 'Pengembang Aplikasi Android', 'Perancang UI/UX'];  // ubah teks di sini
const typingEl = document.querySelector('#typing');
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const word = roles[roleIndex];
  typingEl.textContent = word.slice(0, charIndex);
  if (!deleting && charIndex < word.length) { charIndex++; setTimeout(typeLoop, 90); }
  else if (!deleting) { deleting = true; setTimeout(typeLoop, 1400); }          // jeda saat kata selesai
  else if (charIndex > 0) { charIndex--; setTimeout(typeLoop, 45); }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(typeLoop, 300); }
}
typeLoop();

/* ---------- 4. SAAT HALAMAN DI-SCROLL ---------- */
const progress = document.querySelector('#progress');
const toTop = document.querySelector('#to-top');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('#nav-menu a');

function onScroll() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (window.scrollY / maxScroll * 100) + '%';     // garis progres
  toTop.classList.toggle('show', window.scrollY > 400);                // tombol ke atas

  let current = 'home';                                                // cari bagian yang sedang dilihat
  sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 120) current = sec.id; });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', onScroll);
onScroll();
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- 5. SKILLS: BAR & TAB ---------- */
const skillItems = document.querySelectorAll('.skill');
skillItems.forEach(item => item.querySelector('b').textContent = item.dataset.level + '%'); // tulis angka persen

function fillBars() {
  skillItems.forEach(item => item.querySelector('i').style.width = item.dataset.level + '%');
}

document.querySelectorAll('#skills .tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('#skills .tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  skillItems.forEach(item => {
    item.hidden = !(tab.dataset.cat === 'all' || item.dataset.cat === tab.dataset.cat);
  });
}));

/* ---------- 6. ANGKA NAIK DI ABOUT ---------- */
function runCounters() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = Number(el.dataset.target);
    let n = 0;
    const timer = setInterval(() => {
      n++;
      el.textContent = n;
      if (n >= target) clearInterval(timer);
    }, 250);
  });
}

/* Bar skill & angka baru berjalan ketika bagiannya terlihat di layar */
const watcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    if (entry.target.id === 'skills') fillBars();
    if (entry.target.id === 'about') runCounters();
    watcher.unobserve(entry.target);                                   // cukup sekali
  });
}, { threshold: 0.25 });
watcher.observe(document.querySelector('#skills'));
watcher.observe(document.querySelector('#about'));

/* ---------- 7. PORTFOLIO: FILTER & POP-UP ---------- */
const projects = document.querySelectorAll('.project');
document.querySelectorAll('#filter-bar .tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('#filter-bar .tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  projects.forEach(p => { p.hidden = !(tab.dataset.cat === 'all' || p.dataset.cat === tab.dataset.cat); });
}));

const modal = document.querySelector('#modal');
projects.forEach(project => project.querySelector('button').addEventListener('click', () => {
  document.querySelector('#modal-title').textContent = project.querySelector('h3').textContent;
  document.querySelector('#modal-desc').textContent = project.dataset.desc;
  const techBox = document.querySelector('#modal-tech');
  techBox.innerHTML = '';
  project.dataset.tech.split(',').forEach(name => {                    // buat chip untuk tiap teknologi
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = name;
    techBox.appendChild(chip);
  });
  modal.classList.add('open');
}));

function closeModal() { modal.classList.remove('open'); }
document.querySelector('#modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); }); // klik area gelap
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- 8. FORM KONTAK ---------- */
const form = document.querySelector('#contact-form');
const formMsg = document.querySelector('#form-msg');

form.addEventListener('submit', e => {
  e.preventDefault();                                                  // cegah halaman reload
  const nama = form.elements.nama.value.trim();
  const email = form.elements.email.value.trim();
  const pesan = form.elements.pesan.value.trim();

  if (nama === '') { formMsg.textContent = 'Nama wajib diisi.'; return; }
  if (!/^\S+@\S+\.\S+$/.test(email)) { formMsg.textContent = 'Format email belum benar, contoh: nama@email.com.'; return; }
  if (pesan.length < 10) { formMsg.textContent = 'Pesan minimal 10 karakter.'; return; }

  formMsg.textContent = '';
  const subject = encodeURIComponent('Pesan dari ' + nama);
  const body = encodeURIComponent(pesan + '\n\nEmail pengirim: ' + email);
  window.location.href = 'mailto:firzymaghfira@gmail.com?subject=' + subject + '&body=' + body;
  showToast('Membuka aplikasi email Anda...');
  form.reset();
});

/* ---------- 9. SALIN EMAIL & TAHUN FOOTER ---------- */
document.querySelector('#copy-email').addEventListener('click', () => {
  navigator.clipboard.writeText('firzymaghfira@gmail.com')
    .then(() => showToast('Email disalin'))
    .catch(() => showToast('Gagal menyalin, salin manual ya'));
});
document.querySelector('#year').textContent = new Date().getFullYear();
