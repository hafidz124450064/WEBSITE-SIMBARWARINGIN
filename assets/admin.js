/**
 * Dashboard Admin Controller (Full CRUD backed by SiteStore / localStorage)
 */
(function (window, document) {
  'use strict';

  var SESSION_KEY = 'simbar_waringin_admin_session';
  var currentPanel = 'ringkasan';
  var modalInstance = null;
  var activeModalHandler = null;

  function esc(v) {
    return window.SiteStore.escapeHtml(v);
  }

  function getSession() {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setSession(user) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function showToast(msg, type) {
    var area = document.getElementById('adminToastArea');
    if (!area) return;
    area.innerHTML =
      '<div class="alert alert-' + (type || 'success') + ' alert-dismissible fade show shadow-sm" role="alert">' +
        '<i class="bi bi-check-circle-fill me-2"></i>' + esc(msg) +
        '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Tutup"></button>' +
      '</div>';
  }

  function openModal(title, bodyHtml, onSubmit) {
    document.getElementById('adminModalTitle').textContent = title;
    document.getElementById('adminModalBody').innerHTML = bodyHtml;
    activeModalHandler = onSubmit;
    if (!modalInstance) {
      modalInstance = new bootstrap.Modal(document.getElementById('adminModal'));
    }
    modalInstance.show();
  }

  function closeModal() {
    if (modalInstance) modalInstance.hide();
  }

  function renderPanel(panel) {
    currentPanel = panel;
    document.querySelectorAll('#adminSidebarNav .admin-nav-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-panel') === panel);
    });

    var titles = {
      ringkasan: 'Ringkasan Dashboard',
      landing: 'Kelola Beranda & Landing Page (index.html)',
      berita: 'Manajemen Berita, Pengumuman & Agenda',
      profil: 'Manajemen Profil & Identitas Desa',
      potensi: 'Manajemen Potensi Desa',
      peta: 'Manajemen Peta Digital Lokasi Desa',
      umkm: 'Manajemen UMKM & Produk Lokal',
      galeri: 'Manajemen Galeri Foto & Video',
      pelayanan: 'Manajemen Pelayanan Publik & Surat Online',
      aspirasi: 'Manajemen Aspirasi & Pengaduan Masyarakat',
      pengguna: 'Manajemen Pengguna & Hak Akses'
    };
    document.getElementById('adminPanelTitle').textContent = titles[panel] || 'Dashboard';

    var data = window.SiteStore.getData();
    updateNotifBadge(data);
    var body = document.getElementById('adminPanelBody');

    if (panel === 'ringkasan') renderRingkasan(body, data);
    else if (panel === 'landing') renderLanding(body, data);
    else if (panel === 'berita') renderBerita(body, data);
    else if (panel === 'profil') renderProfil(body, data);
    else if (panel === 'potensi') renderPotensi(body, data);
    else if (panel === 'peta') renderPeta(body, data);
    else if (panel === 'umkm') renderUmkm(body, data);
    else if (panel === 'galeri') renderGaleri(body, data);
    else if (panel === 'pelayanan') renderPelayanan(body, data);
    else if (panel === 'aspirasi') renderAspirasi(body, data);
    else if (panel === 'pengguna') renderPengguna(body, data);

    if (window.Motion && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.admin-kpi-card, .admin-glass-card').forEach(function (card, idx) {
        window.Motion.animate(card, { opacity: [0, 1], y: [14, 0] }, { duration: 0.35, delay: Math.min(idx * 0.04, 0.2) });
        card.addEventListener('mouseenter', function () {
          if (card.classList.contains('admin-kpi-card')) window.Motion.animate(card, { y: -4 }, { duration: 0.18 });
        });
        card.addEventListener('mouseleave', function () {
          if (card.classList.contains('admin-kpi-card')) window.Motion.animate(card, { y: 0 }, { duration: 0.18 });
        });
      });
    }
  }

  function updateNotifBadge(data) {
    var badge = document.getElementById('adminNotifCount');
    if (!badge) return;
    var pendingSurat = (data.pengajuanSurat || []).filter(function (x) { return x.status !== 'Selesai'; }).length;
    var pendingAdu = (data.pengaduan || []).filter(function (x) { return x.status !== 'Selesai'; }).length;
    badge.textContent = pendingSurat + pendingAdu;
  }

  /* ---------- 1. RINGKASAN ---------- */
  function renderRingkasan(el, data) {
    var cards = [
      { label: 'Berita & Agenda', val: data.berita.length + data.agenda.length, sub: data.berita.length + ' Berita • ' + data.agenda.length + ' Agenda', icon: 'bi-newspaper', grad: 'linear-gradient(135deg,#154734,#257354)', panel: 'berita' },
      { label: 'UMKM Terdaftar', val: data.umkm.length, sub: 'Katalog produk lokal', icon: 'bi-shop', grad: 'linear-gradient(135deg,#0d9488,#14b8a6)', panel: 'umkm' },
      { label: 'Pengajuan Surat', val: data.pengajuanSurat.length, sub: 'Layanan administrasi online', icon: 'bi-file-earmark-check', grad: 'linear-gradient(135deg,#4f46e5,#7c3aed)', panel: 'pelayanan' },
      { label: 'Aspirasi & Laporan', val: (data.pengaduan || []).length, sub: 'Kritik, saran & aduan', icon: 'bi-chat-left-dots', grad: 'linear-gradient(135deg,#d97706,#f59e0b)', panel: 'aspirasi' }
    ];

    el.innerHTML =
      '<div class="row g-3 mb-4">' +
        cards.map(function (c) {
          return '<div class="col-sm-6 col-xl-3">' +
            '<div class="admin-kpi-card" data-jump="' + c.panel + '">' +
              '<div class="d-flex justify-content-between align-items-start mb-3">' +
                '<span class="admin-kpi-icon" style="background:' + c.grad + '"><i class="bi ' + c.icon + '"></i></span>' +
                '<span class="badge bg-success-subtle text-success rounded-pill small">Kelola <i class="bi bi-arrow-up-right"></i></span>' +
              '</div>' +
              '<small class="text-muted fw-semibold d-block">' + esc(c.label) + '</small>' +
              '<div class="h3 fw-bold mb-1">' + c.val + '</div>' +
              '<small class="text-muted">' + esc(c.sub) + '</small>' +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>' +

      '<div class="row g-4 mb-4">' +
        '<div class="col-lg-7">' +
          '<div class="admin-glass-card h-100">' +
            '<div class="d-flex justify-content-between align-items-center mb-3">' +
              '<div><h2 class="h6 fw-bold mb-0">Statistik Kelompok Usia Penduduk</h2><small class="text-muted">Ringkasan data visualisasi desa</small></div>' +
              '<a href="statistik.html" target="_blank" class="btn btn-sm btn-outline-success rounded-pill px-3">Lihat Halaman Statistik</a>' +
            '</div>' +
            '<div style="height:240px;"><canvas id="adminChartAge"></canvas></div>' +
          '</div>' +
        '</div>' +
        '<div class="col-lg-5">' +
          '<div class="admin-glass-card h-100">' +
            '<div class="d-flex justify-content-between align-items-center mb-3">' +
              '<div><h2 class="h6 fw-bold mb-0">Ringkasan Konten & Layanan</h2><small class="text-muted">Proporsi modul aktif</small></div>' +
              '<button type="button" class="btn btn-sm btn-village-primary rounded-pill px-3" data-jump="landing"><i class="bi bi-window-desktop me-1"></i> Kelola Beranda</button>' +
            '</div>' +
            '<div style="height:240px;"><canvas id="adminChartModules"></canvas></div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="admin-glass-card">' +
        '<h2 class="h6 fw-bold mb-2">Cadangan & Pemulihan Data Website</h2>' +
        '<p class="small text-muted mb-3">Ekspor seluruh data website ke file JSON untuk cadangan, impor dari file cadangan, atau kembalikan ke data awal.</p>' +
        '<div class="d-flex flex-wrap gap-2">' +
          '<button type="button" class="btn btn-sm btn-success rounded-pill px-3" id="exportJsonBtn"><i class="bi bi-download me-1"></i> Ekspor Data JSON</button>' +
          '<label class="btn btn-sm btn-outline-success rounded-pill px-3 mb-0" style="cursor:pointer"><i class="bi bi-upload me-1"></i> Impor Data JSON <input type="file" id="importJsonInput" accept="application/json" hidden></label>' +
          '<button type="button" class="btn btn-sm btn-outline-danger rounded-pill px-3" id="resetDefaultBtn"><i class="bi bi-arrow-counterclockwise me-1"></i> Reset ke Data Default</button>' +
        '</div>' +
      '</div>';

    if (window.Chart) {
      var visAge = (data.profil && data.profil.visualisasi && data.profil.visualisasi.kelompokUsia) || [];
      new window.Chart(document.getElementById('adminChartAge'), {
        type: 'bar',
        data: {
          labels: visAge.map(function (x) { return x.label; }),
          datasets: [{ label: 'Jiwa', data: visAge.map(function (x) { return x.nilai; }), backgroundColor: '#257354', borderRadius: 8 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
      });

      new window.Chart(document.getElementById('adminChartModules'), {
        type: 'doughnut',
        data: {
          labels: ['Potensi', 'UMKM', 'Peta Lokasi', 'Berita', 'Layanan'],
          datasets: [{
            data: [data.potensi.length, data.umkm.length, (data.petaLokasi || []).length, data.berita.length, data.layanan.length],
            backgroundColor: ['#154734', '#16a34a', '#4f46e5', '#d97706', '#0d9488'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } } }
      });
    }

    el.querySelectorAll('[data-jump]').forEach(function (card) {
      card.addEventListener('click', function () {
        renderPanel(card.getAttribute('data-jump'));
      });
    });

    document.getElementById('exportJsonBtn').addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(window.SiteStore.getData(), null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'backup-simbar-waringin-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('importJsonInput').addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(reader.result);
          window.SiteStore.saveData(parsed);
          showToast('Data JSON berhasil diimpor.');
          renderPanel('ringkasan');
        } catch (err) {
          showToast('File JSON tidak valid.', 'danger');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('resetDefaultBtn').addEventListener('click', function () {
      if (confirm('Kembalikan seluruh konten ke data contoh awal?')) {
        window.SiteStore.resetData();
        showToast('Data dikembalikan ke pengaturan awal.', 'warning');
        renderPanel('ringkasan');
      }
    });
  }

  /* ---------- 1B. KELOLA LANDING PAGE (index.html) ---------- */
  function renderLanding(el, data) {
    var s = data.site;
    var sam = data.sambutan;
    var lnd = data.landing || {};

    el.innerHTML =
      '<form id="landingManagerForm" class="d-flex flex-column gap-4">' +
        '<div class="admin-glass-card">' +
          '<div class="d-flex justify-content-between align-items-center mb-3">' +
            '<div><h2 class="h5 fw-bold mb-0">Hero Section (Beranda Atas)</h2><small class="text-muted">Mengatur judul utama, tagline, deskripsi, dan gambar latar belakang di index.html.</small></div>' +
            '<a href="index.html" target="_blank" class="btn btn-sm btn-outline-success rounded-pill px-3"><i class="bi bi-eye me-1"></i> Pratinjau Beranda</a>' +
          '</div>' +
          '<div class="row g-3">' +
            '<div class="col-md-4"><label class="form-label fw-semibold">Label Atas Hero</label><input class="form-control" name="heroEyebrow" value="' + esc(lnd.heroEyebrow || 'PORTAL RESMI PEMERINTAH DESA') + '"></div>' +
            '<div class="col-md-4"><label class="form-label fw-semibold">Nama Desa</label><input class="form-control" name="namaDesa" value="' + esc(s.namaDesa) + '"></div>' +
            '<div class="col-md-4"><label class="form-label fw-semibold">Tagline Hero</label><input class="form-control" name="tagline" value="' + esc(s.tagline) + '"></div>' +
            '<div class="col-12"><label class="form-label fw-semibold">Subjudul / Deskripsi Hero</label><textarea class="form-control" name="heroSubtitle" rows="2">' + esc(s.heroSubtitle) + '</textarea></div>' +
            '<div class="col-md-8"><label class="form-label fw-semibold">URL Gambar Latar Hero</label><input class="form-control" name="heroImage" id="lndHeroImgInput" value="' + esc(s.heroImage) + '"></div>' +
            '<div class="col-md-4"><label class="form-label fw-semibold">Pratinjau Gambar</label><img id="lndHeroImgPreview" src="' + esc(s.heroImage) + '" class="w-100 rounded-3 object-fit-cover border" style="height:76px;"></div>' +
          '</div>' +
        '</div>' +

        '<div class="admin-glass-card">' +
          '<h2 class="h5 fw-bold mb-3">Sambutan Kepala Desa</h2>' +
          '<div class="row g-3">' +
            '<div class="col-md-4"><label class="form-label fw-semibold">Nama Kepala Desa</label><input class="form-control" name="namaKades" value="' + esc(sam.namaKades) + '"></div>' +
            '<div class="col-md-4"><label class="form-label fw-semibold">Jabatan</label><input class="form-control" name="jabatan" value="' + esc(sam.jabatan) + '"></div>' +
            '<div class="col-md-4"><label class="form-label fw-semibold">URL Foto Kepala Desa</label><input class="form-control" name="fotoKades" value="' + esc(sam.foto) + '"></div>' +
            '<div class="col-12"><label class="form-label fw-semibold">Kutipan Sambutan</label><input class="form-control" name="kutipan" value="' + esc(sam.kutipan) + '"></div>' +
            '<div class="col-12"><label class="form-label fw-semibold">Isi Sambutan Lengkap</label><textarea class="form-control" name="isiSambutan" rows="3">' + esc(sam.isi) + '</textarea></div>' +
          '</div>' +
        '</div>' +

        '<div class="admin-glass-card">' +
          '<h2 class="h5 fw-bold mb-3">Tampilan & Judul Bagian Landing Page</h2>' +
          '<div class="row g-3 mb-3">' +
            '<div class="col-md-6"><label class="form-label fw-semibold">Judul Bagian Layanan Publik</label><input class="form-control" name="layananTitle" value="' + esc(lnd.layananTitle || 'Layanan Administrasi Warga') + '"></div>' +
            '<div class="col-md-6"><label class="form-label fw-semibold">Judul Bagian Potensi Desa</label><input class="form-control" name="potensiTitle" value="' + esc(lnd.potensiTitle || 'Sumber Daya & Potensi Unggulan') + '"></div>' +
            '<div class="col-md-6"><label class="form-label fw-semibold">Judul Bagian UMKM</label><input class="form-control" name="umkmTitle" value="' + esc(lnd.umkmTitle || 'Direktori Usaha Masyarakat') + '"></div>' +
            '<div class="col-md-6"><label class="form-label fw-semibold">Judul Bagian Berita</label><input class="form-control" name="beritaTitle" value="' + esc(lnd.beritaTitle || 'Berita & Pengumuman') + '"></div>' +
          '</div>' +
          '<div class="row g-2 small">' +
            '<div class="col-sm-4 col-md-2"><div class="form-check form-switch"><input class="form-check-input" type="checkbox" name="showSambutan" id="swSam"' + (lnd.showSambutan !== false ? ' checked' : '') + '><label class="form-check-label" for="swSam">Sambutan</label></div></div>' +
            '<div class="col-sm-4 col-md-2"><div class="form-check form-switch"><input class="form-check-input" type="checkbox" name="showStats" id="swSta"' + (lnd.showStats !== false ? ' checked' : '') + '><label class="form-check-label" for="swSta">Statistik</label></div></div>' +
            '<div class="col-sm-4 col-md-2"><div class="form-check form-switch"><input class="form-check-input" type="checkbox" name="showLayanan" id="swLay"' + (lnd.showLayanan !== false ? ' checked' : '') + '><label class="form-check-label" for="swLay">Layanan</label></div></div>' +
            '<div class="col-sm-4 col-md-2"><div class="form-check form-switch"><input class="form-check-input" type="checkbox" name="showPotensi" id="swPot"' + (lnd.showPotensi !== false ? ' checked' : '') + '><label class="form-check-label" for="swPot">Potensi</label></div></div>' +
            '<div class="col-sm-4 col-md-2"><div class="form-check form-switch"><input class="form-check-input" type="checkbox" name="showUmkm" id="swUmk"' + (lnd.showUmkm !== false ? ' checked' : '') + '><label class="form-check-label" for="swUmk">UMKM</label></div></div>' +
            '<div class="col-sm-4 col-md-2"><div class="form-check form-switch"><input class="form-check-input" type="checkbox" name="showBerita" id="swBrt"' + (lnd.showBerita !== false ? ' checked' : '') + '><label class="form-check-label" for="swBrt">Berita & Agenda</label></div></div>' +
          '</div>' +
          '<div class="mt-4"><button type="submit" class="btn btn-village-primary rounded-pill px-4"><i class="bi bi-check-lg me-1"></i> Simpan Perubahan Landing Page</button></div>' +
        '</div>' +
      '</form>';

    document.getElementById('lndHeroImgInput').addEventListener('input', function (e) {
      document.getElementById('lndHeroImgPreview').src = e.target.value;
    });

    document.getElementById('landingManagerForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      var d = window.SiteStore.getData();
      d.site.namaDesa = fd.get('namaDesa');
      d.site.tagline = fd.get('tagline');
      d.site.heroSubtitle = fd.get('heroSubtitle');
      d.site.heroImage = fd.get('heroImage');

      d.sambutan.namaKades = fd.get('namaKades');
      d.sambutan.jabatan = fd.get('jabatan');
      d.sambutan.foto = fd.get('fotoKades');
      d.sambutan.kutipan = fd.get('kutipan');
      d.sambutan.isi = fd.get('isiSambutan');

      d.landing = {
        heroEyebrow: fd.get('heroEyebrow'),
        layananTitle: fd.get('layananTitle'),
        potensiTitle: fd.get('potensiTitle'),
        umkmTitle: fd.get('umkmTitle'),
        beritaTitle: fd.get('beritaTitle'),
        showSambutan: fd.get('showSambutan') === 'on',
        showStats: fd.get('showStats') === 'on',
        showLayanan: fd.get('showLayanan') === 'on',
        showPotensi: fd.get('showPotensi') === 'on',
        showUmkm: fd.get('showUmkm') === 'on',
        showBerita: fd.get('showBerita') === 'on'
      };

      window.SiteStore.saveData(d);
      showToast('Landing Page (index.html) berhasil diperbarui!');
    });
  }

  /* ---------- 2. BERITA & AGENDA ---------- */
  function renderBerita(el, data) {
    el.innerHTML =
      '<div class="village-card card-body-pad mb-4">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<h2 class="h5 fw-bold mb-0">Daftar Berita & Pengumuman</h2>' +
          '<button type="button" class="btn btn-sm btn-village-primary rounded-pill px-3" id="addBeritaBtn"><i class="bi bi-plus-lg me-1"></i> Tambah Berita / Pengumuman</button>' +
        '</div>' +
        '<div class="table-responsive"><table class="table table-hover align-middle mb-0">' +
          '<thead class="table-light"><tr><th>Judul</th><th>Jenis</th><th>Tanggal</th><th>Penulis</th><th class="text-end">Aksi</th></tr></thead>' +
          '<tbody>' + data.berita.map(function (b) {
            return '<tr>' +
              '<td class="fw-semibold">' + esc(b.judul) + '</td>' +
              '<td><span class="badge bg-success-subtle text-success">' + esc(b.jenis) + '</span></td>' +
              '<td class="small">' + esc(b.tanggal) + '</td>' +
              '<td class="small">' + esc(b.penulis) + '</td>' +
              '<td class="text-end">' +
                '<button class="btn btn-sm btn-outline-primary me-1" data-edit-berita="' + esc(b.id) + '"><i class="bi bi-pencil"></i></button>' +
                '<button class="btn btn-sm btn-outline-danger" data-del-berita="' + esc(b.id) + '"><i class="bi bi-trash"></i></button>' +
              '</td>' +
            '</tr>';
          }).join('') + '</tbody>' +
        '</table></div>' +
      '</div>' +

      '<div class="village-card card-body-pad">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<h2 class="h5 fw-bold mb-0">Agenda Kegiatan Desa</h2>' +
          '<button type="button" class="btn btn-sm btn-village-primary rounded-pill px-3" id="addAgendaBtn"><i class="bi bi-plus-lg me-1"></i> Tambah Agenda</button>' +
        '</div>' +
        '<div class="table-responsive"><table class="table table-hover align-middle mb-0">' +
          '<thead class="table-light"><tr><th>Kegiatan</th><th>Tanggal & Waktu</th><th>Lokasi</th><th class="text-end">Aksi</th></tr></thead>' +
          '<tbody>' + data.agenda.map(function (ag) {
            return '<tr>' +
              '<td class="fw-semibold">' + esc(ag.judul) + '</td>' +
              '<td class="small">' + esc(ag.tanggal) + ' • ' + esc(ag.waktu) + '</td>' +
              '<td class="small">' + esc(ag.lokasi) + '</td>' +
              '<td class="text-end">' +
                '<button class="btn btn-sm btn-outline-primary me-1" data-edit-agenda="' + esc(ag.id) + '"><i class="bi bi-pencil"></i></button>' +
                '<button class="btn btn-sm btn-outline-danger" data-del-agenda="' + esc(ag.id) + '"><i class="bi bi-trash"></i></button>' +
              '</td>' +
            '</tr>';
          }).join('') + '</tbody>' +
        '</table></div>' +
      '</div>';

    function openBeritaForm(item) {
      var isEdit = !!item;
      var b = item || { jenis: 'Berita', judul: '', tanggal: new Date().toISOString().slice(0, 10), penulis: 'Admin Desa', ringkasan: '', isi: '', gambar: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80' };
      openModal(isEdit ? 'Edit Berita / Pengumuman' : 'Tambah Berita / Pengumuman',
        '<div class="row g-3">' +
          '<div class="col-md-4"><label class="form-label fw-semibold">Jenis</label><select class="form-select" name="jenis"><option' + (b.jenis === 'Berita' ? ' selected' : '') + '>Berita</option><option' + (b.jenis === 'Pengumuman' ? ' selected' : '') + '>Pengumuman</option></select></div>' +
          '<div class="col-md-4"><label class="form-label fw-semibold">Tanggal</label><input type="date" class="form-control" name="tanggal" value="' + esc(b.tanggal) + '" required></div>' +
          '<div class="col-md-4"><label class="form-label fw-semibold">Penulis</label><input type="text" class="form-control" name="penulis" value="' + esc(b.penulis) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Judul</label><input type="text" class="form-control" name="judul" value="' + esc(b.judul) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">URL Gambar</label><input type="url" class="form-control" name="gambar" value="' + esc(b.gambar) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Ringkasan Singkat</label><textarea class="form-control" name="ringkasan" rows="2" required>' + esc(b.ringkasan) + '</textarea></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Isi Lengkap</label><textarea class="form-control" name="isi" rows="5" required>' + esc(b.isi) + '</textarea></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          var obj = {
            id: isEdit ? b.id : window.SiteStore.uid('brt'),
            jenis: fd.get('jenis'),
            tanggal: fd.get('tanggal'),
            penulis: fd.get('penulis'),
            judul: fd.get('judul'),
            gambar: fd.get('gambar'),
            ringkasan: fd.get('ringkasan'),
            isi: fd.get('isi')
          };
          if (isEdit) {
            d.berita = d.berita.map(function (x) { return x.id === b.id ? obj : x; });
          } else {
            d.berita.unshift(obj);
          }
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Berita berhasil disimpan.');
          renderPanel('berita');
        }
      );
    }

    function openAgendaForm(item) {
      var isEdit = !!item;
      var ag = item || { judul: '', tanggal: new Date().toISOString().slice(0, 10), waktu: '09.00 WIB', lokasi: 'Balai Desa Simbar Waringin', keterangan: '' };
      openModal(isEdit ? 'Edit Agenda Kegiatan' : 'Tambah Agenda Kegiatan',
        '<div class="row g-3">' +
          '<div class="col-12"><label class="form-label fw-semibold">Nama Kegiatan</label><input type="text" class="form-control" name="judul" value="' + esc(ag.judul) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Tanggal</label><input type="date" class="form-control" name="tanggal" value="' + esc(ag.tanggal) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Waktu</label><input type="text" class="form-control" name="waktu" value="' + esc(ag.waktu) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Lokasi</label><input type="text" class="form-control" name="lokasi" value="' + esc(ag.lokasi) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Keterangan</label><textarea class="form-control" name="keterangan" rows="3">' + esc(ag.keterangan) + '</textarea></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          var obj = {
            id: isEdit ? ag.id : window.SiteStore.uid('agd'),
            judul: fd.get('judul'),
            tanggal: fd.get('tanggal'),
            waktu: fd.get('waktu'),
            lokasi: fd.get('lokasi'),
            keterangan: fd.get('keterangan')
          };
          if (isEdit) d.agenda = d.agenda.map(function (x) { return x.id === ag.id ? obj : x; });
          else d.agenda.unshift(obj);
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Agenda berhasil disimpan.');
          renderPanel('berita');
        }
      );
    }

    document.getElementById('addBeritaBtn').addEventListener('click', function () { openBeritaForm(null); });
    document.getElementById('addAgendaBtn').addEventListener('click', function () { openAgendaForm(null); });

    el.querySelectorAll('[data-edit-berita]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-edit-berita');
        openBeritaForm(data.berita.find(function (x) { return x.id === id; }));
      });
    });
    el.querySelectorAll('[data-del-berita]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!confirm('Hapus berita ini?')) return;
        var d = window.SiteStore.getData();
        d.berita = d.berita.filter(function (x) { return x.id !== btn.getAttribute('data-del-berita'); });
        window.SiteStore.saveData(d);
        showToast('Berita dihapus.', 'warning');
        renderPanel('berita');
      });
    });
    el.querySelectorAll('[data-edit-agenda]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-edit-agenda');
        openAgendaForm(data.agenda.find(function (x) { return x.id === id; }));
      });
    });
    el.querySelectorAll('[data-del-agenda]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!confirm('Hapus agenda ini?')) return;
        var d = window.SiteStore.getData();
        d.agenda = d.agenda.filter(function (x) { return x.id !== btn.getAttribute('data-del-agenda'); });
        window.SiteStore.saveData(d);
        showToast('Agenda dihapus.', 'warning');
        renderPanel('berita');
      });
    });
  }

  /* ---------- 3. PROFIL & IDENTITAS DESA ---------- */
  function renderProfil(el, data) {
    var s = data.site;
    var sam = data.sambutan;
    var p = data.profil;

    el.innerHTML =
      '<form id="profilMasterForm" class="d-flex flex-column gap-4">' +
        '<div class="village-card card-body-pad">' +
          '<h2 class="h5 fw-bold mb-3">Identitas Website, Kontak & Hero</h2>' +
          '<div class="row g-3">' +
            '<div class="col-md-6"><label class="form-label fw-semibold">Tagline Website</label><input class="form-control" name="tagline" value="' + esc(s.tagline) + '"></div>' +
            '<div class="col-md-6"><label class="form-label fw-semibold">URL Gambar Hero</label><input class="form-control" name="heroImage" value="' + esc(s.heroImage) + '"></div>' +
            '<div class="col-12"><label class="form-label fw-semibold">Deskripsi Hero</label><textarea class="form-control" name="heroSubtitle" rows="2">' + esc(s.heroSubtitle) + '</textarea></div>' +
            '<div class="col-md-4"><label class="form-label fw-semibold">Nomor WhatsApp (628...)</label><input class="form-control" name="whatsappNumber" value="' + esc(s.whatsappNumber) + '"></div>' +
            '<div class="col-md-4"><label class="form-label fw-semibold">Tampilan Nomor WA</label><input class="form-control" name="whatsappDisplay" value="' + esc(s.whatsappDisplay) + '"></div>' +
            '<div class="col-md-4"><label class="form-label fw-semibold">Email Resmi</label><input class="form-control" name="email" value="' + esc(s.email) + '"></div>' +
            '<div class="col-md-6"><label class="form-label fw-semibold">Alamat Kantor Desa</label><input class="form-control" name="alamatKantor" value="' + esc(s.alamatKantor) + '"></div>' +
            '<div class="col-md-6"><label class="form-label fw-semibold">Jam Operasional</label><input class="form-control" name="jamOperasional" value="' + esc(s.jamOperasional) + '"></div>' +
          '</div>' +
        '</div>' +

        '<div class="village-card card-body-pad">' +
          '<h2 class="h5 fw-bold mb-3">Sambutan Kepala Desa</h2>' +
          '<div class="row g-3">' +
            '<div class="col-md-4"><label class="form-label fw-semibold">Nama Kepala Desa</label><input class="form-control" name="namaKades" value="' + esc(sam.namaKades) + '"></div>' +
            '<div class="col-md-4"><label class="form-label fw-semibold">Jabatan</label><input class="form-control" name="jabatan" value="' + esc(sam.jabatan) + '"></div>' +
            '<div class="col-md-4"><label class="form-label fw-semibold">URL Foto Kepala Desa</label><input class="form-control" name="fotoKades" value="' + esc(sam.foto) + '"></div>' +
            '<div class="col-12"><label class="form-label fw-semibold">Kutipan Singkat</label><input class="form-control" name="kutipan" value="' + esc(sam.kutipan) + '"></div>' +
            '<div class="col-12"><label class="form-label fw-semibold">Isi Sambutan</label><textarea class="form-control" name="isiSambutan" rows="3">' + esc(sam.isi) + '</textarea></div>' +
          '</div>' +
        '</div>' +

        '<div class="village-card card-body-pad">' +
          '<h2 class="h5 fw-bold mb-3">Sejarah, Visi, Misi & Geografis</h2>' +
          '<div class="row g-3">' +
            '<div class="col-12"><label class="form-label fw-semibold">Sejarah Desa</label><textarea class="form-control" name="sejarah" rows="4">' + esc(p.sejarah) + '</textarea></div>' +
            '<div class="col-12"><label class="form-label fw-semibold">Visi Desa</label><textarea class="form-control" name="visi" rows="2">' + esc(p.visi) + '</textarea></div>' +
            '<div class="col-12"><label class="form-label fw-semibold">Misi Desa (pisahkan tiap poin dengan baris baru)</label><textarea class="form-control" name="misi" rows="4">' + esc((p.misi || []).join('\n')) + '</textarea></div>' +
            '<div class="col-12"><label class="form-label fw-semibold">Deskripsi Geografis</label><textarea class="form-control" name="geoDeskripsi" rows="2">' + esc(p.geografis.deskripsi) + '</textarea></div>' +
            '<div class="col-md-3"><label class="form-label fw-semibold">Batas Utara</label><input class="form-control" name="batasUtara" value="' + esc(p.geografis.batasUtara) + '"></div>' +
            '<div class="col-md-3"><label class="form-label fw-semibold">Batas Selatan</label><input class="form-control" name="batasSelatan" value="' + esc(p.geografis.batasSelatan) + '"></div>' +
            '<div class="col-md-3"><label class="form-label fw-semibold">Batas Timur</label><input class="form-control" name="batasTimur" value="' + esc(p.geografis.batasTimur) + '"></div>' +
            '<div class="col-md-3"><label class="form-label fw-semibold">Batas Barat</label><input class="form-control" name="batasBarat" value="' + esc(p.geografis.batasBarat) + '"></div>' +
          '</div>' +
          '<div class="mt-3"><button type="submit" class="btn btn-village-primary rounded-pill px-4">Simpan Perubahan Profil</button></div>' +
        '</div>' +
      '</form>' +

      '<div class="village-card card-body-pad mt-4">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<h2 class="h5 fw-bold mb-0">Statistik Singkat Desa</h2>' +
          '<button type="button" class="btn btn-sm btn-outline-success rounded-pill" id="addStatBtn"><i class="bi bi-plus-lg"></i> Tambah Statistik</button>' +
        '</div>' +
        '<div class="table-responsive"><table class="table table-sm align-middle mb-0">' +
          '<thead class="table-light"><tr><th>Label</th><th>Nilai</th><th>Keterangan</th><th class="text-end">Aksi</th></tr></thead>' +
          '<tbody>' + data.statistik.map(function (st) {
            return '<tr><td class="fw-semibold">' + esc(st.label) + '</td><td>' + esc(st.nilai) + '</td><td class="small text-muted">' + esc(st.keterangan) + '</td>' +
              '<td class="text-end"><button type="button" class="btn btn-sm btn-outline-primary me-1" data-edit-stat="' + esc(st.id) + '"><i class="bi bi-pencil"></i></button>' +
              '<button type="button" class="btn btn-sm btn-outline-danger" data-del-stat="' + esc(st.id) + '"><i class="bi bi-trash"></i></button></td></tr>';
          }).join('') + '</tbody>' +
        '</table></div>' +
      '</div>' +

      '<div class="village-card card-body-pad mt-4">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<div><h2 class="h5 fw-bold mb-0">Data Grafik & Visualisasi Penduduk</h2><small class="text-muted">Mengatur angka grafik Jenis Kelamin, Kelompok Usia, Pendidikan, dan Pekerjaan.</small></div>' +
          '<button type="button" class="btn btn-sm btn-village-primary rounded-pill px-3" id="editVisBtn"><i class="bi bi-pie-chart-fill me-1"></i> Edit Data Grafik</button>' +
        '</div>' +
      '</div>' +

      '<div class="row g-4 mt-1">' +
        '<div class="col-lg-6">' +
          '<div class="village-card card-body-pad">' +
            '<div class="d-flex justify-content-between align-items-center mb-3">' +
              '<h2 class="h5 fw-bold mb-0">Perangkat Desa</h2>' +
              '<button type="button" class="btn btn-sm btn-outline-success rounded-pill" id="addOrgBtn"><i class="bi bi-plus-lg"></i> Tambah</button>' +
            '</div>' +
            '<div class="table-responsive"><table class="table table-sm align-middle mb-0">' +
              '<thead class="table-light"><tr><th>Nama</th><th>Jabatan</th><th class="text-end">Aksi</th></tr></thead>' +
              '<tbody>' + p.pemerintahan.map(function (o) {
                return '<tr><td class="fw-semibold">' + esc(o.nama) + '</td><td class="small">' + esc(o.jabatan) + '</td>' +
                  '<td class="text-end"><button type="button" class="btn btn-sm btn-outline-primary me-1" data-edit-org="' + esc(o.id) + '"><i class="bi bi-pencil"></i></button>' +
                  '<button type="button" class="btn btn-sm btn-outline-danger" data-del-org="' + esc(o.id) + '"><i class="bi bi-trash"></i></button></td></tr>';
              }).join('') + '</tbody>' +
            '</table></div>' +
          '</div>' +
        '</div>' +
        '<div class="col-lg-6">' +
          '<div class="village-card card-body-pad">' +
            '<div class="d-flex justify-content-between align-items-center mb-3">' +
              '<h2 class="h5 fw-bold mb-0">Tabel Demografi</h2>' +
              '<button type="button" class="btn btn-sm btn-outline-success rounded-pill" id="addDemBtn"><i class="bi bi-plus-lg"></i> Tambah</button>' +
            '</div>' +
            '<div class="table-responsive"><table class="table table-sm align-middle mb-0">' +
              '<thead class="table-light"><tr><th>Kategori</th><th>Jumlah</th><th>Persentase</th><th class="text-end">Aksi</th></tr></thead>' +
              '<tbody>' + p.demografi.map(function (dm) {
                return '<tr><td class="fw-semibold">' + esc(dm.kategori) + '</td><td class="small">' + esc(dm.jumlah) + '</td><td class="small">' + esc(dm.persentase) + '</td>' +
                  '<td class="text-end"><button type="button" class="btn btn-sm btn-outline-primary me-1" data-edit-dem="' + esc(dm.id) + '"><i class="bi bi-pencil"></i></button>' +
                  '<button type="button" class="btn btn-sm btn-outline-danger" data-del-dem="' + esc(dm.id) + '"><i class="bi bi-trash"></i></button></td></tr>';
              }).join('') + '</tbody>' +
            '</table></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('profilMasterForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      var d = window.SiteStore.getData();
      d.site.tagline = fd.get('tagline');
      d.site.heroImage = fd.get('heroImage');
      d.site.heroSubtitle = fd.get('heroSubtitle');
      d.site.whatsappNumber = fd.get('whatsappNumber');
      d.site.whatsappDisplay = fd.get('whatsappDisplay');
      d.site.email = fd.get('email');
      d.site.alamatKantor = fd.get('alamatKantor');
      d.site.jamOperasional = fd.get('jamOperasional');

      d.sambutan.namaKades = fd.get('namaKades');
      d.sambutan.jabatan = fd.get('jabatan');
      d.sambutan.foto = fd.get('fotoKades');
      d.sambutan.kutipan = fd.get('kutipan');
      d.sambutan.isi = fd.get('isiSambutan');

      d.profil.sejarah = fd.get('sejarah');
      d.profil.visi = fd.get('visi');
      d.profil.misi = String(fd.get('misi')).split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      d.profil.geografis.deskripsi = fd.get('geoDeskripsi');
      d.profil.geografis.batasUtara = fd.get('batasUtara');
      d.profil.geografis.batasSelatan = fd.get('batasSelatan');
      d.profil.geografis.batasTimur = fd.get('batasTimur');
      d.profil.geografis.batasBarat = fd.get('batasBarat');

      window.SiteStore.saveData(d);
      showToast('Profil, identitas desa, dan sambutan berhasil disimpan.');
    });

    // CRUD Statistik
    function openStatForm(item) {
      var isEdit = !!item;
      var st = item || { label: '', nilai: '', keterangan: '', icon: 'bi-bar-chart-fill' };
      openModal(isEdit ? 'Edit Statistik' : 'Tambah Statistik',
        '<div class="row g-3">' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Label</label><input class="form-control" name="label" value="' + esc(st.label) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Nilai / Angka</label><input class="form-control" name="nilai" value="' + esc(st.nilai) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Keterangan</label><input class="form-control" name="keterangan" value="' + esc(st.keterangan) + '"></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Class Ikon Bootstrap</label><input class="form-control" name="icon" value="' + esc(st.icon) + '"></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          var obj = { id: isEdit ? st.id : window.SiteStore.uid('stat'), label: fd.get('label'), nilai: fd.get('nilai'), keterangan: fd.get('keterangan'), icon: fd.get('icon') };
          if (isEdit) d.statistik = d.statistik.map(function (x) { return x.id === st.id ? obj : x; });
          else d.statistik.push(obj);
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Statistik diperbarui.');
          renderPanel('profil');
        }
      );
    }

    // CRUD Perangkat Desa
    function openOrgForm(item) {
      var isEdit = !!item;
      var o = item || { nama: '', jabatan: '', periode: 'Perangkat Desa', foto: '' };
      openModal(isEdit ? 'Edit Perangkat Desa' : 'Tambah Perangkat Desa',
        '<div class="row g-3">' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Nama Lengkap</label><input class="form-control" name="nama" value="' + esc(o.nama) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Jabatan</label><input class="form-control" name="jabatan" value="' + esc(o.jabatan) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Periode / Unit</label><input class="form-control" name="periode" value="' + esc(o.periode) + '"></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">URL Foto (Opsional)</label><input class="form-control" name="foto" value="' + esc(o.foto) + '"></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          var obj = { id: isEdit ? o.id : window.SiteStore.uid('org'), nama: fd.get('nama'), jabatan: fd.get('jabatan'), periode: fd.get('periode'), foto: fd.get('foto') };
          if (isEdit) d.profil.pemerintahan = d.profil.pemerintahan.map(function (x) { return x.id === o.id ? obj : x; });
          else d.profil.pemerintahan.push(obj);
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Data perangkat desa disimpan.');
          renderPanel('profil');
        }
      );
    }

    // CRUD Demografi
    function openDemForm(item) {
      var isEdit = !!item;
      var dm = item || { kategori: '', jumlah: '', persentase: '' };
      openModal(isEdit ? 'Edit Data Demografi' : 'Tambah Data Demografi',
        '<div class="row g-3">' +
          '<div class="col-12"><label class="form-label fw-semibold">Kategori / Indikator</label><input class="form-control" name="kategori" value="' + esc(dm.kategori) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Jumlah</label><input class="form-control" name="jumlah" value="' + esc(dm.jumlah) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Persentase / Keterangan</label><input class="form-control" name="persentase" value="' + esc(dm.persentase) + '"></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          var obj = { id: isEdit ? dm.id : window.SiteStore.uid('dem'), kategori: fd.get('kategori'), jumlah: fd.get('jumlah'), persentase: fd.get('persentase') };
          if (isEdit) d.profil.demografi = d.profil.demografi.map(function (x) { return x.id === dm.id ? obj : x; });
          else d.profil.demografi.push(obj);
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Data demografi disimpan.');
          renderPanel('profil');
        }
      );
    }

    document.getElementById('addStatBtn').addEventListener('click', function () { openStatForm(null); });
    document.getElementById('editVisBtn').addEventListener('click', function () {
      var vis = window.SiteStore.getData().profil.visualisasi;
      var fmtLines = function (arr) { return (arr || []).map(function (x) { return x.label + ': ' + x.nilai; }).join('\n'); };
      var parseLines = function (txt) {
        return String(txt || '').split('\n').map(function (line) {
          var idx = line.lastIndexOf(':');
          if (idx === -1) return null;
          return { label: line.slice(0, idx).trim(), nilai: parseInt(line.slice(idx + 1).trim(), 10) || 0 };
        }).filter(Boolean);
      };
      openModal('Edit Data Grafik Visualisasi (Format: Label: Angka)',
        '<div class="row g-3">' +
          '<div class="col-12"><label class="form-label fw-semibold">Catatan Data</label><input class="form-control" name="catatan" value="' + esc(vis.catatan) + '"></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Jenis Kelamin</label><textarea class="form-control" name="jenisKelamin" rows="3">' + esc(fmtLines(vis.jenisKelamin)) + '</textarea></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Kelompok Usia</label><textarea class="form-control" name="kelompokUsia" rows="5">' + esc(fmtLines(vis.kelompokUsia)) + '</textarea></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Tingkat Pendidikan</label><textarea class="form-control" name="pendidikan" rows="5">' + esc(fmtLines(vis.pendidikan)) + '</textarea></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Pekerjaan</label><textarea class="form-control" name="pekerjaan" rows="6">' + esc(fmtLines(vis.pekerjaan)) + '</textarea></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          d.profil.visualisasi = {
            catatan: fd.get('catatan'),
            jenisKelamin: parseLines(fd.get('jenisKelamin')),
            kelompokUsia: parseLines(fd.get('kelompokUsia')),
            pendidikan: parseLines(fd.get('pendidikan')),
            pekerjaan: parseLines(fd.get('pekerjaan'))
          };
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Data grafik visualisasi berhasil diperbarui.');
        }
      );
    });
    document.getElementById('addOrgBtn').addEventListener('click', function () { openOrgForm(null); });
    document.getElementById('addDemBtn').addEventListener('click', function () { openDemForm(null); });

    el.querySelectorAll('[data-edit-stat]').forEach(function (b) { b.addEventListener('click', function () { openStatForm(data.statistik.find(function (x) { return x.id === b.getAttribute('data-edit-stat'); })); }); });
    el.querySelectorAll('[data-del-stat]').forEach(function (b) { b.addEventListener('click', function () { if (!confirm('Hapus statistik ini?')) return; var d = window.SiteStore.getData(); d.statistik = d.statistik.filter(function (x) { return x.id !== b.getAttribute('data-del-stat'); }); window.SiteStore.saveData(d); renderPanel('profil'); }); });

    el.querySelectorAll('[data-edit-org]').forEach(function (b) { b.addEventListener('click', function () { openOrgForm(data.profil.pemerintahan.find(function (x) { return x.id === b.getAttribute('data-edit-org'); })); }); });
    el.querySelectorAll('[data-del-org]').forEach(function (b) { b.addEventListener('click', function () { if (!confirm('Hapus perangkat ini?')) return; var d = window.SiteStore.getData(); d.profil.pemerintahan = d.profil.pemerintahan.filter(function (x) { return x.id !== b.getAttribute('data-del-org'); }); window.SiteStore.saveData(d); renderPanel('profil'); }); });

    el.querySelectorAll('[data-edit-dem]').forEach(function (b) { b.addEventListener('click', function () { openDemForm(data.profil.demografi.find(function (x) { return x.id === b.getAttribute('data-edit-dem'); })); }); });
    el.querySelectorAll('[data-del-dem]').forEach(function (b) { b.addEventListener('click', function () { if (!confirm('Hapus baris demografi ini?')) return; var d = window.SiteStore.getData(); d.profil.demografi = d.profil.demografi.filter(function (x) { return x.id !== b.getAttribute('data-del-dem'); }); window.SiteStore.saveData(d); renderPanel('profil'); }); });
  }

  /* ---------- 4. POTENSI DESA ---------- */
  function renderPotensi(el, data) {
    el.innerHTML =
      '<div class="village-card card-body-pad">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<h2 class="h5 fw-bold mb-0">Daftar Potensi Desa</h2>' +
          '<button type="button" class="btn btn-sm btn-village-primary rounded-pill px-3" id="addPotensiBtn"><i class="bi bi-plus-lg me-1"></i> Tambah Potensi</button>' +
        '</div>' +
        '<div class="table-responsive"><table class="table table-hover align-middle mb-0">' +
          '<thead class="table-light"><tr><th>Judul Potensi</th><th>Kategori</th><th>Ringkasan</th><th class="text-end">Aksi</th></tr></thead>' +
          '<tbody>' + data.potensi.map(function (pot) {
            return '<tr><td class="fw-semibold">' + esc(pot.judul) + '</td><td><span class="badge bg-success-subtle text-success">' + esc(pot.kategori) + '</span></td><td class="small text-muted">' + esc(pot.ringkasan) + '</td>' +
              '<td class="text-end"><button class="btn btn-sm btn-outline-primary me-1" data-edit-pot="' + esc(pot.id) + '"><i class="bi bi-pencil"></i></button>' +
              '<button class="btn btn-sm btn-outline-danger" data-del-pot="' + esc(pot.id) + '"><i class="bi bi-trash"></i></button></td></tr>';
          }).join('') + '</tbody>' +
        '</table></div>' +
      '</div>';

    function openPotForm(item) {
      var isEdit = !!item;
      var pot = item || { kategori: 'Pertanian', judul: '', ringkasan: '', deskripsi: '', gambar: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80' };
      var cats = ['Pertanian', 'Peternakan', 'Ekonomi', 'Agrowisata'];
      openModal(isEdit ? 'Edit Potensi Desa' : 'Tambah Potensi Desa',
        '<div class="row g-3">' +
          '<div class="col-md-4"><label class="form-label fw-semibold">Kategori</label><select class="form-select" name="kategori">' + cats.map(function (c) { return '<option' + (pot.kategori === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></div>' +
          '<div class="col-md-8"><label class="form-label fw-semibold">Judul Potensi</label><input class="form-control" name="judul" value="' + esc(pot.judul) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">URL Foto</label><input type="url" class="form-control" name="gambar" value="' + esc(pot.gambar) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Ringkasan Singkat</label><input class="form-control" name="ringkasan" value="' + esc(pot.ringkasan) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Deskripsi Lengkap</label><textarea class="form-control" name="deskripsi" rows="4" required>' + esc(pot.deskripsi) + '</textarea></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          var obj = { id: isEdit ? pot.id : window.SiteStore.uid('pot'), kategori: fd.get('kategori'), judul: fd.get('judul'), gambar: fd.get('gambar'), ringkasan: fd.get('ringkasan'), deskripsi: fd.get('deskripsi') };
          if (isEdit) d.potensi = d.potensi.map(function (x) { return x.id === pot.id ? obj : x; });
          else d.potensi.unshift(obj);
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Data potensi desa disimpan.');
          renderPanel('potensi');
        }
      );
    }

    document.getElementById('addPotensiBtn').addEventListener('click', function () { openPotForm(null); });
    el.querySelectorAll('[data-edit-pot]').forEach(function (b) { b.addEventListener('click', function () { openPotForm(data.potensi.find(function (x) { return x.id === b.getAttribute('data-edit-pot'); })); }); });
    el.querySelectorAll('[data-del-pot]').forEach(function (b) { b.addEventListener('click', function () { if (!confirm('Hapus potensi ini?')) return; var d = window.SiteStore.getData(); d.potensi = d.potensi.filter(function (x) { return x.id !== b.getAttribute('data-del-pot'); }); window.SiteStore.saveData(d); renderPanel('potensi'); }); });
  }

  /* ---------- 4B. PETA DIGITAL LOKASI ---------- */
  function renderPeta(el, data) {
    var list = data.petaLokasi || [];
    el.innerHTML =
      '<div class="village-card card-body-pad">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<h2 class="h5 fw-bold mb-0">Titik Lokasi Peta Digital Desa</h2>' +
          '<button type="button" class="btn btn-sm btn-village-primary rounded-pill px-3" id="addPetaBtn"><i class="bi bi-plus-lg me-1"></i> Tambah Titik Lokasi</button>' +
        '</div>' +
        '<div class="table-responsive"><table class="table table-hover align-middle mb-0">' +
          '<thead class="table-light"><tr><th>Nama Lokasi</th><th>Kategori</th><th>Koordinat</th><th>Alamat</th><th class="text-end">Aksi</th></tr></thead>' +
          '<tbody>' + list.map(function (pt) {
            return '<tr><td class="fw-semibold">' + esc(pt.nama) + '</td><td><span class="badge bg-success-subtle text-success">' + esc(pt.kategori) + '</span></td>' +
              '<td class="small">' + esc(pt.lat) + ', ' + esc(pt.lng) + '</td><td class="small text-muted">' + esc(pt.alamat) + '</td>' +
              '<td class="text-end"><button class="btn btn-sm btn-outline-primary me-1" data-edit-pt="' + esc(pt.id) + '"><i class="bi bi-pencil"></i></button>' +
              '<button class="btn btn-sm btn-outline-danger" data-del-pt="' + esc(pt.id) + '"><i class="bi bi-trash"></i></button></td></tr>';
          }).join('') + '</tbody>' +
        '</table></div>' +
      '</div>';

    function openPetaForm(item) {
      var isEdit = !!item;
      var pt = item || { nama: '', kategori: 'UMKM', lat: -5.1293534, lng: 105.248737, alamat: 'Simbar Waringin, Kec. Trimurjo', deskripsi: '' };
      var cats = ['UMKM', 'Sekolah', 'Tempat Ibadah', 'Fasilitas Kesehatan', 'Pertanian', 'Fasilitas Umum'];
      openModal(isEdit ? 'Edit Titik Peta' : 'Tambah Titik Peta Baru',
        '<div class="row g-3">' +
          '<div class="col-md-7"><label class="form-label fw-semibold">Nama Lokasi</label><input class="form-control" name="nama" value="' + esc(pt.nama) + '" required></div>' +
          '<div class="col-md-5"><label class="form-label fw-semibold">Kategori</label><select class="form-select" name="kategori">' + cats.map(function (c) { return '<option' + (pt.kategori === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Latitude</label><input type="number" step="any" class="form-control" name="lat" value="' + esc(pt.lat) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Longitude</label><input type="number" step="any" class="form-control" name="lng" value="' + esc(pt.lng) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Alamat / Dusun</label><input class="form-control" name="alamat" value="' + esc(pt.alamat) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Deskripsi</label><textarea class="form-control" name="deskripsi" rows="2">' + esc(pt.deskripsi) + '</textarea></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          d.petaLokasi = d.petaLokasi || [];
          var obj = {
            id: isEdit ? pt.id : window.SiteStore.uid('map'),
            nama: fd.get('nama'),
            kategori: fd.get('kategori'),
            lat: parseFloat(fd.get('lat')),
            lng: parseFloat(fd.get('lng')),
            alamat: fd.get('alamat'),
            deskripsi: fd.get('deskripsi')
          };
          if (isEdit) d.petaLokasi = d.petaLokasi.map(function (x) { return x.id === pt.id ? obj : x; });
          else d.petaLokasi.unshift(obj);
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Titik lokasi peta berhasil disimpan.');
          renderPanel('peta');
        }
      );
    }

    document.getElementById('addPetaBtn').addEventListener('click', function () { openPetaForm(null); });
    el.querySelectorAll('[data-edit-pt]').forEach(function (b) { b.addEventListener('click', function () { openPetaForm(list.find(function (x) { return x.id === b.getAttribute('data-edit-pt'); })); }); });
    el.querySelectorAll('[data-del-pt]').forEach(function (b) { b.addEventListener('click', function () { if (!confirm('Hapus titik lokasi ini?')) return; var d = window.SiteStore.getData(); d.petaLokasi = (d.petaLokasi || []).filter(function (x) { return x.id !== b.getAttribute('data-del-pt'); }); window.SiteStore.saveData(d); renderPanel('peta'); }); });
  }

  /* ---------- 5. UMKM & PRODUK ---------- */
  function renderUmkm(el, data) {
    el.innerHTML =
      '<div class="village-card card-body-pad">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<h2 class="h5 fw-bold mb-0">Direktori UMKM & Produk Lokal</h2>' +
          '<button type="button" class="btn btn-sm btn-village-primary rounded-pill px-3" id="addUmkmBtn"><i class="bi bi-plus-lg me-1"></i> Tambah UMKM</button>' +
        '</div>' +
        '<div class="table-responsive"><table class="table table-hover align-middle mb-0">' +
          '<thead class="table-light"><tr><th>Produk</th><th>Kategori</th><th>Pemilik</th><th>WhatsApp</th><th>Lokasi</th><th class="text-end">Aksi</th></tr></thead>' +
          '<tbody>' + data.umkm.map(function (u) {
            return '<tr><td class="fw-semibold">' + esc(u.namaProduk) + (u.unggulan ? ' <span class="badge bg-warning text-dark">Unggulan</span>' : '') + '</td>' +
              '<td><span class="badge bg-success-subtle text-success">' + esc(u.kategori) + '</span></td>' +
              '<td class="small">' + esc(u.pemilik) + '</td>' +
              '<td class="small">+' + esc(u.whatsapp) + '</td>' +
              '<td class="small">' + esc(u.lokasi) + '</td>' +
              '<td class="text-end"><button class="btn btn-sm btn-outline-primary me-1" data-edit-umkm="' + esc(u.id) + '"><i class="bi bi-pencil"></i></button>' +
              '<button class="btn btn-sm btn-outline-danger" data-del-umkm="' + esc(u.id) + '"><i class="bi bi-trash"></i></button></td></tr>';
          }).join('') + '</tbody>' +
        '</table></div>' +
      '</div>';

    function openUmkmForm(item) {
      var isEdit = !!item;
      var u = item || { namaProduk: '', kategori: 'Kuliner', harga: 'Hubungi Penjual', pemilik: '', whatsapp: '62812', lokasi: 'Desa Simbar Waringin', deskripsi: '', gambar: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80', unggulan: true };
      var cats = ['Kuliner', 'Kerajinan', 'Pertanian', 'Jasa & Lainnya'];
      openModal(isEdit ? 'Edit Data UMKM' : 'Tambah UMKM Baru',
        '<div class="row g-3">' +
          '<div class="col-md-7"><label class="form-label fw-semibold">Nama Produk / Usaha</label><input class="form-control" name="namaProduk" value="' + esc(u.namaProduk) + '" required></div>' +
          '<div class="col-md-5"><label class="form-label fw-semibold">Kategori</label><select class="form-select" name="kategori">' + cats.map(function (c) { return '<option' + (u.kategori === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></div>' +
          '<div class="col-md-4"><label class="form-label fw-semibold">Harga / Kisaran</label><input class="form-control" name="harga" value="' + esc(u.harga || '') + '" placeholder="cth: Rp 15.000"></div>' +
          '<div class="col-md-4"><label class="form-label fw-semibold">Nama Pemilik Usaha</label><input class="form-control" name="pemilik" value="' + esc(u.pemilik) + '" required></div>' +
          '<div class="col-md-4"><label class="form-label fw-semibold">Nomor WhatsApp (628...)</label><input class="form-control" name="whatsapp" value="' + esc(u.whatsapp) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Lokasi Usaha</label><input class="form-control" name="lokasi" value="' + esc(u.lokasi) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">URL Foto Produk</label><input type="url" class="form-control" name="gambar" value="' + esc(u.gambar) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Deskripsi Produk</label><textarea class="form-control" name="deskripsi" rows="3" required>' + esc(u.deskripsi) + '</textarea></div>' +
          '<div class="col-12"><div class="form-check"><input class="form-check-input" type="checkbox" name="unggulan" id="chkUnggulan"' + (u.unggulan ? ' checked' : '') + '><label class="form-check-label" for="chkUnggulan">Tampilkan sebagai UMKM Unggulan di Beranda</label></div></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          var obj = {
            id: isEdit ? u.id : window.SiteStore.uid('umkm'),
            namaProduk: fd.get('namaProduk'),
            kategori: fd.get('kategori'),
            harga: fd.get('harga') || 'Hubungi Penjual',
            pemilik: fd.get('pemilik'),
            whatsapp: fd.get('whatsapp').replace(/[^0-9]/g, ''),
            lokasi: fd.get('lokasi'),
            gambar: fd.get('gambar'),
            deskripsi: fd.get('deskripsi'),
            unggulan: fd.get('unggulan') === 'on'
          };
          if (isEdit) d.umkm = d.umkm.map(function (x) { return x.id === u.id ? obj : x; });
          else d.umkm.unshift(obj);
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Data UMKM berhasil disimpan.');
          renderPanel('umkm');
        }
      );
    }

    document.getElementById('addUmkmBtn').addEventListener('click', function () { openUmkmForm(null); });
    el.querySelectorAll('[data-edit-umkm]').forEach(function (b) { b.addEventListener('click', function () { openUmkmForm(data.umkm.find(function (x) { return x.id === b.getAttribute('data-edit-umkm'); })); }); });
    el.querySelectorAll('[data-del-umkm]').forEach(function (b) { b.addEventListener('click', function () { if (!confirm('Hapus UMKM ini?')) return; var d = window.SiteStore.getData(); d.umkm = d.umkm.filter(function (x) { return x.id !== b.getAttribute('data-del-umkm'); }); window.SiteStore.saveData(d); renderPanel('umkm'); }); });
  }

  /* ---------- 6. GALERI ---------- */
  function renderGaleri(el, data) {
    el.innerHTML =
      '<div class="village-card card-body-pad">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<h2 class="h5 fw-bold mb-0">Galeri Foto & Video Desa</h2>' +
          '<button type="button" class="btn btn-sm btn-village-primary rounded-pill px-3" id="addGaleriBtn"><i class="bi bi-plus-lg me-1"></i> Tambah Dokumentasi</button>' +
        '</div>' +
        '<div class="table-responsive"><table class="table table-hover align-middle mb-0">' +
          '<thead class="table-light"><tr><th>Judul</th><th>Jenis</th><th>Tanggal</th><th class="text-end">Aksi</th></tr></thead>' +
          '<tbody>' + data.galeri.map(function (g) {
            return '<tr><td class="fw-semibold">' + esc(g.judul) + '</td><td><span class="badge bg-success-subtle text-success">' + esc(g.kategori) + '</span></td><td class="small">' + esc(g.tanggal) + '</td>' +
              '<td class="text-end"><button class="btn btn-sm btn-outline-primary me-1" data-edit-gal="' + esc(g.id) + '"><i class="bi bi-pencil"></i></button>' +
              '<button class="btn btn-sm btn-outline-danger" data-del-gal="' + esc(g.id) + '"><i class="bi bi-trash"></i></button></td></tr>';
          }).join('') + '</tbody>' +
        '</table></div>' +
      '</div>';

    function openGalForm(item) {
      var isEdit = !!item;
      var g = item || { judul: '', kategori: 'Foto', tanggal: new Date().toISOString().slice(0, 10), mediaUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80', videoLink: '', deskripsi: '' };
      openModal(isEdit ? 'Edit Item Galeri' : 'Tambah Item Galeri',
        '<div class="row g-3">' +
          '<div class="col-md-8"><label class="form-label fw-semibold">Judul Dokumentasi</label><input class="form-control" name="judul" value="' + esc(g.judul) + '" required></div>' +
          '<div class="col-md-4"><label class="form-label fw-semibold">Jenis</label><select class="form-select" name="kategori"><option' + (g.kategori === 'Foto' ? ' selected' : '') + '>Foto</option><option' + (g.kategori === 'Video' ? ' selected' : '') + '>Video</option></select></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Tanggal</label><input type="date" class="form-control" name="tanggal" value="' + esc(g.tanggal) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">URL Gambar / Thumbnail</label><input type="url" class="form-control" name="mediaUrl" value="' + esc(g.mediaUrl) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Link Video (jika Video, misal YouTube)</label><input type="url" class="form-control" name="videoLink" value="' + esc(g.videoLink || '') + '"></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Deskripsi</label><textarea class="form-control" name="deskripsi" rows="2">' + esc(g.deskripsi) + '</textarea></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          var obj = { id: isEdit ? g.id : window.SiteStore.uid('gal'), judul: fd.get('judul'), kategori: fd.get('kategori'), tanggal: fd.get('tanggal'), mediaUrl: fd.get('mediaUrl'), videoLink: fd.get('videoLink'), deskripsi: fd.get('deskripsi') };
          if (isEdit) d.galeri = d.galeri.map(function (x) { return x.id === g.id ? obj : x; });
          else d.galeri.unshift(obj);
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Galeri berhasil disimpan.');
          renderPanel('galeri');
        }
      );
    }

    document.getElementById('addGaleriBtn').addEventListener('click', function () { openGalForm(null); });
    el.querySelectorAll('[data-edit-gal]').forEach(function (b) { b.addEventListener('click', function () { openGalForm(data.galeri.find(function (x) { return x.id === b.getAttribute('data-edit-gal'); })); }); });
    el.querySelectorAll('[data-del-gal]').forEach(function (b) { b.addEventListener('click', function () { if (!confirm('Hapus item galeri ini?')) return; var d = window.SiteStore.getData(); d.galeri = d.galeri.filter(function (x) { return x.id !== b.getAttribute('data-del-gal'); }); window.SiteStore.saveData(d); renderPanel('galeri'); }); });
  }

  /* ---------- 7. PELAYANAN PUBLIK & PENGADUAN ---------- */
  function renderPelayanan(el, data) {
    el.innerHTML =
      '<div class="village-card card-body-pad mb-4">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<h2 class="h5 fw-bold mb-0">Jenis Layanan & Persyaratan</h2>' +
          '<button type="button" class="btn btn-sm btn-village-primary rounded-pill px-3" id="addLayBtn"><i class="bi bi-plus-lg me-1"></i> Tambah Layanan</button>' +
        '</div>' +
        '<div class="table-responsive"><table class="table table-hover align-middle mb-0">' +
          '<thead class="table-light"><tr><th>Nama Layanan</th><th>Kategori</th><th>Estimasi</th><th class="text-end">Aksi</th></tr></thead>' +
          '<tbody>' + data.layanan.map(function (l) {
            return '<tr><td class="fw-semibold">' + esc(l.nama) + '</td><td><span class="badge bg-success-subtle text-success">' + esc(l.kategori) + '</span></td><td class="small">' + esc(l.estimasi) + '</td>' +
              '<td class="text-end"><button class="btn btn-sm btn-outline-primary me-1" data-edit-lay="' + esc(l.id) + '"><i class="bi bi-pencil"></i></button>' +
              '<button class="btn btn-sm btn-outline-danger" data-del-lay="' + esc(l.id) + '"><i class="bi bi-trash"></i></button></td></tr>';
          }).join('') + '</tbody>' +
        '</table></div>' +
      '</div>' +

      '<div class="village-card card-body-pad mb-4">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<h2 class="h5 fw-bold mb-0">Formulir Unduhan Administrasi</h2>' +
          '<button type="button" class="btn btn-sm btn-outline-success rounded-pill px-3" id="addFrmBtn"><i class="bi bi-plus-lg me-1"></i> Tambah Formulir</button>' +
        '</div>' +
        '<div class="table-responsive"><table class="table table-sm align-middle mb-0">' +
          '<thead class="table-light"><tr><th>Nama Formulir</th><th>Format</th><th>Tautan</th><th class="text-end">Aksi</th></tr></thead>' +
          '<tbody>' + data.formulir.map(function (f) {
            return '<tr><td class="fw-semibold">' + esc(f.nama) + '</td><td class="small">' + esc(f.format) + '</td><td class="small text-truncate" style="max-width:200px">' + esc(f.url) + '</td>' +
              '<td class="text-end"><button class="btn btn-sm btn-outline-primary me-1" data-edit-frm="' + esc(f.id) + '"><i class="bi bi-pencil"></i></button>' +
              '<button class="btn btn-sm btn-outline-danger" data-del-frm="' + esc(f.id) + '"><i class="bi bi-trash"></i></button></td></tr>';
          }).join('') + '</tbody>' +
        '</table></div>' +
      '</div>' +

      '<div class="row g-4">' +
        '<div class="col-lg-7">' +
          '<div class="village-card card-body-pad">' +
            '<h2 class="h5 fw-bold mb-3">Pengajuan Surat Online Masuk</h2>' +
            '<div class="table-responsive"><table class="table table-sm align-middle mb-0">' +
              '<thead class="table-light"><tr><th>Kode</th><th>Pemohon & Surat</th><th>Status</th><th class="text-end">Aksi</th></tr></thead>' +
              '<tbody>' + (data.pengajuanSurat.map(function (ps) {
                return '<tr><td class="fw-bold small">' + esc(ps.id) + '</td>' +
                  '<td class="small"><strong>' + esc(ps.namaPemohon) + '</strong><br>' + esc(ps.jenisSurat) + ' • WA: ' + esc(ps.whatsapp) + '</td>' +
                  '<td><select class="form-select form-select-sm" data-status-surat="' + esc(ps.id) + '">' +
                    ['Menunggu Verifikasi', 'Diproses', 'Selesai', 'Ditolak'].map(function (st) {
                      return '<option' + (ps.status === st ? ' selected' : '') + '>' + st + '</option>';
                    }).join('') +
                  '</select></td>' +
                  '<td class="text-end"><button class="btn btn-sm btn-outline-danger" data-del-surat="' + esc(ps.id) + '"><i class="bi bi-trash"></i></button></td></tr>';
              }).join('') || '<tr><td colspan="4" class="text-muted text-center py-3">Belum ada pengajuan masuk.</td></tr>') + '</tbody>' +
            '</table></div>' +
          '</div>' +
        '</div>' +
        '<div class="col-lg-5">' +
          '<div class="village-card card-body-pad">' +
            '<h2 class="h5 fw-bold mb-3">Pengaduan & Aspirasi Warga</h2>' +
            '<div class="d-flex flex-column gap-2">' + (data.pengaduan.map(function (ad) {
              return '<div class="p-2 border rounded-3 small">' +
                '<div class="d-flex justify-content-between"><strong>' + esc(ad.nama) + ' (' + esc(ad.topik) + ')</strong><button class="btn btn-sm btn-link text-danger p-0" data-del-adu="' + esc(ad.id) + '">Hapus</button></div>' +
                '<p class="mb-1 text-muted">' + esc(ad.pesan) + '</p>' +
                '<small class="text-success">' + esc(ad.tanggal) + '</small>' +
              '</div>';
            }).join('') || '<p class="small text-muted mb-0">Belum ada pengaduan.</p>') + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    function openLayForm(item) {
      var isEdit = !!item;
      var l = item || { nama: '', kategori: 'Kependudukan', estimasi: '1 Hari Kerja', deskripsi: '', persyaratan: ['Surat Pengantar RT/RW', 'Fotokopi KTP & KK'] };
      openModal(isEdit ? 'Edit Layanan' : 'Tambah Layanan Publik',
        '<div class="row g-3">' +
          '<div class="col-md-7"><label class="form-label fw-semibold">Nama Layanan</label><input class="form-control" name="nama" value="' + esc(l.nama) + '" required></div>' +
          '<div class="col-md-5"><label class="form-label fw-semibold">Kategori</label><input class="form-control" name="kategori" value="' + esc(l.kategori) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Estimasi Waktu</label><input class="form-control" name="estimasi" value="' + esc(l.estimasi) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Deskripsi</label><textarea class="form-control" name="deskripsi" rows="2" required>' + esc(l.deskripsi) + '</textarea></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Persyaratan (pisahkan dengan baris baru)</label><textarea class="form-control" name="persyaratan" rows="4" required>' + esc((l.persyaratan || []).join('\n')) + '</textarea></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          var obj = {
            id: isEdit ? l.id : window.SiteStore.uid('lay'),
            nama: fd.get('nama'),
            kategori: fd.get('kategori'),
            estimasi: fd.get('estimasi'),
            deskripsi: fd.get('deskripsi'),
            persyaratan: String(fd.get('persyaratan')).split('\n').map(function (x) { return x.trim(); }).filter(Boolean)
          };
          if (isEdit) d.layanan = d.layanan.map(function (x) { return x.id === l.id ? obj : x; });
          else d.layanan.push(obj);
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Layanan berhasil disimpan.');
          renderPanel('pelayanan');
        }
      );
    }

    function openFrmForm(item) {
      var isEdit = !!item;
      var f = item || { nama: '', format: 'PDF', ukuran: '-', url: '', keterangan: '' };
      openModal(isEdit ? 'Edit Formulir' : 'Tambah Formulir Unduhan',
        '<div class="row g-3">' +
          '<div class="col-md-8"><label class="form-label fw-semibold">Nama Formulir</label><input class="form-control" name="nama" value="' + esc(f.nama) + '" required></div>' +
          '<div class="col-md-4"><label class="form-label fw-semibold">Format</label><input class="form-control" name="format" value="' + esc(f.format) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">URL Unduhan (Google Drive / Link Berkas)</label><input class="form-control" name="url" value="' + esc(f.url) + '" required></div>' +
          '<div class="col-12"><label class="form-label fw-semibold">Keterangan</label><input class="form-control" name="keterangan" value="' + esc(f.keterangan) + '"></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          var obj = { id: isEdit ? f.id : window.SiteStore.uid('frm'), nama: fd.get('nama'), format: fd.get('format'), ukuran: '-', url: fd.get('url'), keterangan: fd.get('keterangan') };
          if (isEdit) d.formulir = d.formulir.map(function (x) { return x.id === f.id ? obj : x; });
          else d.formulir.push(obj);
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Formulir berhasil disimpan.');
          renderPanel('pelayanan');
        }
      );
    }

    document.getElementById('addLayBtn').addEventListener('click', function () { openLayForm(null); });
    document.getElementById('addFrmBtn').addEventListener('click', function () { openFrmForm(null); });

    el.querySelectorAll('[data-edit-lay]').forEach(function (b) { b.addEventListener('click', function () { openLayForm(data.layanan.find(function (x) { return x.id === b.getAttribute('data-edit-lay'); })); }); });
    el.querySelectorAll('[data-del-lay]').forEach(function (b) { b.addEventListener('click', function () { if (!confirm('Hapus layanan ini?')) return; var d = window.SiteStore.getData(); d.layanan = d.layanan.filter(function (x) { return x.id !== b.getAttribute('data-del-lay'); }); window.SiteStore.saveData(d); renderPanel('pelayanan'); }); });

    el.querySelectorAll('[data-edit-frm]').forEach(function (b) { b.addEventListener('click', function () { openFrmForm(data.formulir.find(function (x) { return x.id === b.getAttribute('data-edit-frm'); })); }); });
    el.querySelectorAll('[data-del-frm]').forEach(function (b) { b.addEventListener('click', function () { if (!confirm('Hapus formulir ini?')) return; var d = window.SiteStore.getData(); d.formulir = d.formulir.filter(function (x) { return x.id !== b.getAttribute('data-del-frm'); }); window.SiteStore.saveData(d); renderPanel('pelayanan'); }); });

    el.querySelectorAll('[data-status-surat]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var d = window.SiteStore.getData();
        d.pengajuanSurat = d.pengajuanSurat.map(function (ps) {
          if (ps.id === sel.getAttribute('data-status-surat')) ps.status = sel.value;
          return ps;
        });
        window.SiteStore.saveData(d);
        showToast('Status pengajuan surat diperbarui.');
      });
    });

    el.querySelectorAll('[data-del-surat]').forEach(function (b) { b.addEventListener('click', function () { var d = window.SiteStore.getData(); d.pengajuanSurat = d.pengajuanSurat.filter(function (x) { return x.id !== b.getAttribute('data-del-surat'); }); window.SiteStore.saveData(d); renderPanel('pelayanan'); }); });
    el.querySelectorAll('[data-del-adu]').forEach(function (b) { b.addEventListener('click', function () { var d = window.SiteStore.getData(); d.pengaduan = d.pengaduan.filter(function (x) { return x.id !== b.getAttribute('data-del-adu'); }); window.SiteStore.saveData(d); renderPanel('pelayanan'); }); });
  }

  /* ---------- 8. ASPIRASI & PENGADUAN MASYARAKAT ---------- */
  function renderAspirasi(el, data) {
    var list = data.pengaduan || [];
    el.innerHTML =
      '<div class="village-card card-body-pad">' +
        '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">' +
          '<div><h2 class="h5 fw-bold mb-0">Laporan, Kritik & Saran Warga</h2><small class="text-muted">Ubah status tindak lanjut dan berikan tanggapan resmi Pemerintah Desa.</small></div>' +
          '<a href="aspirasi.html" target="_blank" class="btn btn-sm btn-outline-success rounded-pill px-3"><i class="bi bi-box-arrow-up-right me-1"></i> Lihat Halaman Aspirasi</a>' +
        '</div>' +
        '<div class="table-responsive"><table class="table table-hover align-middle mb-0">' +
          '<thead class="table-light"><tr><th>Tiket & Tanggal</th><th>Pelapor & Lokasi</th><th>Isi Laporan & Tanggapan</th><th>Status</th><th class="text-end">Aksi</th></tr></thead>' +
          '<tbody>' + (list.map(function (ad) {
            return '<tr>' +
              '<td class="small"><strong>' + esc(ad.id) + '</strong><br><span class="text-muted">' + esc(ad.tanggal) + '</span></td>' +
              '<td class="small"><strong>' + esc(ad.nama) + '</strong><br><span class="text-muted">' + esc(ad.jenis || 'Aspirasi') + ' • ' + esc(ad.topik) + '</span><br><span class="text-muted"><i class="bi bi-geo-alt"></i> ' + esc(ad.lokasi || '-') + '</span>' + (ad.kontak && ad.kontak !== '-' ? '<br><span class="text-success">WA/HP: ' + esc(ad.kontak) + '</span>' : '') + '</td>' +
              '<td class="small" style="max-width:300px">' +
                '<div class="mb-1">' + esc(ad.pesan) + '</div>' +
                (ad.tanggapan ? '<div class="p-2 rounded bg-success-subtle text-dark"><strong>Tanggapan:</strong> ' + esc(ad.tanggapan) + '</div>' : '<span class="text-muted fst-italic">Belum ada tanggapan</span>') +
              '</td>' +
              '<td><select class="form-select form-select-sm" data-status-adu="' + esc(ad.id) + '">' +
                ['Diterima', 'Ditinjau', 'Dalam Tindak Lanjut', 'Selesai'].map(function (st) {
                  return '<option' + (ad.status === st ? ' selected' : '') + '>' + st + '</option>';
                }).join('') +
              '</select></td>' +
              '<td class="text-end">' +
                '<button class="btn btn-sm btn-outline-primary me-1" data-reply-adu="' + esc(ad.id) + '" title="Beri Tanggapan"><i class="bi bi-reply"></i></button>' +
                '<button class="btn btn-sm btn-outline-danger" data-del-adu-tab="' + esc(ad.id) + '" title="Hapus"><i class="bi bi-trash"></i></button>' +
              '</td>' +
            '</tr>';
          }).join('') || '<tr><td colspan="5" class="text-center text-muted py-4">Belum ada aspirasi atau pengaduan masuk.</td></tr>') + '</tbody>' +
        '</table></div>' +
      '</div>';

    el.querySelectorAll('[data-status-adu]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var d = window.SiteStore.getData();
        d.pengaduan = d.pengaduan.map(function (x) {
          if (x.id === sel.getAttribute('data-status-adu')) x.status = sel.value;
          return x;
        });
        window.SiteStore.saveData(d);
        showToast('Status laporan diperbarui menjadi "' + sel.value + '".');
      });
    });

    el.querySelectorAll('[data-reply-adu]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-reply-adu');
        var item = list.find(function (x) { return x.id === id; });
        if (!item) return;
        openModal('Tanggapi Laporan ' + item.id,
          '<div class="mb-3 p-3 bg-light rounded-3 small">' +
            '<strong>' + esc(item.nama) + ' (' + esc(item.topik) + '):</strong><br>' + esc(item.pesan) +
          '</div>' +
          '<div class="mb-3">' +
            '<label class="form-label fw-semibold">Status Laporan</label>' +
            '<select class="form-select" name="status">' +
              ['Diterima', 'Ditinjau', 'Dalam Tindak Lanjut', 'Selesai'].map(function (st) {
                return '<option' + (item.status === st ? ' selected' : '') + '>' + st + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div>' +
            '<label class="form-label fw-semibold">Tanggapan Resmi Pemerintah Desa</label>' +
            '<textarea class="form-control" name="tanggapan" rows="4" placeholder="Tuliskan tindak lanjut atau jawaban untuk pelapor...">' + esc(item.tanggapan || '') + '</textarea>' +
          '</div>',
          function (fd) {
            var d = window.SiteStore.getData();
            d.pengaduan = d.pengaduan.map(function (x) {
              if (x.id === id) {
                x.status = fd.get('status');
                x.tanggapan = fd.get('tanggapan');
              }
              return x;
            });
            window.SiteStore.saveData(d);
            closeModal();
            showToast('Tanggapan dan status laporan berhasil disimpan.');
            renderPanel('aspirasi');
          }
        );
      });
    });

    el.querySelectorAll('[data-del-adu-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!confirm('Hapus laporan ini?')) return;
        var d = window.SiteStore.getData();
        d.pengaduan = d.pengaduan.filter(function (x) { return x.id !== btn.getAttribute('data-del-adu-tab'); });
        window.SiteStore.saveData(d);
        showToast('Laporan dihapus.', 'warning');
        renderPanel('aspirasi');
      });
    });
  }

  /* ---------- 9. PENGGUNA & HAK AKSES ---------- */
  function renderPengguna(el, data) {
    var session = getSession();
    if (!session || session.role !== 'Super Admin') {
      el.innerHTML = '<div class="alert alert-warning">Hanya pengguna dengan hak akses <strong>Super Admin</strong> yang dapat mengelola akun pengguna.</div>';
      return;
    }

    el.innerHTML =
      '<div class="village-card card-body-pad">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<h2 class="h5 fw-bold mb-0">Daftar Pengguna & Hak Akses</h2>' +
          '<button type="button" class="btn btn-sm btn-village-primary rounded-pill px-3" id="addUserBtn"><i class="bi bi-person-plus me-1"></i> Tambah Pengguna</button>' +
        '</div>' +
        '<div class="table-responsive"><table class="table table-hover align-middle mb-0">' +
          '<thead class="table-light"><tr><th>Username</th><th>Nama Lengkap</th><th>Hak Akses</th><th>Status</th><th class="text-end">Aksi</th></tr></thead>' +
          '<tbody>' + data.users.map(function (u) {
            return '<tr><td class="fw-semibold">' + esc(u.username) + '</td><td>' + esc(u.nama) + '</td>' +
              '<td><span class="badge bg-primary-subtle text-primary">' + esc(u.role) + '</span></td>' +
              '<td>' + (u.aktif ? '<span class="badge bg-success">Aktif</span>' : '<span class="badge bg-secondary">Nonaktif</span>') + '</td>' +
              '<td class="text-end"><button class="btn btn-sm btn-outline-primary me-1" data-edit-usr="' + esc(u.id) + '"><i class="bi bi-pencil"></i></button>' +
              (u.username !== 'admin' ? '<button class="btn btn-sm btn-outline-danger" data-del-usr="' + esc(u.id) + '"><i class="bi bi-trash"></i></button>' : '') +
              '</td></tr>';
          }).join('') + '</tbody>' +
        '</table></div>' +
      '</div>';

    function openUserForm(item) {
      var isEdit = !!item;
      var u = item || { username: '', password: '', nama: '', role: 'Editor Konten', aktif: true };
      openModal(isEdit ? 'Edit Pengguna' : 'Tambah Pengguna Baru',
        '<div class="row g-3">' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Username</label><input class="form-control" name="username" value="' + esc(u.username) + '" ' + (u.username === 'admin' ? 'readonly' : 'required') + '></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Kata Sandi</label><input class="form-control" name="password" value="' + esc(u.password) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Nama Lengkap</label><input class="form-control" name="nama" value="' + esc(u.nama) + '" required></div>' +
          '<div class="col-md-6"><label class="form-label fw-semibold">Hak Akses (Role)</label><select class="form-select" name="role"><option' + (u.role === 'Super Admin' ? ' selected' : '') + '>Super Admin</option><option' + (u.role === 'Editor Konten' ? ' selected' : '') + '>Editor Konten</option><option' + (u.role === 'Operator Layanan' ? ' selected' : '') + '>Operator Layanan</option></select></div>' +
          '<div class="col-12"><div class="form-check"><input class="form-check-input" type="checkbox" name="aktif" id="chkAktif"' + (u.aktif ? ' checked' : '') + '><label class="form-check-label" for="chkAktif">Akun Aktif</label></div></div>' +
        '</div>',
        function (fd) {
          var d = window.SiteStore.getData();
          var obj = {
            id: isEdit ? u.id : window.SiteStore.uid('usr'),
            username: fd.get('username').trim(),
            password: fd.get('password'),
            nama: fd.get('nama'),
            role: fd.get('role'),
            aktif: fd.get('aktif') === 'on'
          };
          if (isEdit) d.users = d.users.map(function (x) { return x.id === u.id ? obj : x; });
          else d.users.push(obj);
          window.SiteStore.saveData(d);
          closeModal();
          showToast('Data pengguna disimpan.');
          renderPanel('pengguna');
        }
      );
    }

    document.getElementById('addUserBtn').addEventListener('click', function () { openUserForm(null); });
    el.querySelectorAll('[data-edit-usr]').forEach(function (b) { b.addEventListener('click', function () { openUserForm(data.users.find(function (x) { return x.id === b.getAttribute('data-edit-usr'); })); }); });
    el.querySelectorAll('[data-del-usr]').forEach(function (b) { b.addEventListener('click', function () { if (!confirm('Hapus pengguna ini?')) return; var d = window.SiteStore.getData(); d.users = d.users.filter(function (x) { return x.id !== b.getAttribute('data-del-usr'); }); window.SiteStore.saveData(d); renderPanel('pengguna'); }); });
  }

  /* ---------- INIT & AUTH ---------- */
  function enterDashboard(user) {
    document.getElementById('adminLoginScreen').classList.add('d-none');
    document.getElementById('adminAppShell').classList.remove('d-none');
    document.getElementById('adminUserBadge').innerHTML = '<i class="bi bi-person-check-fill me-1"></i>' + esc(user.nama) + ' (' + esc(user.role) + ')';
    var usersBtn = document.getElementById('navUsersBtn');
    if (usersBtn) usersBtn.classList.toggle('d-none', user.role !== 'Super Admin');
    renderPanel('ringkasan');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var existing = getSession();
    if (existing) enterDashboard(existing);

    document.getElementById('adminLoginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var uname = document.getElementById('loginUsername').value.trim();
      var pass = document.getElementById('loginPassword').value;
      var err = document.getElementById('loginError');
      var data = window.SiteStore.getData();

      var matched = data.users.find(function (u) {
        return u.username === uname && u.password === pass && u.aktif;
      });
      if (!matched) {
        err.textContent = 'Username atau kata sandi salah, atau akun tidak aktif.';
        err.classList.remove('d-none');
        return;
      }
      err.classList.add('d-none');
      setSession({ id: matched.id, username: matched.username, nama: matched.nama, role: matched.role });
      enterDashboard(matched);
    });

    document.getElementById('adminLogoutBtn').addEventListener('click', function () {
      clearSession();
      window.location.reload();
    });

    document.querySelectorAll('#adminSidebarNav .admin-nav-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderPanel(btn.getAttribute('data-panel'));
      });
    });

    var quickJump = document.getElementById('adminQuickJump');
    if (quickJump) {
      quickJump.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        var q = quickJump.value.trim().toLowerCase();
        var map = { beranda: 'landing', landing: 'landing', hero: 'landing', berita: 'berita', agenda: 'berita', profil: 'profil', potensi: 'potensi', peta: 'peta', umkm: 'umkm', galeri: 'galeri', layanan: 'pelayanan', pelayanan: 'pelayanan', surat: 'pelayanan', aspirasi: 'aspirasi', aduan: 'aspirasi', pengaduan: 'aspirasi', user: 'pengguna', pengguna: 'pengguna' };
        var target = Object.keys(map).find(function (k) { return q.indexOf(k) !== -1; });
        if (target) {
          renderPanel(map[target]);
          quickJump.value = '';
        }
      });
    }

    var notifBtn = document.getElementById('adminNotifBtn');
    if (notifBtn) {
      notifBtn.addEventListener('click', function () {
        renderPanel('aspirasi');
      });
    }

    document.getElementById('adminModalForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (typeof activeModalHandler === 'function') {
        activeModalHandler(new FormData(e.target));
      }
    });
  });
})(window, document);
