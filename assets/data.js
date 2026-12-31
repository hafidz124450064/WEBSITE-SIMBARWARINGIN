/**
 * Data Store & Default Placeholder Content
 * Website Resmi Desa Simbar Waringin, Kec. Trimurjo, Kab. Lampung Tengah, Prov. Lampung
 *
 * Catatan: Informasi resmi (demografi, perangkat desa, sejarah, kontak resmi)
 * menggunakan data contoh/placeholder yang dapat diperbarui sepenuhnya melalui Dashboard Admin.
 */

(function (window) {
  'use strict';

  var STORAGE_KEY = 'simbar_waringin_portal_data_v10';

  var DEFAULT_DATA = {
    site: {
      namaDesa: 'Desa Simbar Waringin',
      kecamatan: 'Kecamatan Trimurjo',
      kabupaten: 'Kabupaten Lampung Tengah',
      provinsi: 'Provinsi Lampung',
      tagline: 'Desa Digital yang Guyub, Mandiri, dan Melayani',
      heroSubtitle: 'Pusat informasi resmi, publikasi kegiatan masyarakat, promosi potensi dan UMKM lokal, serta layanan administrasi terpadu Desa Simbar Waringin.',
      heroImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85',
      whatsappNumber: '',
      whatsappDisplay: '',
      email: 'pemdes@simbarwaringin-contoh.desa.id',
      alamatKantor: 'Jl. Raya Desa Simbar Waringin (Placeholder Alamat Kantor), Kec. Trimurjo, Kab. Lampung Tengah, Lampung',
      jamOperasional: 'Senin – Jumat, 08.00 – 15.00 WIB',
      mapsQuery: 'Simbar+Waringin,+Kec.+Trimurjo,+Kabupaten+Lampung+Tengah,+Lampung',
      mapsShareUrl: 'https://maps.app.goo.gl/sG4cm2N4AiKsiK326',
      mapsEmbedUrl: 'https://www.google.com/maps?q=-5.1293534,105.248737&z=14&output=embed'
    },

    landing: {
      heroEyebrow: 'PORTAL RESMI PEMERINTAH DESA',
      showSambutan: true,
      showStats: true,
      showLayanan: true,
      showPotensi: true,
      showUmkm: true,
      showBerita: true,
      layananTitle: 'Layanan Administrasi Warga',
      potensiTitle: 'Sumber Daya & Potensi Unggulan',
      umkmTitle: 'Direktori Usaha Masyarakat',
      beritaTitle: 'Berita & Pengumuman'
    },

    sambutan: {
      namaKades: '[Nama Kepala Desa — Contoh]',
      jabatan: 'Kepala Desa Simbar Waringin',
      foto: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
      kutipan: 'Transparansi informasi dan kemudahan pelayanan adalah wujud nyata pengabdian kami bagi seluruh warga Desa Simbar Waringin.',
      isi: 'Assalamu’alaikum Warahmatullahi Wabarakatuh. Selamat datang di website resmi Desa Simbar Waringin, Kecamatan Trimurjo, Kabupaten Lampung Tengah. Portal digital ini hadir sebagai sarana komunikasi antara Pemerintah Desa dan masyarakat, media publikasi pembangunan, serta etalase bagi potensi dan produk UMKM warga. Seluruh data placeholder dapat diperbarui oleh perangkat desa melalui Dashboard Admin.'
    },

    statistik: [
      { id: 'stat-1', label: 'Jumlah Penduduk', nilai: '± 6.000 Jiwa', keterangan: 'Salah satu wilayah padat di Kec. Trimurjo', icon: 'bi-people-fill' },
      { id: 'stat-2', label: 'Kepala Keluarga', nilai: '[Contoh: — KK]', keterangan: 'Data resmi menunggu pembaruan Admin', icon: 'bi-houses-fill' },
      { id: 'stat-3', label: 'Luas Wilayah', nilai: '489,65 Ha', keterangan: 'Wilayah administrasi Simbarwaringin', icon: 'bi-map-fill' },
      { id: 'stat-4', label: 'Indeks Pertanaman', nilai: 'Hingga 220%', keterangan: 'Didukung irigasi Way Sekampung & Limpakdau', icon: 'bi-diagram-3-fill' }
    ],

    profil: {
      sejarah: 'Bagian ini merupakan tempat untuk menuliskan sejarah berdirinya Desa Simbar Waringin, Kecamatan Trimurjo, Kabupaten Lampung Tengah secara resmi. Silakan lengkapi narasi sejarah, tahun berdiri, asal-usul nama desa, dan tonggak perkembangan desa melalui menu Manajemen Profil Desa di Dashboard Admin agar informasi yang tampil selalu akurat dan terverifikasi.',
      visi: '[Contoh Visi] Terwujudnya Desa Simbar Waringin yang Maju, Mandiri, Sejahtera, dan Berbudaya Gotong Royong melalui Tata Kelola Pemerintahan yang Transparan.',
      misi: [
        '[Contoh Misi 1] Meningkatkan kualitas pelayanan administrasi publik yang cepat, ramah, dan transparan.',
        '[Contoh Misi 2] Mengembangkan potensi pertanian, perkebunan, dan ekonomi kreatif berbasis UMKM warga.',
        '[Contoh Misi 3] Memperkuat infrastruktur desa serta menjaga kerukunan dan budaya gotong royong.',
        '[Contoh Misi 4] Mendorong pemanfaatan teknologi informasi dalam tata kelola pemerintahan desa.'
      ],
      geografis: {
        deskripsi: 'Desa Simbar Waringin terletak di wilayah Kecamatan Trimurjo, Kabupaten Lampung Tengah, Provinsi Lampung. Kondisi geografis, ketinggian wilayah, serta batas-batas resmi desa dapat diperbarui oleh administrator.',
        batasUtara: '[Contoh: Berbatasan dengan Desa ...]',
        batasSelatan: '[Contoh: Berbatasan dengan Desa ...]',
        batasTimur: '[Contoh: Berbatasan dengan Desa ...]',
        batasBarat: '[Contoh: Berbatasan dengan Desa ...]'
      },
      pemerintahan: [
        { id: 'org-1', nama: '[Nama Kepala Desa]', jabatan: 'Kepala Desa', periode: 'Periode Jabatan', foto: '' },
        { id: 'org-2', nama: '[Nama Sekretaris Desa]', jabatan: 'Sekretaris Desa', periode: 'Perangkat Desa', foto: '' },
        { id: 'org-3', nama: '[Nama Kaur Keuangan]', jabatan: 'Kaur Keuangan', periode: 'Perangkat Desa', foto: '' },
        { id: 'org-4', nama: '[Nama Kaur Umum & Perencanaan]', jabatan: 'Kaur Umum & Perencanaan', periode: 'Perangkat Desa', foto: '' },
        { id: 'org-5', nama: '[Nama Kasi Pemerintahan]', jabatan: 'Kasi Pemerintahan', periode: 'Perangkat Desa', foto: '' },
        { id: 'org-6', nama: '[Nama Kasi Kesejahteraan & Pelayanan]', jabatan: 'Kasi Kesejahteraan & Pelayanan', periode: 'Perangkat Desa', foto: '' }
      ],
      demografi: [
        { id: 'dem-1', kategori: 'Laki-laki', jumlah: '[Data Contoh]', persentase: '—%' },
        { id: 'dem-2', kategori: 'Perempuan', jumlah: '[Data Contoh]', persentase: '—%' },
        { id: 'dem-3', kategori: 'Usia Produktif (15–64 th)', jumlah: '[Data Contoh]', persentase: '—%' },
        { id: 'dem-4', kategori: 'Mata Pencaharian Utama (Petani/Pekebun)', jumlah: '[Data Contoh]', persentase: '—%' },
        { id: 'dem-5', kategori: 'Pelaku Usaha / UMKM & Jasa', jumlah: '[Data Contoh]', persentase: '—%' }
      ],
      visualisasi: {
        catatan: 'Angka di bawah adalah data contoh/simulasi visualisasi (berdasarkan perkiraan ±6.000 jiwa). Perbarui dengan angka resmi melalui Dashboard Admin.',
        jenisKelamin: [
          { label: 'Laki-laki (Contoh)', nilai: 3020 },
          { label: 'Perempuan (Contoh)', nilai: 2980 }
        ],
        kelompokUsia: [
          { label: '0–14 Th (Anak)', nilai: 1420 },
          { label: '15–24 Th (Remaja/Pemuda)', nilai: 1050 },
          { label: '25–44 Th (Produktif Awal)', nilai: 1860 },
          { label: '45–64 Th (Produktif Lanjut)', nilai: 1190 },
          { label: '65+ Th (Lansia)', nilai: 480 }
        ],
        pendidikan: [
          { label: 'Belum/Tidak Sekolah', nilai: 420 },
          { label: 'SD / Sederajat', nilai: 1580 },
          { label: 'SMP / Sederajat', nilai: 1410 },
          { label: 'SMA / SMK Sederajat', nilai: 1920 },
          { label: 'Diploma / Sarjana (D1–S2)', nilai: 670 }
        ],
        pekerjaan: [
          { label: 'Petani / Pekebun', nilai: 1640 },
          { label: 'Pedagang / UMKM', nilai: 680 },
          { label: 'Buruh / Karyawan Swasta', nilai: 590 },
          { label: 'Peternak / Perikanan', nilai: 310 },
          { label: 'ASN / TNI / Polri / Guru', nilai: 240 },
          { label: 'Pelajar / Ibu Rumah Tangga / Lainnya', nilai: 2540 }
        ]
      }
    },

    potensi: [
      {
        id: 'pot-1',
        kategori: 'Pertanian',
        judul: 'Sentra Produksi Padi & Irigasi Teknis',
        ringkasan: 'Lumbung padi andalan Lampung Tengah dengan dukungan irigasi Way Sekampung & Limpakdau.',
        deskripsi: 'Simbarwaringin merupakan sentra produksi beras di Kec. Trimurjo dengan luas wilayah 489,65 Ha. Selain padi, lahan dimanfaatkan untuk jagung, semangka, melon, pepaya, dan ketimun. Perbaikan irigasi melalui program P3-TGAI BBWS Mesuji Sekampung mendorong indeks pertanaman (IP) hingga 220%.',
        gambar: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'pot-2',
        kategori: 'Peternakan',
        judul: 'Budidaya Itik Petelur Semi-Intensif',
        ringkasan: 'Komoditas unggulan peternakan unggas dengan memanfaatkan pakan dedak penggilingan padi.',
        deskripsi: 'Ketersediaan pakan lokal seperti dedak hasil sampingan penggilingan padi menjadikan ternak itik petelur sebagai penopang ekonomi keluarga yang efisien lahan dan menguntungkan.',
        gambar: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'pot-3',
        kategori: 'Ekonomi',
        judul: 'Ekonomi Kreatif & Pasar Tradisional',
        ringkasan: 'Kerajinan limbah klobot jagung serta Pasar Tradisional Simbarwaringin sebagai pusat dagang.',
        deskripsi: 'Masyarakat mengembangkan kerajinan bernilai jual dari limbah kulit (klobot) jagung. Pasar Tradisional Simbarwaringin menjadi pusat perputaran ekonomi warga untuk memasarkan hasil bumi dan jasa rumahan.',
        gambar: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'pot-4',
        kategori: 'Agrowisata',
        judul: 'Agrowisata & Wisata Edukasi Pedesaan',
        ringkasan: 'Wisata edukasi pertanian dan suasana sawah asri dekat perbatasan Kota Metro.',
        deskripsi: 'Bentang alam persawahan hijau dan kehidupan pedesaan yang asri berpotensi menjadi destinasi agrowisata edukasi pertanian dan rekreasi keluarga bagi pengunjung dari kawasan perkotaan seperti Kota Metro.',
        gambar: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80'
      }
    ],

    umkm: [
      {
        id: 'umkm-1',
        namaProduk: 'Olahan Pangan Rumahan (Contoh)',
        kategori: 'Kuliner',
        harga: 'Mulai Rp 15.000 (Contoh)',
        deskripsi: 'Contoh produk kuliner lokal olahan rumahan warga Desa Simbar Waringin. Silakan ganti dengan nama produk, harga, dan deskripsi resmi.',
        pemilik: '[Nama Pemilik Usaha — Contoh]',
        whatsapp: '6281200000001',
        lokasi: 'Dusun I, Desa Simbar Waringin (Contoh)',
        gambar: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
        unggulan: true
      },
      {
        id: 'umkm-2',
        namaProduk: 'Kerajinan Klobot Jagung (Contoh)',
        kategori: 'Kerajinan',
        harga: 'Mulai Rp 25.000 (Contoh)',
        deskripsi: 'Contoh produk ekonomi kreatif kerajinan tangan berbahan limbah kulit (klobot) jagung masyarakat Simbar Waringin.',
        pemilik: '[Nama Pengrajin — Contoh]',
        whatsapp: '6281200000002',
        lokasi: 'Dusun II, Desa Simbar Waringin (Contoh)',
        gambar: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
        unggulan: true
      },
      {
        id: 'umkm-3',
        namaProduk: 'Beras Lokal & Telur Itik (Contoh)',
        kategori: 'Pertanian',
        harga: 'Harga Pasar / Hubungi Penjual',
        deskripsi: 'Contoh produk hasil panen padi lokal dan telur itik petelur segar dari petani serta peternak Desa Simbar Waringin.',
        pemilik: '[Nama Kelompok/Petani — Contoh]',
        whatsapp: '6281200000003',
        lokasi: 'Dusun III, Desa Simbar Waringin (Contoh)',
        gambar: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
        unggulan: true
      },
      {
        id: 'umkm-4',
        namaProduk: 'Jasa Jahit & Konveksi Warga (Contoh)',
        kategori: 'Jasa & Lainnya',
        harga: 'Sesuai Pesanan',
        deskripsi: 'Contoh layanan jasa penjahitan dan kebutuhan sandang masyarakat desa. Perbarui data melalui Dashboard Admin.',
        pemilik: '[Nama Pelaku Usaha — Contoh]',
        whatsapp: '6281200000004',
        lokasi: 'Desa Simbar Waringin (Contoh)',
        gambar: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
        unggulan: false
      }
    ],

    berita: [
      {
        id: 'brt-1',
        jenis: 'Berita',
        judul: 'Peluncuran Portal Informasi Digital Desa Simbar Waringin (Contoh)',
        tanggal: '2026-12-28',
        penulis: 'Admin Pemerintah Desa',
        ringkasan: 'Website resmi desa hadir sebagai pusat informasi, transparansi layanan publik, dan promosi UMKM warga Simbar Waringin.',
        isi: 'Pemerintah Desa Simbar Waringin, Kecamatan Trimurjo, Kabupaten Lampung Tengah menghadirkan portal website resmi sebagai langkah menuju pelayanan desa digital yang lebih terbuka dan mudah diakses.\n\nMelalui portal ini, masyarakat dapat mengakses informasi profil desa, persyaratan administrasi surat menyurat, direktori UMKM lokal, potensi desa, hingga agenda kegiatan masyarakat.\n\nCatatan: Artikel ini adalah contoh publikasi awal. Perangkat desa dapat menambah, mengubah, atau menghapus berita melalui Dashboard Admin.',
        gambar: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'brt-2',
        jenis: 'Pengumuman',
        judul: 'Informasi Jam Pelayanan Administrasi Kantor Desa (Contoh)',
        tanggal: '2026-12-22',
        penulis: 'Sekretariat Desa',
        ringkasan: 'Pemberitahuan kepada seluruh warga terkait ketentuan pengurusan surat pengantar dan dokumen kependudukan di Balai Desa.',
        isi: 'Diberitahukan kepada seluruh warga Desa Simbar Waringin bahwa pelayanan administrasi di Kantor Desa dilaksanakan pada hari kerja sesuai jadwal operasional yang berlaku.\n\nWarga diimbau membawa dokumen persyaratan asli dan fotokopi (KTP/KK/Surat Pengantar RT) agar proses penerbitan surat berjalan lebih cepat.\n\nSilakan perbarui isi pengumuman resmi ini melalui Dashboard Admin.',
        gambar: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'brt-3',
        jenis: 'Berita',
        judul: 'Gotong Royong Kebersihan Lingkungan & Saluran Irigasi (Contoh)',
        tanggal: '2026-12-15',
        penulis: 'Kasi Kesejahteraan',
        ringkasan: 'Warga bersama perangkat desa melaksanakan kegiatan kerja bakti membersihkan lingkungan dan saluran air desa.',
        isi: 'Semangat gotong royong terus dijaga oleh masyarakat Desa Simbar Waringin. Dalam kegiatan kerja bakti rutin, warga bersama perangkat desa membersihkan area jalan lingkungan dan saluran irigasi guna menjaga kelancaran aliran air pertanian.\n\nKegiatan seperti ini diharapkan terus mempererat kebersamaan antarwarga.',
        gambar: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=80'
      }
    ],

    agenda: [
      {
        id: 'agd-1',
        judul: 'Musyawarah Perencanaan Pembangunan Desa (Contoh)',
        tanggal: '2027-01-10',
        waktu: '09.00 WIB – Selesai',
        lokasi: 'Balai Desa Simbar Waringin',
        keterangan: 'Agenda contoh. Jadwal resmi musyawarah desa dapat diperbarui melalui Dashboard Admin.'
      },
      {
        id: 'agd-2',
        judul: 'Pelayanan Posyandu Balita & Lansia (Contoh)',
        tanggal: '2027-01-15',
        waktu: '08.30 – 11.30 WIB',
        lokasi: 'Poskesdes / Balai Dusun',
        keterangan: 'Agenda contoh kegiatan kesehatan masyarakat rutin bulanan.'
      },
      {
        id: 'agd-3',
        judul: 'Kerja Bakti Kebersihan Lingkungan Desa (Contoh)',
        tanggal: '2027-01-24',
        waktu: '07.00 – 10.00 WIB',
        lokasi: 'Lingkungan Dusun I – IV',
        keterangan: 'Agenda contoh kegiatan gotong royong warga.'
      }
    ],

    galeri: [
      {
        id: 'gal-1',
        judul: 'Suasana Hamparan Sawah Pedesaan (Contoh)',
        kategori: 'Foto',
        tanggal: '2026-12-20',
        mediaUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
        deskripsi: 'Dokumentasi contoh pemandangan alam pedesaan.'
      },
      {
        id: 'gal-2',
        judul: 'Aktivitas Pertanian Masyarakat (Contoh)',
        kategori: 'Foto',
        tanggal: '2026-12-18',
        mediaUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80',
        deskripsi: 'Dokumentasi contoh kegiatan pertanian warga.'
      },
      {
        id: 'gal-3',
        judul: 'Musyawarah & Kebersamaan Warga (Contoh)',
        kategori: 'Foto',
        tanggal: '2026-12-12',
        mediaUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
        deskripsi: 'Dokumentasi contoh kegiatan pertemuan warga.'
      },
      {
        id: 'gal-4',
        judul: 'Video Profil Potensi Desa (Tautan Contoh)',
        kategori: 'Video',
        tanggal: '2026-12-10',
        mediaUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
        videoLink: 'https://www.youtube.com/',
        deskripsi: 'Placeholder dokumentasi video kegiatan desa. Admin dapat menautkan URL YouTube resmi desa.'
      }
    ],

    layanan: [
      {
        id: 'lay-1',
        nama: 'Surat Keterangan Domisili',
        kategori: 'Kependudukan',
        estimasi: '1 Hari Kerja',
        deskripsi: 'Digunakan sebagai keterangan tempat tinggal resmi warga di wilayah Desa Simbar Waringin.',
        persyaratan: [
          'Surat Pengantar dari Ketua RT/RW setempat',
          'Fotokopi KTP-el pemohon',
          'Fotokopi Kartu Keluarga (KK)',
          'Dokumen pendukung lainnya bila diperlukan'
        ]
      },
      {
        id: 'lay-2',
        nama: 'Surat Keterangan Usaha (SKU)',
        kategori: 'Ekonomi & UMKM',
        estimasi: '1 Hari Kerja',
        deskripsi: 'Surat keterangan resmi bagi pelaku UMKM/warga yang menjalankan usaha di wilayah desa.',
        persyaratan: [
          'Surat Pengantar RT/RW',
          'Fotokopi KTP-el dan Kartu Keluarga',
          'Keterangan jenis usaha dan lokasi tempat usaha'
        ]
      },
      {
        id: 'lay-3',
        nama: 'Surat Pengantar Pembuatan KTP / KK / Akta',
        kategori: 'Administrasi Sipil',
        estimasi: '1 Hari Kerja',
        deskripsi: 'Pengantar resmi desa untuk pengurusan dokumen kependudukan ke tingkat Kecamatan/Disdukcapil.',
        persyaratan: [
          'Surat Pengantar RT/RW',
          'Kartu Keluarga asli / fotokopi',
          'Dokumen pendukung sesuai jenis permohonan (surat nikah/akta lahir/dll)'
        ]
      },
      {
        id: 'lay-4',
        nama: 'Surat Keterangan Tidak Mampu (SKTM)',
        kategori: 'Sosial & Pendidikan',
        estimasi: '1 Hari Kerja',
        deskripsi: 'Layanan surat keterangan untuk keperluan beasiswa, kesehatan, atau bantuan sosial.',
        persyaratan: [
          'Surat Pengantar RT/RW',
          'Fotokopi KTP-el dan Kartu Keluarga',
          'Surat pernyataan kondisi ekonomi (bila diminta petugas)'
        ]
      }
    ],

    formulir: [
      {
        id: 'frm-1',
        nama: 'Formulir Permohonan Surat Keterangan Umum (Contoh)',
        format: 'PDF / DOCX',
        ukuran: 'Placeholder',
        url: '#unduh-belum-tersedia',
        keterangan: 'Tautan unduhan dapat diisi oleh admin dengan link Google Drive atau berkas resmi desa.'
      },
      {
        id: 'frm-2',
        nama: 'Formulir Permohonan Surat Keterangan Usaha (Contoh)',
        format: 'PDF',
        ukuran: 'Placeholder',
        url: '#unduh-belum-tersedia',
        keterangan: 'Tautan unduhan akan aktif setelah berkas resmi diunggah di Dashboard Admin.'
      }
    ],

    pengajuanSurat: [
      {
        id: 'SW-102401',
        jenisSurat: 'Surat Keterangan Domisili',
        namaPemohon: 'Warga Contoh',
        nik: '1802000000000000',
        whatsapp: '081200000000',
        keperluan: 'Keperluan administrasi perbankan (Contoh)',
        tanggal: '2026-12-29',
        status: 'Diproses'
      }
    ],

    pengaduan: [
      {
        id: 'ADU-1021',
        jenis: 'Saran',
        nama: 'Warga Contoh',
        kontak: '081200000000',
        lokasi: 'Dusun I, Simbarwaringin',
        topik: 'Pelayanan Administrasi',
        pesan: 'Contoh aspirasi warga terkait penambahan informasi jadwal pelayanan di papan pengumuman dan website.',
        tanggal: '2026-12-28',
        status: 'Ditinjau',
        tanggapan: 'Terima kasih atas masukannya. Informasi jadwal pelayanan telah ditampilkan di halaman Pelayanan Publik.'
      },
      {
        id: 'ADU-1022',
        jenis: 'Laporan Permasalahan',
        nama: 'Petani Contoh',
        kontak: '-',
        lokasi: 'Saluran Irigasi Selatan',
        topik: 'Irigasi & Pertanian',
        pesan: 'Contoh laporan endapan lumpur pada saluran irigasi tersier menjelang musim tanam.',
        tanggal: '2026-12-29',
        status: 'Dalam Tindak Lanjut',
        tanggapan: 'Laporan diteruskan ke tim gotong royong dan pengelola P3-TGAI untuk dijadwalkan pembersihan.'
      }
    ],

    petaLokasi: [
      { id: 'map-1', nama: 'Pusat Wilayah Simbar Waringin', kategori: 'Fasilitas Umum', lat: -5.1293534, lng: 105.248737, alamat: 'Simbar Waringin, Kec. Trimurjo, Kab. Lampung Tengah', deskripsi: 'Titik koordinat resmi Simbar Waringin sesuai Google Maps.' },
      { id: 'map-2', nama: 'Pasar Tradisional Simbarwaringin (Contoh)', kategori: 'UMKM', lat: -5.1281, lng: 105.2504, alamat: 'Kawasan Pasar Simbarwaringin', deskripsi: 'Pusat perdagangan lokal, hasil bumi, dan produk UMKM warga.' },
      { id: 'map-3', nama: 'Sentra Kerajinan Klobot Jagung (Contoh)', kategori: 'UMKM', lat: -5.1310, lng: 105.2468, alamat: 'Lingkungan Dusun II (Contoh)', deskripsi: 'Lokasi contoh usaha ekonomi kreatif pengolahan limbah kulit jagung.' },
      { id: 'map-4', nama: 'SDN Simbarwaringin (Contoh)', kategori: 'Sekolah', lat: -5.1274, lng: 105.2472, alamat: 'Area Pendidikan Simbarwaringin', deskripsi: 'Titik contoh fasilitas pendidikan dasar masyarakat.' },
      { id: 'map-5', nama: 'Masjid Jami Simbarwaringin (Contoh)', kategori: 'Tempat Ibadah', lat: -5.1299, lng: 105.2498, alamat: 'Pusat Lingkungan Warga', deskripsi: 'Titik contoh sarana peribadatan warga.' },
      { id: 'map-6', nama: 'Poskesdes / Puskesmas Pembantu (Contoh)', kategori: 'Fasilitas Kesehatan', lat: -5.1286, lng: 105.2461, alamat: 'Dekat Balai Desa (Contoh)', deskripsi: 'Titik contoh layanan kesehatan dasar, posyandu, dan KIA.' },
      { id: 'map-7', nama: 'Hamparan Sawah & Irigasi Way Sekampung (Contoh)', kategori: 'Pertanian', lat: -5.1326, lng: 105.2518, alamat: 'Area Persawahan Selatan', deskripsi: 'Lahan pertanian padi dengan dukungan irigasi teknis P3-TGAI.' },
      { id: 'map-8', nama: 'Sentra Budidaya Itik Petelur (Contoh)', kategori: 'Pertanian', lat: -5.1262, lng: 105.2525, alamat: 'Lingkungan Dusun Timur (Contoh)', deskripsi: 'Titik contoh peternakan unggas itik petelur semi-intensif.' }
    ],

    users: [
      {
        id: 'usr-1',
        username: 'admin',
        password: 'simbarwaringin2026',
        nama: 'Administrator Desa',
        role: 'Super Admin',
        aktif: true
      },
      {
        id: 'usr-2',
        username: 'operator',
        password: 'operator2026',
        nama: 'Operator Pelayanan & Berita',
        role: 'Editor Konten',
        aktif: true
      }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeDefaults(saved) {
    var base = clone(DEFAULT_DATA);
    if (!saved || typeof saved !== 'object') return base;
    Object.keys(base).forEach(function (key) {
      if (saved[key] !== undefined && saved[key] !== null) {
        if (Array.isArray(base[key])) {
          base[key] = Array.isArray(saved[key]) ? saved[key] : base[key];
        } else if (typeof base[key] === 'object') {
          base[key] = Object.assign({}, base[key], saved[key]);
        } else {
          base[key] = saved[key];
        }
      }
    });
    return base;
  }

  window.SiteStore = {
    STORAGE_KEY: STORAGE_KEY,
    getDefaultData: function () {
      return clone(DEFAULT_DATA);
    },
    getData: function () {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return clone(DEFAULT_DATA);
        return mergeDefaults(JSON.parse(raw));
      } catch (e) {
        return clone(DEFAULT_DATA);
      }
    },
    saveData: function (data) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return true;
      } catch (e) {
        return false;
      }
    },
    resetData: function () {
      localStorage.removeItem(STORAGE_KEY);
      return clone(DEFAULT_DATA);
    },
    uid: function (prefix) {
      return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
    },
    escapeHtml: function (str) {
      if (str === undefined || str === null) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },
    formatDate: function (isoDate) {
      if (!isoDate) return '-';
      var parts = String(isoDate).split('-');
      if (parts.length !== 3) return isoDate;
      var months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      var m = parseInt(parts[1], 10) - 1;
      return parseInt(parts[2], 10) + ' ' + (months[m] || parts[1]) + ' ' + parts[0];
    }
  };
})(window);
