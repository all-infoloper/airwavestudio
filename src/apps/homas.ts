import type { StudioApp } from './types';

const homas: StudioApp = {
  order: 2,
  slug: 'homas',
  name: 'Homas',
  shortTagline:
    'Inventaris barang rumah tangga, estimasi habis stok, dan tagihan rutin.',
  kind: 'app',
  categoryLabel: 'Utilitas · Produktivitas',
  version: '2.4',
  releaseStatus: 'Aktif di Google Play',
  contentRating: 'Semua Umur',
  androidMin: 'Android 8.0+',
  storageMode: 'SQLite Lokal (Offline)',
  adsLabel: 'Google AdMob',
  packageName: 'com.airwavestudio.homas',
  playStoreUrl:
    'https://play.google.com/store/apps/details?id=com.airwavestudio.homas',
  icon: '/src/assets/images/icon_homas_1798705935349.jpg',
  iconScaleClass: 'scale-[1.16]',
  iconBgClass: 'bg-[#0F766E]',
  banner: '/src/assets/images/banner_homas_1798705936260.jpg',
  summary:
    'Catat stok barang rumah tangga dan tagihan bulanan secara rapi. Hitung estimasi habis berdasarkan takaran nyata, simpan data 100% lokal di perangkat, dan cadangkan opsional ke Google Drive Anda.',
  aboutParagraphs: [
    'Homas membantu keluarga mencegah stok rumah tangga habis mendadak, belanja ganda, atau bahan kedaluwarsa di sudut rak. Cukup catat isi bersih dan takaran harian, aplikasi akan memperkirakan kapan barang perlu diisi ulang.',
    'Semua data tersimpan di database SQLite internal perangkat tanpa wajib membuat akun. Saat Anda ingin mencadangkan data, sinkronisasi ke Google Drive dan ekspor file JSON/CSV dapat dilakukan langsung atas kendali Anda sendiri.',
    'Fitur inti tetap berjalan offline tanpa biaya langganan bulanan. Iklan Google AdMob tampil secara opsional (seperti rewarded ad) dan tersedia opsi pembelian satu kali untuk menghilangkan iklan.',
  ],
  features: [
    {
      number: '01',
      title: 'Prediksi Habis Berbasis Takaran',
      description:
        'Estimasi hari tersisa dihitung secara matematis dari netto dibagi takaran dan frekuensi pemakaian harian, bukan tebakan acak.',
    },
    {
      number: '02',
      title: 'Stok Aktif, Cadangan & Daftar Belanja',
      description:
        'Bedakan barang yang sedang dipakai dan stok cadangan di lemari. Barang yang menipis otomatis masuk ke daftar belanja mingguan.',
    },
    {
      number: '03',
      title: 'Audit Trail & Pengingat Durasi (PAO/EXP)',
      description:
        'Pantau batas kedaluwarsa kosmetik, bumbu, atau perlengkapan rumah serta catat riwayat status: Habis, Dihentikan, Dibuang, atau Dijual.',
    },
    {
      number: '04',
      title: 'Cadangan Mandiri Google Drive & Ekspor',
      description:
        'Ekspor data kapan saja ke format JSON atau CSV. Sinkronisasi Google Drive menggunakan akses terbatas hanya untuk file cadangan Homas.',
    },
  ],
  formulaNotes: [
    {
      title: 'Mode Takaran (Habis Terukur)',
      formula: 'Hari Tersisa = Netto ÷ (Takaran × Frekuensi Harian)',
      example:
        'Contoh beras 5.000g dengan takaran 150g × 2 kali/hari ≈ 16,6 hari.',
    },
    {
      title: 'Mode Durasi (Rentang Pakai / PAO)',
      formula: 'Peringatan bertahap pada sisa 30%, 15%, dan 0%',
      example:
        'Cocok untuk produk perawatan setelah dibuka, filter air, oli motor, atau galon.',
    },
  ],
  disclaimer:
    'Kategori obat-obatan, vitamin, dan antiseptik di dalam Homas hanya berfungsi sebagai pencatatan jumlah fisik dan pengingat tanggal kedaluwarsa (EXP/PAO). Homas bukan perangkat medis dan tidak memberikan nasihat atau dosis klinis.',
  dataSafety: [
    {
      title: 'Arsitektur local-first (SQLite)',
      detail:
        'Seluruh catatan stok, harga, lokasi rak, dan tagihan tersimpan di sandbox lokal Android Anda.',
    },
    {
      title: 'Tanpa server database developer',
      detail:
        'Airwave Studio tidak menyimpan atau menjual data inventaris maupun keuangan rumah tangga Anda.',
    },
    {
      title: 'Izin Google Drive opsional & terbatas',
      detail:
        'Hanya aktif bila Anda menekan tombol cadangan dan tidak membaca file pribadi lain di Drive Anda.',
    },
    {
      title: 'Iklan Google AdMob opsional',
      detail:
        'Didukung app-ads.txt resmi dengan opsi pembelian satu kali untuk menghapus iklan.',
    },
  ],
  lastUpdated: '31 Desember 2026',
  policySummary:
    'Homas dibangun dengan pendekatan local-first. Seluruh catatan inventaris dan tagihan disimpan di database SQLite perangkat Anda tanpa server pusat milik Airwave Studio.',
  policyArticles: [
    {
      number: '01',
      title: 'Kedaulatan Data Lokal Penuh',
      content:
        'Semua data inventaris barang, lokasi ruangan/rak, nominal harga, dan tagihan rutin disimpan secara lokal di database SQLite dalam sandbox internal Android perangkat Anda. Aplikasi tidak mewajibkan login akun dan mendukung ekspor mandiri ke format .json dan .csv kapan saja.',
    },
    {
      number: '02',
      title: 'Tidak Ada Server Telemetri Studio',
      content:
        'Airwave Studio tidak mengoperasikan server database pusat untuk menyimpan isi inventaris atau keuangan rumah tangga Anda. Kami tidak mengumpulkan, menjual, atau membagikan catatan pribadi Anda kepada pihak ketiga.',
    },
    {
      number: '03',
      title: 'Izin Akses & Cadangan Google Drive (Opsional)',
      content:
        'Jika Anda secara sadar mengaktifkan fitur cadangan ke Google Drive atau Sheets, akses hanya berjalan saat Anda memulai proses sinkronisasi. Homas menggunakan restricted scope sesuai Google API User Data Policy sehingga tidak dapat membaca, mengubah, atau menghapus file pribadi lain di Google Drive Anda.',
    },
    {
      number: '04',
      title: 'Monetisasi & Iklan Google AdMob',
      content:
        'Fitur pencatatan utama, pengingat, dan ekspor data tetap tersedia gratis tanpa langganan paksa. Homas menggunakan Google AdMob untuk penayangan iklan opsional (seperti rewarded ad) dan menyediakan opsi pembelian satu kali untuk menghapus iklan.',
      bullets: [
        'SDK Google Mobile Ads dapat memproses ID Iklan Android (AAID) dan informasi perangkat dasar sesuai kebijakan privasi Google.',
        'Anda dapat mengatur atau mereset ID Iklan melalui Pengaturan Android > Privasi / Google > Iklan.',
      ],
    },
    {
      number: '05',
      title: 'Audit Trail & Transparansi Kalkulasi',
      content:
        'Estimasi kehabisan stok dihitung secara deterministik menggunakan parameter yang Anda masukkan sendiri. Barang yang melewati estimasi habis tidak akan dihapus diam-diam dan akan dipindahkan ke riwayat status (Habis, Dihentikan, Dibuang, atau Dijual).',
    },
    {
      number: '06',
      title: 'Penafian Kategori Obat & Kesehatan',
      content:
        'Pencatatan obat, vitamin, atau antiseptik di dalam Homas semata-mata digunakan untuk mengelola stok fisik dan pengingat masa kedaluwarsa. Aplikasi ini bukan alat medis diagnostik dan bukan pengganti saran tenaga kesehatan profesional.',
    },
    {
      number: '07',
      title: 'Mekanisme Penghapusan Data',
      content:
        'Anda memegang kendali penuh atas data Anda. Buka Pengaturan Android > Aplikasi > Homas > Penyimpanan > Hapus Data atau lakukan uninstall untuk menghapus seluruh database lokal secara permanen. File cadangan di Google Drive pribadi Anda juga dapat Anda kelola atau hapus langsung dari Drive.',
    },
    {
      number: '08',
      title: 'Kontak Pengembang & Pengaduan Privasi',
      content:
        'Untuk pertanyaan teknis, klarifikasi kebijakan privasi, atau keperluan kepatuhan Google Play Console, silakan hubungi Airwave Studio melalui email resmi: all.infoloper@gmail.com.',
    },
  ],
};

export default homas;
