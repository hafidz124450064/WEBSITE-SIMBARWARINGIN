/**
 * Shared Layout Renderer & Common Interactivity
 * Renders Navbar, Footer (with Kontak & Pengaduan), Floating WhatsApp, and Scroll behaviors.
 */
(function (window, document) {
  'use strict';

  function getActivePage() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    return path.toLowerCase();
  }

  function renderTopbarAndNavbar(data) {
    var headerTarget = document.getElementById('siteHeader');
    if (!headerTarget) return;

    var page = getActivePage();
    var s = data.site;
    var esc = window.SiteStore.escapeHtml;
    var waHref = 'https://wa.me/' + encodeURIComponent(s.whatsappNumber || '6281200000000') + '?text=' + encodeURIComponent('Halo Pemerintah Desa Simbar Waringin, saya ingin bertanya mengenai informasi/layanan desa.');

    var isActive = function (names) {
      return names.indexOf(page) !== -1 ? ' active' : '';
    };

    headerTarget.innerHTML =
      '<a class="skip-link" href="#konten">Lewati ke konten utama</a>' +
      '<div class="topbar">' +
        '<div class="container topbar-inner">' +
          '<span><i class="bi bi-geo-alt-fill"></i> ' + esc(s.namaDesa) + ', ' + esc(s.kecamatan) + ', ' + esc(s.kabupaten) + '</span>' +
          '<div class="topbar-links">' +
            '<span class="d-none d-md-inline"><i class="bi bi-clock"></i> ' + esc(s.jamOperasional) + '</span>' +
            '<a href="admin.html"><i class="bi bi-shield-lock"></i> Admin Desa</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<nav class="navbar navbar-expand-xl site-nav" id="mainNav" aria-label="Navigasi utama">' +
        '<div class="container">' +
          '<a class="brand" href="index.html" aria-label="' + esc(s.namaDesa) + ', Beranda">' +
            '<span class="brand-mark brand-logo"><img src="image/Lambang_Kabupaten_Lampung_Tengah.png" alt="Logo ' + esc(s.namaDesa) + '"></span>' +
            '<span class="brand-copy"><strong>SIMBAR WARINGIN</strong><small>' + esc(s.kecamatan) + ' • ' + esc(s.kabupaten) + '</small></span>' +
          '</a>' +
          '<a class="nav-wa-btn d-xl-none ms-auto" href="' + waHref + '" target="_blank" rel="noopener noreferrer" title="Hubungi WhatsApp Pemerintah Desa" aria-label="Hubungi Pemerintah Desa via WhatsApp">' +
            '<i class="bi bi-whatsapp"></i>' +
          '</a>' +
          '<div class="collapse navbar-collapse" id="navMenu">' +
            '<ul class="navbar-nav ms-auto align-items-xl-center gap-xl-1">' +
              '<li class="nav-item"><a class="nav-link' + isActive(['index.html', '']) + '" href="index.html">Beranda</a></li>' +

              '<li class="nav-item dropdown">' +
                '<a class="nav-link dropdown-toggle' + isActive(['profil.html', 'statistik.html']) + '" href="profil.html" role="button" data-bs-toggle="dropdown" aria-expanded="false">Profil Desa</a>' +
                '<ul class="dropdown-menu">' +
                  '<li><a class="dropdown-item" href="profil.html#sejarah"><i class="bi bi-book"></i> Sejarah Desa</a></li>' +
                  '<li><a class="dropdown-item" href="profil.html#visi-misi"><i class="bi bi-compass"></i> Visi dan Misi</a></li>' +
                  '<li><a class="dropdown-item" href="profil.html#pemerintahan"><i class="bi bi-diagram-3"></i> Pemerintahan Desa</a></li>' +
                  '<li><a class="dropdown-item" href="profil.html#demografi"><i class="bi bi-bar-chart-line"></i> Demografi</a></li>' +
                  '<li><a class="dropdown-item" href="statistik.html"><i class="bi bi-pie-chart-fill"></i> Statistik & Grafik Desa</a></li>' +
                  '<li><hr class="dropdown-divider"></li>' +
                  '<li><a class="dropdown-item" href="profil.html#geografis"><i class="bi bi-map"></i> Geografis & Peta Wilayah</a></li>' +
                '</ul>' +
              '</li>' +

              '<li class="nav-item dropdown">' +
                '<a class="nav-link dropdown-toggle' + isActive(['potensi.html', 'peta-digital.html']) + '" href="potensi.html" role="button" data-bs-toggle="dropdown" aria-expanded="false">Potensi Desa</a>' +
                '<ul class="dropdown-menu">' +
                  '<li><a class="dropdown-item" href="potensi.html?kategori=Pertanian"><i class="bi bi-sunrise"></i> Pertanian & Irigasi</a></li>' +
                  '<li><a class="dropdown-item" href="potensi.html?kategori=Peternakan"><i class="bi bi-egg-fried"></i> Peternakan</a></li>' +
                  '<li><a class="dropdown-item" href="potensi.html?kategori=Ekonomi"><i class="bi bi-shop"></i> Ekonomi Kreatif & Perdagangan</a></li>' +
                  '<li><a class="dropdown-item" href="potensi.html?kategori=Agrowisata"><i class="bi bi-camera"></i> Agrowisata & Wisata Edukasi</a></li>' +
                  '<li><hr class="dropdown-divider"></li>' +
                  '<li><a class="dropdown-item" href="peta-digital.html"><i class="bi bi-map-fill"></i> Peta Digital Potensi Desa</a></li>' +
                  '<li><a class="dropdown-item" href="potensi.html"><i class="bi bi-grid"></i> Semua Potensi Desa</a></li>' +
                '</ul>' +
              '</li>' +

              '<li class="nav-item"><a class="nav-link' + isActive(['umkm.html']) + '" href="umkm.html">UMKM</a></li>' +

              '<li class="nav-item dropdown">' +
                '<a class="nav-link dropdown-toggle' + isActive(['berita.html', 'berita-detail.html']) + '" href="berita.html" role="button" data-bs-toggle="dropdown" aria-expanded="false">Berita</a>' +
                '<ul class="dropdown-menu">' +
                  '<li><a class="dropdown-item" href="berita.html?tab=Berita"><i class="bi bi-newspaper"></i> Berita Desa</a></li>' +
                  '<li><a class="dropdown-item" href="berita.html?tab=Pengumuman"><i class="bi bi-megaphone"></i> Pengumuman</a></li>' +
                  '<li><a class="dropdown-item" href="berita.html?tab=Agenda"><i class="bi bi-calendar-event"></i> Agenda Kegiatan</a></li>' +
                  '<li><a class="dropdown-item" href="berita.html?tab=Galeri"><i class="bi bi-images"></i> Galeri</a></li>' +
                '</ul>' +
              '</li>' +

              '<li class="nav-item"><a class="nav-link' + isActive(['pelayanan.html']) + '" href="pelayanan.html">Pelayanan Publik</a></li>' +

              '<li class="nav-item ms-xl-2 mt-2 mt-xl-0">' +
                '<a class="nav-wa-btn" href="' + waHref + '" target="_blank" rel="noopener noreferrer" title="Hubungi WhatsApp Pemerintah Desa" aria-label="Hubungi Pemerintah Desa via WhatsApp">' +
                  '<i class="bi bi-whatsapp"></i>' +
                '</a>' +
              '</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</nav>';
  }

  function renderFooter(data) {
    var footerTarget = document.getElementById('siteFooter');
    if (!footerTarget) return;

    var page = getActivePage();
    var s = data.site;
    var esc = window.SiteStore.escapeHtml;
    var waHref = 'https://wa.me/' + encodeURIComponent(s.whatsappNumber || '6281200000000');

    footerTarget.innerHTML =
      '<footer class="site-footer" id="kontak-pengaduan">' +
        '<div class="container">' +
          '<div class="row g-4">' +
            '<div class="col-lg-4 col-md-6">' +
              '<a class="brand mb-3" href="index.html">' +
                '<span class="brand-mark brand-logo"><img src="image/Lambang_Kabupaten_Lampung_Tengah.png" alt="Logo ' + esc(s.namaDesa) + '"></span>' +
                '<span class="brand-copy"><strong>SIMBAR WARINGIN</strong><small>' + esc(s.kecamatan) + ', ' + esc(s.kabupaten) + '</small></span>' +
              '</a>' +
              '<p class="small mb-3">Website resmi ' + esc(s.namaDesa) + ', ' + esc(s.kecamatan) + ', ' + esc(s.kabupaten) + ', ' + esc(s.provinsi) + '. Pusat informasi desa, publikasi kegiatan, promosi UMKM lokal, dan pelayanan publik digital.</p>' +
              '<div class="d-flex flex-column gap-2 small">' +
                '<div><i class="bi bi-geo-alt-fill text-warning me-2"></i>' + esc(s.alamatKantor) + '</div>' +
                (s.whatsappDisplay ? '<div><i class="bi bi-whatsapp text-success me-2"></i><a class="text-white" href="' + waHref + '" target="_blank" rel="noopener noreferrer">' + esc(s.whatsappDisplay) + '</a></div>' : '') +
                '<div><i class="bi bi-envelope-fill text-info me-2"></i><a class="text-white" href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></div>' +
                '<div><i class="bi bi-clock-fill text-warning me-2"></i>' + esc(s.jamOperasional) + '</div>' +
              '</div>' +
            '</div>' +

            '<div class="col-lg-2 col-md-6">' +
              '<h3 class="footer-heading">Navigasi</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="index.html">Beranda</a></li>' +
                '<li><a href="profil.html">Profil Desa</a></li>' +
                '<li><a href="statistik.html">Statistik & Grafik</a></li>' +
                '<li><a href="potensi.html">Potensi Desa</a></li>' +
                '<li><a href="peta-digital.html">Peta Digital Desa</a></li>' +
                '<li><a href="umkm.html">Direktori UMKM</a></li>' +
                '<li><a href="berita.html">Berita & Agenda</a></li>' +
                '<li><a href="pelayanan.html">Pelayanan Publik</a></li>' +
              '</ul>' +
            '</div>' +

            '<div class="col-lg-3 col-md-6">' +
              '<h3 class="footer-heading">Kontak & Pengaduan</h3>' +
              '<p class="small mb-3">Sampaikan aspirasi, saran, atau pengaduan layanan langsung kepada Pemerintah Desa.</p>' +
              '<div class="d-grid gap-2">' +
                '<a href="aspirasi.html" class="btn btn-village-lime btn-sm rounded-pill py-2">' +
                  '<i class="bi bi-chat-square-text me-1"></i> Halaman Aspirasi & Pengaduan' +
                '</a>' +
                '<button type="button" class="btn btn-outline-light btn-sm rounded-pill py-2" data-bs-toggle="modal" data-bs-target="#pengaduanModal">' +
                  '<i class="bi bi-send me-1"></i> Kirim Laporan Cepat' +
                '</button>' +
                '<a href="' + waHref + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-sm rounded-pill py-2">' +
                  '<i class="bi bi-whatsapp me-1"></i> Chat WhatsApp Resmi' +
                '</a>' +
                '<a href="admin.html" class="btn btn-link btn-sm text-white-50 text-start px-0 mt-1">' +
                  '<i class="bi bi-gear me-1"></i> Masuk Dashboard Admin' +
                '</a>' +
              '</div>' +
            '</div>' +

            '<div class="col-lg-3 col-md-6">' +
              '<h3 class="footer-heading">Peta Kantor Desa</h3>' +
              '<iframe class="footer-map-frame" title="Peta Lokasi Kantor Desa Simbar Waringin" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="' + esc(s.mapsEmbedUrl) + '"></iframe>' +
              '<a class="small d-inline-block mt-2 text-warning" href="' + esc(s.mapsShareUrl || 'https://maps.app.goo.gl/sG4cm2N4AiKsiK326') + '" target="_blank" rel="noopener noreferrer">' +
                'Buka di Google Maps <i class="bi bi-arrow-up-right"></i>' +
              '</a>' +
            '</div>' +
          '</div>' +

          '<div class="footer-bottom">' +
            '<span>&copy; ' + new Date().getFullYear() + ' Pemerintah ' + esc(s.namaDesa) + ', ' + esc(s.kecamatan) + ', ' + esc(s.kabupaten) + '. Hak Cipta Dilindungi.</span>' +
            '<span>Portal Desa Digital • Mudah dikelola melalui Dashboard Admin</span>' +
          '</div>' +
        '</div>' +
      '</footer>' +

      '<nav class="mobile-tab-bar d-xl-none" aria-label="Navigasi bawah mobile">' +
        '<a href="index.html" class="tab-bar-item' + (page === 'index.html' || page === '' ? ' active' : '') + '"><i class="bi bi-house-door-fill"></i><span>Beranda</span></a>' +
        '<a href="profil.html" class="tab-bar-item' + (page === 'profil.html' || page === 'statistik.html' ? ' active' : '') + '"><i class="bi bi-compass-fill"></i><span>Profil</span></a>' +
        '<a href="umkm.html" class="tab-bar-item' + (page === 'umkm.html' ? ' active' : '') + '"><i class="bi bi-shop"></i><span>UMKM</span></a>' +
        '<a href="pelayanan.html" class="tab-bar-item' + (page === 'pelayanan.html' ? ' active' : '') + '"><i class="bi bi-file-earmark-text-fill"></i><span>Layanan</span></a>' +
        '<button type="button" class="tab-bar-item" data-bs-toggle="offcanvas" data-bs-target="#mobileMoreSheet" aria-controls="mobileMoreSheet"><i class="bi bi-grid-fill"></i><span>Menu</span></button>' +
      '</nav>' +
      '<div class="offcanvas offcanvas-bottom rounded-top-4 d-xl-none" tabindex="-1" id="mobileMoreSheet" aria-labelledby="mobileMoreSheetLabel" style="height:auto;max-height:78vh;">' +
        '<div class="offcanvas-header border-bottom">' +
          '<h5 class="offcanvas-title fw-bold" id="mobileMoreSheetLabel">Menu Desa Simbar Waringin</h5>' +
          '<button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Tutup"></button>' +
        '</div>' +
        '<div class="offcanvas-body pb-4">' +
          '<div class="row g-2">' +
            '<div class="col-6"><a href="potensi.html" class="btn btn-light border w-100 text-start py-2 rounded-3"><i class="bi bi-flower2 text-success me-2"></i>Potensi Desa</a></div>' +
            '<div class="col-6"><a href="peta-digital.html" class="btn btn-light border w-100 text-start py-2 rounded-3"><i class="bi bi-map-fill text-success me-2"></i>Peta Digital</a></div>' +
            '<div class="col-6"><a href="statistik.html" class="btn btn-light border w-100 text-start py-2 rounded-3"><i class="bi bi-pie-chart-fill text-success me-2"></i>Statistik Desa</a></div>' +
            '<div class="col-6"><a href="berita.html" class="btn btn-light border w-100 text-start py-2 rounded-3"><i class="bi bi-newspaper text-success me-2"></i>Berita & Agenda</a></div>' +
            '<div class="col-6"><a href="berita.html?tab=Galeri" class="btn btn-light border w-100 text-start py-2 rounded-3"><i class="bi bi-images text-success me-2"></i>Galeri Desa</a></div>' +
            '<div class="col-6"><a href="aspirasi.html" class="btn btn-light border w-100 text-start py-2 rounded-3"><i class="bi bi-chat-left-dots text-success me-2"></i>Aspirasi Warga</a></div>' +
            '<div class="col-12 mt-2"><a href="admin.html" class="btn btn-village-primary w-100 rounded-pill py-2"><i class="bi bi-shield-lock me-1"></i> Masuk Dashboard Admin</a></div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<button type="button" class="floating-a11y" id="a11yToggleBtn" aria-expanded="false" aria-controls="a11yPanel" title="Pengaturan Aksesibilitas" aria-label="Pengaturan Aksesibilitas">' +
        '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">' +
          '<circle cx="12" cy="4.5" r="2"/>' +
          '<path d="M19 13v-2c-1.54.02-3.09-.75-4.07-1.83l-1.29-1.43c-.17-.19-.38-.34-.61-.45-.01 0-.01-.01-.02-.01H13c-.35-.2-.75-.3-1.19-.26C10.76 7.11 10 8.04 10 9.09V15c0 1.1.9 2 2 2h5v5h2v-5.5c0-1.1-.9-2-2-2h-3v-3.45c1.29 1.07 3.25 1.94 5 1.95zm-6.17 5c-.41 1.16-1.52 2-2.83 2-1.66 0-3-1.34-3-3 0-1.31.84-2.41 2-2.83V12.1c-2.28.46-4 2.48-4 4.9 0 2.76 2.24 5 5 5 2.42 0 4.44-1.72 4.9-4h-2.07z"/>' +
        '</svg>' +
      '</button>' +
      '<a class="floating-wa" href="' + waHref + '" target="_blank" rel="noopener noreferrer" title="Hubungi WhatsApp Pemerintah Desa" aria-label="Hubungi WhatsApp Pemerintah Desa">' +
        '<i class="bi bi-whatsapp"></i>' +
      '</a>' +
      '<button class="back-to-top" id="backToTop" type="button" aria-label="Kembali ke atas"><i class="bi bi-arrow-up"></i></button>' +

      '<!-- Panel Pengaturan Aksesibilitas -->' +
      '<div class="a11y-panel d-none" id="a11yPanel" role="dialog" aria-label="Pengaturan Aksesibilitas">' +
        '<div class="d-flex justify-content-between align-items-center pb-2 mb-3 border-bottom">' +
          '<strong class="small"><i class="bi bi-universal-access-circle text-success me-1"></i> Pengaturan Aksesibilitas</strong>' +
          '<button type="button" class="btn-close btn-sm" id="a11yCloseBtn" aria-label="Tutup panel aksesibilitas"></button>' +
        '</div>' +
        '<div class="mb-3">' +
          '<div class="small fw-semibold mb-1">Ukuran Teks</div>' +
          '<div class="btn-group w-100 btn-group-sm" role="group" aria-label="Ukuran teks">' +
            '<button type="button" class="btn btn-outline-success" data-a11y-size="normal">Normal</button>' +
            '<button type="button" class="btn btn-outline-success" data-a11y-size="lg">Besar</button>' +
            '<button type="button" class="btn btn-outline-success" data-a11y-size="xl">Sangat Besar</button>' +
          '</div>' +
        '</div>' +
        '<div class="mb-3">' +
          '<div class="small fw-semibold mb-1">Kontras Tampilan</div>' +
          '<div class="d-grid gap-2">' +
            '<button type="button" class="btn btn-sm btn-outline-dark text-start" id="a11yContrastBtn"><i class="bi bi-circle-half me-2"></i>Mode Kontras Tinggi</button>' +
            '<button type="button" class="btn btn-sm btn-outline-dark text-start" id="a11yGrayBtn"><i class="bi bi-eye me-2"></i>Mode Skala Abu-abu</button>' +
          '</div>' +
        '</div>' +
        '<div class="mb-3">' +
          '<div class="small fw-semibold mb-1">Kemudahan Navigasi & Baca</div>' +
          '<div class="d-grid gap-2">' +
            '<button type="button" class="btn btn-sm btn-outline-dark text-start" id="a11yLinksBtn"><i class="bi bi-link-45deg me-2"></i>Sorot & Garis Bawahi Tautan</button>' +
            '<button type="button" class="btn btn-sm btn-outline-dark text-start" id="a11ySpaceBtn"><i class="bi bi-text-paragraph me-2"></i>Spasi Teks Lebih Lebar</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-sm btn-light w-100 border rounded-pill" id="a11yResetBtn"><i class="bi bi-arrow-counterclockwise me-1"></i> Reset ke Standar</button>' +
      '</div>' +

      '<!-- Modal Pengaduan & Aspirasi Warga -->' +
      '<div class="modal fade" id="pengaduanModal" tabindex="-1" aria-labelledby="pengaduanModalLabel" aria-hidden="true">' +
        '<div class="modal-dialog modal-dialog-centered">' +
          '<div class="modal-content border-0 shadow-lg">' +
            '<div class="modal-header bg-success text-white">' +
              '<h5 class="modal-title text-white fw-bold" id="pengaduanModalLabel"><i class="bi bi-chat-left-dots me-2"></i>Kontak & Pengaduan Warga</h5>' +
              '<button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Tutup"></button>' +
            '</div>' +
            '<form id="globalPengaduanForm">' +
              '<div class="modal-body p-4">' +
                '<p class="small text-muted mb-3">Sampaikan masukan, keluhan fasilitas, atau pertanyaan layanan. Pesan akan tersimpan di sistem dan dapat ditinjau oleh admin desa.</p>' +
                '<div class="mb-3">' +
                  '<label class="form-label fw-semibold" for="aduNama">Nama Lengkap</label>' +
                  '<input type="text" class="form-control" id="aduNama" required placeholder="Masukkan nama Anda">' +
                '</div>' +
                '<div class="mb-3">' +
                  '<label class="form-label fw-semibold" for="aduTopik">Kategori / Topik</label>' +
                  '<select class="form-select" id="aduTopik" required>' +
                    '<option value="">Pilih topik...</option>' +
                    '<option value="Pelayanan">Pelayanan Administrasi</option>' +
                    '<option value="Infrastruktur">Infrastruktur & Lingkungan</option>' +
                    '<option value="UMKM & Ekonomi">UMKM & Ekonomi</option>' +
                    '<option value="Saran Lainnya">Saran & Aspirasi Lainnya</option>' +
                  '</select>' +
                '</div>' +
                '<div class="mb-3">' +
                  '<label class="form-label fw-semibold" for="aduPesan">Isi Pengaduan / Aspirasi</label>' +
                  '<textarea class="form-control" id="aduPesan" rows="4" required placeholder="Tuliskan pesan Anda secara jelas..."></textarea>' +
                '</div>' +
                '<div id="aduStatus" class="small"></div>' +
              '</div>' +
              '<div class="modal-footer border-0 pt-0 px-4 pb-4">' +
                '<button type="button" class="btn btn-light rounded-pill px-3" data-bs-dismiss="modal">Batal</button>' +
                '<button type="submit" class="btn btn-village-primary rounded-pill px-4">Kirim Pengaduan</button>' +
              '</div>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function bindGlobalEvents() {
    var nav = document.getElementById('mainNav');
    var topBtn = document.getElementById('backToTop');

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (nav) nav.classList.toggle('scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('show', y > 360);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var aduForm = document.getElementById('globalPengaduanForm');
    if (aduForm) {
      aduForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nama = document.getElementById('aduNama').value.trim();
        var topik = document.getElementById('aduTopik').value;
        var pesan = document.getElementById('aduPesan').value.trim();
        var statusEl = document.getElementById('aduStatus');
        if (!nama || !topik || !pesan) return;

        var data = window.SiteStore.getData();
        var today = new Date().toISOString().slice(0, 10);
        var kode = 'ADU-' + Math.floor(1000 + Math.random() * 9000);
        data.pengaduan.unshift({
          id: kode,
          jenis: 'Aspirasi / Pengaduan',
          nama: nama,
          kontak: '-',
          lokasi: 'Desa Simbar Waringin',
          topik: topik,
          pesan: pesan,
          tanggal: today,
          status: 'Diterima',
          tanggapan: ''
        });
        window.SiteStore.saveData(data);
        statusEl.innerHTML = '<div class="alert alert-success py-2 mb-0"><i class="bi bi-check-circle me-1"></i> Laporan tersimpan dengan kode <strong>' + kode + '</strong>. <a href="aspirasi.html" class="fw-bold text-decoration-underline">Lacak status di sini</a>.</div>';
        aduForm.reset();
      });
    }
  }

  function initAccessibility() {
    var KEY = 'simbar_waringin_a11y_v1';
    var prefs = { size: 'normal', contrast: false, gray: false, links: false, spacing: false };
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved) prefs = Object.assign(prefs, saved);
    } catch (e) {}

    var root = document.documentElement;
    var panel = document.getElementById('a11yPanel');
    var toggleBtn = document.getElementById('a11yToggleBtn');
    var closeBtn = document.getElementById('a11yCloseBtn');

    function apply() {
      root.classList.remove('a11y-text-lg', 'a11y-text-xl', 'a11y-high-contrast', 'a11y-grayscale', 'a11y-highlight-links', 'a11y-wide-spacing');
      if (prefs.size === 'lg') root.classList.add('a11y-text-lg');
      if (prefs.size === 'xl') root.classList.add('a11y-text-xl');
      if (prefs.contrast) root.classList.add('a11y-high-contrast');
      if (prefs.gray) root.classList.add('a11y-grayscale');
      if (prefs.links) root.classList.add('a11y-highlight-links');
      if (prefs.spacing) root.classList.add('a11y-wide-spacing');

      document.querySelectorAll('[data-a11y-size]').forEach(function (b) {
        var active = b.getAttribute('data-a11y-size') === prefs.size;
        b.classList.toggle('btn-success', active);
        b.classList.toggle('btn-outline-success', !active);
      });

      var mapBtn = [
        ['a11yContrastBtn', prefs.contrast],
        ['a11yGrayBtn', prefs.gray],
        ['a11yLinksBtn', prefs.links],
        ['a11ySpaceBtn', prefs.spacing]
      ];
      mapBtn.forEach(function (pair) {
        var btn = document.getElementById(pair[0]);
        if (!btn) return;
        btn.classList.toggle('btn-dark', pair[1]);
        btn.classList.toggle('btn-outline-dark', !pair[1]);
      });

      try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {}
    }

    if (toggleBtn && panel) {
      toggleBtn.addEventListener('click', function () {
        var hidden = panel.classList.toggle('d-none');
        toggleBtn.setAttribute('aria-expanded', String(!hidden));
      });
    }
    if (closeBtn && panel) {
      closeBtn.addEventListener('click', function () {
        panel.classList.add('d-none');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
      });
    }

    document.querySelectorAll('[data-a11y-size]').forEach(function (b) {
      b.addEventListener('click', function () {
        prefs.size = b.getAttribute('data-a11y-size');
        apply();
      });
    });

    var bindToggle = function (id, key) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('click', function () {
        prefs[key] = !prefs[key];
        apply();
      });
    };
    bindToggle('a11yContrastBtn', 'contrast');
    bindToggle('a11yGrayBtn', 'gray');
    bindToggle('a11yLinksBtn', 'links');
    bindToggle('a11ySpaceBtn', 'spacing');

    var resetBtn = document.getElementById('a11yResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        prefs = { size: 'normal', contrast: false, gray: false, links: false, spacing: false };
        apply();
      });
    }

    apply();
  }

  function initMotionCards() {
    var targets = document.querySelectorAll('.village-card, .stat-card, .product-card');
    if (!targets.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var M = window.Motion;
    if (M && typeof M.animate === 'function' && typeof M.inView === 'function') {
      targets.forEach(function (el, idx) {
        el.style.transition = 'box-shadow 0.22s ease, border-color 0.22s ease';
        var rect = el.getBoundingClientRect();
        if (rect.top >= window.innerHeight * 0.95) {
          el.style.opacity = '0';
          M.inView(el, function () {
            M.animate(
              el,
              { opacity: [0, 1], y: [24, 0], scale: [0.97, 1] },
              { duration: 0.55, delay: Math.min((idx % 4) * 0.07, 0.25), easing: [0.22, 1, 0.36, 1] }
            );
          }, { amount: 0.12 });
        }

        el.addEventListener('mouseenter', function () {
          M.animate(el, { y: -6, scale: 1.015 }, { duration: 0.22, easing: 'ease-out' });
        });
        el.addEventListener('mouseleave', function () {
          M.animate(el, { y: 0, scale: 1 }, { duration: 0.22, easing: 'ease-out' });
        });
      });
      return;
    }

    // Fallback if Motion CDN is offline
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

      targets.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) el.classList.add('is-visible');
        else {
          el.classList.add('reveal-item');
          observer.observe(el);
        }
      });
    }
  }

  function initGsapLetterHeadings() {
    if (!window.gsap || !window.ScrollTrigger) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    window.gsap.registerPlugin(window.ScrollTrigger);

    var headings = document.querySelectorAll('main h1, main section h2, .page-banner h1');
    headings.forEach(function (h) {
      if (h.dataset.gsapSplit === '1') return;
      h.dataset.gsapSplit = '1';

      // Split text nodes into word spans + per-letter spans while preserving child tags like <em> or <br>
      function splitNode(node) {
        if (node.nodeType === 3) {
          var text = node.nodeValue;
          if (!text || !text.trim()) return;
          var frag = document.createDocumentFragment();
          var tokens = text.split(/(\s+)/);
          tokens.forEach(function (tok) {
            if (!tok) return;
            if (/^\s+$/.test(tok)) {
              frag.appendChild(document.createTextNode(tok));
            } else {
              var wordSpan = document.createElement('span');
              wordSpan.className = 'char-word';
              for (var i = 0; i < tok.length; i++) {
                var ch = document.createElement('span');
                ch.className = 'char-reveal';
                ch.textContent = tok[i];
                wordSpan.appendChild(ch);
              }
              frag.appendChild(wordSpan);
            }
          });
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === 1 && node.tagName !== 'SCRIPT' && node.tagName !== 'STYLE') {
          Array.prototype.slice.call(node.childNodes).forEach(splitNode);
        }
      }

      Array.prototype.slice.call(h.childNodes).forEach(splitNode);
      var chars = h.querySelectorAll('.char-reveal');
      if (!chars.length) return;

      window.gsap.from(chars, {
        opacity: 0,
        duration: 0.02,
        stagger: 0.09,
        ease: 'none',
        clearProps: 'opacity',
        onStart: function () {
          h.classList.add('typing-cursor-active');
        },
        onComplete: function () {
          h.classList.remove('typing-cursor-active');
        },
        scrollTrigger: {
          trigger: h,
          start: 'top 82%',
          once: true
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.SiteStore) return;
    var data = window.SiteStore.getData();
    renderTopbarAndNavbar(data);
    renderFooter(data);
    bindGlobalEvents();
    initAccessibility();
    setTimeout(initMotionCards, 60);
    setTimeout(initGsapLetterHeadings, 80);
  });
})(window, document);
