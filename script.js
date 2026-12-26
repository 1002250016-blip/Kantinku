// Mengambil elemen halaman
const menuBtn = document.querySelector('#menu-btn');
const menu = document.querySelector('#menu');
const cari = document.querySelector('#cari');
const chips = document.querySelectorAll('.chip');
const kartu = document.querySelectorAll('.kartu');
const kosong = document.querySelector('#kosong');
const form = document.querySelector('#form-login');
const pesanLogin = document.querySelector('#pesan-login');

// 1. Buka dan tutup menu
menuBtn.addEventListener('click', () => {
  menu.hidden = !menu.hidden;
  menuBtn.setAttribute('aria-expanded', String(!menu.hidden));
});

// 2. Saring menu berdasarkan kategori dan kata kunci
let kategori = 'semua';

function saring() {
  const kata = cari.value.trim().toLowerCase();
  let tampil = 0;
  kartu.forEach((item) => {
    const cocokKategori = kategori === 'semua' || item.dataset.kategori === kategori;
    const cocokNama = item.querySelector('h3').textContent.toLowerCase().includes(kata);
    item.hidden = !(cocokKategori && cocokNama);
    if (!item.hidden) tampil += 1;
  });
  kosong.hidden = tampil > 0;
}

cari.addEventListener('input', saring);
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    kategori = chip.dataset.kategori;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    saring();
  });
});

// 3. Penghitung keranjang
let jumlah = 0;
let total = 0;

function tampilkanKeranjang() {
  document.querySelector('#jumlah').textContent = jumlah;
  document.querySelector('#total').textContent = 'Rp' + total.toLocaleString('id-ID');
}

document.querySelectorAll('.pesan').forEach((tombol) => {
  tombol.addEventListener('click', () => {
    jumlah += 1;
    total += Number(tombol.closest('.kartu').dataset.harga);
    tampilkanKeranjang();
  });
});

document.querySelector('#kosongkan').addEventListener('click', () => {
  jumlah = 0;
  total = 0;
  tampilkanKeranjang();
});

// 4. Validasi form login (contoh saja, tanpa server)
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = form.elements.email;
  const sandi = form.elements.sandi;
  pesanLogin.classList.remove('sukses');

  if (!email.value || !email.validity.valid) {
    pesanLogin.textContent = 'Isi email dengan format yang benar.';
    email.focus();
  } else if (sandi.value.length < 8) {
    pesanLogin.textContent = 'Kata sandi minimal 8 karakter.';
    sandi.focus();
  } else {
    pesanLogin.classList.add('sukses');
    pesanLogin.textContent = 'Data valid. Ini simulasi login.';
    form.reset();
  }
});
