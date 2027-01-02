import type { StudioApp } from './types';

const kotanomics: StudioApp = {
  order: 1,
  slug: 'kotanomics',
  name: 'Kotanomics',
  shortTagline:
    'Simulasi kota pulau 2D dengan warga berprofesi dan ekonomi dinamis.',
  kind: 'game',
  categoryLabel: 'Game · Simulasi',
  version: '1.0',
  releaseStatus: 'Tahap Pengujian',
  contentRating: 'Semua Umur',
  androidMin: 'Android 8.0+',
  storageMode: 'Lokal di Perangkat',
  adsLabel: 'Google AdMob',
  packageName: 'airwave.kotanomics',
  playStoreUrl:
    'https://play.google.com/store/apps/details?id=airwave.kotanomics',
  icon: '/assets/aistudio/Logo_Permainan_Kota_dan_Pertumbuhan_Ekonomi_64efc394.png',
  iconScaleClass: 'scale-100',
  iconBgClass: 'bg-[#1F8DFF]',
  banner: '/src/assets/images/banner_kota_hidup_1798705934139.jpg',
  summary:
    'Bangun dan kelola kota pulau 2D yang hidup: warga memiliki profesi nyata, membuka usaha sendiri, menggunakan transportasi, dan merespons kebijakan fiskal-moneter Anda.',
  aboutParagraphs: [
    'Kotanomics adalah game simulasi tata kota pulau 2D tempat setiap petak lahan berkembang mengikuti dinamika warga dan ekonomi. Atur keseimbangan hunian, ketahanan pangan, lapangan kerja, dan fasilitas publik agar kota tetap makmur.',
    'Warga bergerak sesuai profesi dan tempat tinggalnya, memanfaatkan jalan kaki, bus, motor, atau mobil. Saat ekonomi kota tumbuh, warga dapat membuka usaha mandiri seperti warung, kafe, dan bengkel secara otomatis.',
    'Pantau kebahagiaan warga, nilai properti, dan jurnal kota langsung dari perangkat Anda tanpa perlu membuat akun atau koneksi internet terus-menerus.',
  ],
  features: [
    {
      number: '01',
      title: 'Warga Berprofesi & Usaha Mandiri',
      description:
        'Setiap warga memiliki pekerjaan dan rutinitas harian. Ketika kondisi kota sehat, usaha mandiri seperti warung, kafe, dan bengkel muncul otomatis.',
    },
    {
      number: '02',
      title: 'Ekonomi & Kebijakan Fiskal-Moneter',
      description:
        'Kelola anggaran kota, biaya perawatan bangunan, serta kebijakan fiskal-moneter untuk menjaga pertumbuhan tetap stabil dan warga tetap sejahtera.',
    },
    {
      number: '03',
      title: 'Ragam Bangunan & Transportasi',
      description:
        'Bangun hunian bertingkat, sawah, tambak ikan, pasar, sekolah, rumah sakit, hingga stadion dengan moda jalan kaki, bus, motor, dan mobil.',
    },
    {
      number: '04',
      title: 'Peta Overlay & Simpan Progres Lokal',
      description:
        'Gunakan mode peta Normal, Bahagia, dan Properti untuk membaca kebutuhan kota. Progres permainan tersimpan langsung di penyimpanan perangkat.',
    },
  ],
  buildingGroups: [
    {
      category: 'Hunian',
      items: ['Rumah', 'Apartemen', 'Villa Elit', 'Menara Hunian'],
    },
    {
      category: 'Pangan',
      items: ['Sawah', 'Peternakan', 'Tambak Ikan'],
    },
    {
      category: 'Kerja & Komersial',
      items: ['Pasar', 'Kantor', 'Pabrik', 'Bank', 'Hotel & Resor', 'Mall'],
    },
    {
      category: 'Publik & Layanan',
      items: [
        'Sekolah',
        'Universitas',
        'Rumah Sakit',
        'Balai Kota',
        'Taman',
        'Terminal Bus',
        'Stadion Kota',
      ],
    },
    {
      category: 'Usaha Otomatis Warga',
      items: ['Warung', 'Kafe', 'Bengkel'],
    },
  ],
  transportModes: ['Jalan kaki', 'Bus kota', 'Sepeda motor', 'Mobil'],
  dataSafety: [
    {
      title: 'Tidak ada pengumpulan data pribadi ke server',
      detail:
        'Tidak mengumpulkan nama asli, email, nomor telepon, lokasi GPS, kontak, foto, file, maupun mikrofon.',
    },
    {
      title: 'Progres tersimpan lokal di perangkat',
      detail:
        'Tata letak kota, slot simpanan, preferensi suara, siklus siang-malam, dan status bonus tersimpan di penyimpanan internal aplikasi.',
    },
    {
      title: 'Iklan Rewarded Ads opsional (Google AdMob)',
      detail:
        'Opsional untuk membuka kecepatan 4×/16× sementara, klaim bonus Toko, atau lanjut saat Game Over.',
    },
    {
      title: 'Pembelian dalam aplikasi opsional',
      detail:
        'Fitur Hapus Iklan diproses aman oleh Google Play Billing tanpa menyimpan data kartu atau rekening Anda.',
    },
  ],
  lastUpdated: '31 Desember 2026',
  policyTitle: 'Kebijakan Privasi — Kotanomics',
  policySummary:
    'Kebijakan Privasi ini menjelaskan bagaimana aplikasi Kotanomics mengelola informasi saat Anda menggunakan aplikasi ini.',
  credits: [
    {
      id: 'sfx_level_up',
      title: '320655__rhodesmas__level-up-01.mp3',
      author: 'shinephoenixstormcrow',
      url: 'https://freesound.org/s/337049/',
      license: 'Attribution 3.0',
    },
    {
      id: 'sfx_tap_ui',
      title: 'menu click 1',
      author: 'Tissman',
      url: 'https://freesound.org/s/531852/',
      license: 'Creative Commons 0',
    },
    {
      id: 'sfx_demolish',
      title: 'SYS_undo',
      author: 'MirMaximus',
      url: 'https://freesound.org/s/865583/',
      license: 'Creative Commons 0',
    },
    {
      id: 'sfx_build',
      title: 'Pop 1',
      author: 'theplax',
      url: 'https://freesound.org/s/545201/',
      license: 'Attribution 4.0',
    },
    {
      id: 'sfx_coin',
      title: 'Video Game Coin',
      author: 'harrietniamh',
      url: 'https://freesound.org/s/415083/',
      license: 'Attribution 4.0',
    },
    {
      id: 'sfx_alert',
      title: 'Alert, synth (Wood and Stone UI Sounds)',
      author: 'packsmithy',
      url: 'https://freesound.org/s/876763/',
      license: 'Attribution 4.0',
    },
  ],
  policyArticles: [
    {
      number: '01',
      title: 'Informasi yang Kami Kumpulkan',
      content:
        'Pengembang Kotanomics tidak mengumpulkan, menyimpan di server pribadi, atau menjual data pribadi Anda seperti nama asli, alamat email, nomor telepon, lokasi GPS, kontak, foto, file penyimpanan, maupun rekaman mikrofon. Seluruh progres permainan (tata letak kota, slot simpanan, preferensi suara, siklus siang-malam, dan status bonus dalam game) disimpan secara lokal di perangkat Anda menggunakan penyimpanan internal aplikasi.',
    },
    {
      number: '02',
      title: 'Iklan & Layanan Pihak Ketiga (Google AdMob)',
      content:
        'Untuk mendukung pengembangan aplikasi, Kotanomics dapat menampilkan iklan Rewarded Ads opsional melalui layanan pihak ketiga Google AdMob (misalnya untuk membuka fitur kecepatan 4×/16× sementara, klaim bonus Toko, atau melanjutkan permainan saat Game Over). Google AdMob dapat secara otomatis mengumpulkan dan memproses informasi berikut sesuai kebijakan mereka sendiri:',
      bullets: [
        'Advertising ID (ID Iklan Android)',
        'Informasi perangkat dasar (model perangkat, versi OS, bahasa)',
        'Informasi jaringan & alamat IP (untuk penayangan iklan, pencegahan penipuan, dan analitik performa iklan)',
        'Data interaksi dengan iklan',
      ],
      links: [
        {
          label: 'Kebijakan Privasi Google',
          url: 'https://policies.google.com/privacy',
        },
        {
          label: 'Cara Google mengelola data iklan',
          url: 'https://policies.google.com/technologies/ads',
        },
      ],
    },
    {
      number: '03',
      title: 'Pembelian Dalam Aplikasi (Google Play Billing)',
      content:
        'Jika Anda memilih fitur Hapus Iklan (pembelian dalam aplikasi opsional), seluruh transaksi pembayaran diproses secara aman oleh Google Play. Pengembang tidak menerima atau menyimpan detail kartu kredit, rekening bank, maupun metode pembayaran Anda.',
      links: [
        {
          label: 'Ketentuan Layanan Google Play',
          url: 'https://play.google.com/intl/id/about/play-terms/',
        },
      ],
    },
    {
      number: '04',
      title: 'Izin Aplikasi',
      content:
        'Kotanomics hanya menggunakan izin minimum yang diperlukan. Aplikasi ini tidak meminta izin kamera, mikrofon, lokasi, kontak, telepon, atau penyimpanan eksternal.',
      bullets: [
        'INTERNET dan ACCESS_NETWORK_STATE: digunakan untuk memuat iklan Google AdMob dan layanan Google Play.',
      ],
    },
    {
      number: '05',
      title: 'Kontrol Pengguna & Penghapusan Data',
      content: 'Anda memiliki kendali penuh atas data Anda:',
      bullets: [
        'Hapus data game: Gunakan fitur Hapus Slot di dalam aplikasi, atau buka Pengaturan Android → Aplikasi → Kotanomics → Penyimpanan → Hapus Data, atau copot pemasangan (uninstall) aplikasi.',
        'Atur ulang atau batasi ID Iklan: Buka Pengaturan Android → Google → Iklan untuk mengatur ulang atau menghapus ID Iklan perangkat Anda.',
      ],
    },
    {
      number: '06',
      title: 'Privasi Anak-Anak',
      content:
        'Kotanomics adalah game simulasi umum dan tidak secara sengaja mengumpulkan informasi pribadi langsung dari anak-anak di bawah usia 13 tahun. Jika Anda adalah orang tua atau wali dan memiliki pertanyaan terkait data yang diproses oleh layanan iklan pihak ketiga, silakan hubungi kami.',
    },
    {
      number: '07',
      title: 'Perubahan Kebijakan Privasi',
      content:
        'Kami dapat memperbarui Kebijakan Privasi ini sewaktu-waktu seiring pembaruan fitur atau penyesuaian kebijakan Google Play. Setiap perubahan akan ditampilkan di halaman ini beserta tanggal pembaruan terbaru.',
    },
    {
      number: '08',
      title: 'Hubungi Kami',
      content:
        'Jika Anda memiliki pertanyaan, masukan, atau permintaan terkait Kebijakan Privasi ini, silakan hubungi Email: all.infoloper@gmail.com.',
    },
  ],
};

export default kotanomics;
