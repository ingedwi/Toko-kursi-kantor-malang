// Tiap menu tampil sebagai halaman sendiri
var HALAMAN = {
  beranda: ['beranda', 'tentang', 'produk', 'kenapa', 'faq', 'ajakan'],
  produk: ['produk'],
  portofolio: ['portofolio'],
  artikel: ['artikel'],
  kontak: ['kontak']
};

function tampilkanHalaman() {
  var nama = location.hash.slice(1);
  if (!HALAMAN[nama]) nama = 'beranda';

  document.querySelectorAll('main > section').forEach(function (bagian) {
    bagian.hidden = !HALAMAN[nama].includes(bagian.id);
  });
  document.querySelectorAll('nav a').forEach(function (link) {
    if (link.hash === '#' + nama) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.body.classList.toggle('di-beranda', nama === 'beranda');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('hashchange', tampilkanHalaman);
window.addEventListener('load', tampilkanHalaman);
tampilkanHalaman();

// Header diberi bayangan saat halaman digulir
var header = document.querySelector('.header');
window.addEventListener('scroll', function () {
  header.classList.toggle('tergulir', window.scrollY > 4);
});

// Menu HP
var tombolMenu = document.querySelector('.menu-btn');
var menu = document.getElementById('menu');
function aturMenu(buka) {
  menu.classList.toggle('buka', buka);
  tombolMenu.setAttribute('aria-expanded', buka);
  tombolMenu.textContent = buka ? 'Tutup' : 'Menu';
}
tombolMenu.addEventListener('click', function () { aturMenu(!menu.classList.contains('buka')); });
menu.addEventListener('click', function (e) { if (e.target.closest('a')) aturMenu(false); });

// Peta baru dimuat ketika halaman Kontak terlihat
var peta = document.querySelector('.peta iframe');
function muatPeta() {
  if (location.hash === '#kontak' && !peta.src) peta.src = peta.dataset.src;
}
window.addEventListener('hashchange', muatPeta);
muatPeta();

// Klik produk, portofolio, atau artikel untuk melihat detail
var detail = document.querySelector('.detail');
document.querySelectorAll('.card, .tile').forEach(function (item) {
  var judul = item.querySelector('h3').textContent;
  var tombol = document.createElement('button');
  tombol.type = 'button';
  tombol.className = 'lihat';
  tombol.textContent = 'Lihat detail';
  (item.querySelector('div') || item).appendChild(tombol);

  item.addEventListener('click', function () {
    detail.querySelector('img').src = item.querySelector('img').src;
    detail.querySelector('img').alt = judul;
    detail.querySelector('h3').textContent = judul;
    detail.querySelector('p').textContent = item.querySelector('p').textContent;
    detail.querySelector('a').href = 'https://wa.me/628113301819?text=' +
      encodeURIComponent('Halo Cahaya Mustika, saya ingin bertanya tentang ' + judul + '.');
    // Di Beranda tombol WhatsApp pada produk disembunyikan dulu
    detail.querySelector('a').hidden = !!item.closest('#produk') && !['#produk', '#portofolio', '#artikel'].includes(location.hash);
    detail.showModal();
  });
});
detail.querySelector('.tutup').addEventListener('click', function () { detail.close(); });
detail.addEventListener('click', function (e) { if (e.target === detail) detail.close(); });

// Salin nomor WhatsApp
var salin = document.querySelector('.salin');
salin.addEventListener('click', function () {
  var nomor = salin.dataset.salin;
  var gagal = function () { salin.textContent = 'Salin manual: ' + nomor; };
  if (!navigator.clipboard) return gagal();
  navigator.clipboard.writeText(nomor).then(function () {
    salin.textContent = 'Nomor tersalin';
    setTimeout(function () { salin.textContent = 'Salin nomor WhatsApp'; }, 2000);
  }, gagal);
});

// Slide otomatis di hero beranda
(function () {
  var jalur = document.querySelector('.slides');
  var titik = document.querySelectorAll('.titik');
  var jeda = document.querySelector('.jeda');
  var kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var aktif = 0;
  var dijeda = kurangiGerak;
  var waktu;

  function tampil(n) {
    aktif = (n + titik.length) % titik.length;
    jalur.style.transform = 'translateX(-' + aktif * 100 + '%)';
    titik.forEach(function (t, i) {
      if (i === aktif) t.setAttribute('aria-current', 'true');
      else t.removeAttribute('aria-current');
    });
  }
  // Ganti gambar tiap 5 detik
  function mulai() {
    clearInterval(waktu);
    if (!dijeda) waktu = setInterval(function () { tampil(aktif + 1); }, 5000);
  }
  titik.forEach(function (t, i) {
    t.addEventListener('click', function () { tampil(i); mulai(); });
  });
  jeda.addEventListener('click', function () {
    dijeda = !dijeda;
    jeda.textContent = dijeda ? '▶' : '❚❚';
    jeda.setAttribute('aria-label', dijeda ? 'Putar slide otomatis' : 'Jeda slide otomatis');
    mulai();
  });
  mulai();
})();

// Saring produk menurut kategori
document.querySelectorAll('.kategori button').forEach(function (tombol) {
  tombol.addEventListener('click', function () {
    var kat = tombol.dataset.kat;
    document.querySelectorAll('.kategori button').forEach(function (b) {
      b.setAttribute('aria-pressed', b === tombol);
    });
    document.querySelectorAll('#produk [data-kategori]').forEach(function (item) {
      item.hidden = kat !== 'semua' && !item.dataset.kategori.split(' ').includes(kat);
    });
  });
});
