WEBNEOU adalah Ruang Belajar dan Persiapan Masuk PTN

WEBNEOU adalah platform pembelajaran berbasis web (Educational Technology) yang dirancang untuk membantu siswa mempersiapkan diri menghadapi seleksi masuk Perguruan Tinggi Negeri (PTN), khususnya jalur SNBT (Seleksi Nasional Berdasarkan Tes).

Platform ini mengutamakan kenyamanan belajar jangka panjang dengan antarmuka minimalis, bebas klaim berlebihan, serta analisis perkembangan belajar yang sepenuhnya didasarkan pada aktivitas nyata pengguna.

✨ Fitur Utama

Katalog Materi Terstruktur (7 Subtes Resmi SNBT)
Materi disusun secara sistematis dari tingkat Dasar, Menengah, hingga Lanjutan mengikuti struktur seleksi SNBT SNPMB:

Penalaran Umum (PU): Penalaran Induktif, Deduktif, dan Kuantitatif.

Pengetahuan & Pemahaman Umum (PPU): Makna Kata, Hubungan Semantik, dan Koherensi Paragraf.

Pemahaman Bacaan & Menulis (PBM): Ejaan (EYD V), Kalimat Efektif, dan Ide Pokok.

Pengetahuan Kuantitatif (PK): Aljabar, Geometri Dasar, dan Peluang.

Literasi Bahasa Indonesia (LBI): Pemahaman Teks Informasi dan Teks Sastra.

Literasi Bahasa Inggris (LBE): Main Idea, Inference, Author's Attitude, dan Vocabulary in Context.

Penalaran Matematika (PM): Pemodelan Matematika Kontekstual, Aritmetika Sosial, dan Statistika.

Setiap modul materi dilengkapi dengan ringkasan, tujuan pembelajaran, penjelasan konsep mendalam, contoh penerapan, tips belajar, kesalahan umum yang sering terjadi, rangkuman, serta Mini Drill interaktif di bagian akhir.

Interaksi Bidang Kajian & Pencarian Cerdas

Horizontal Card Carousel: Mendukung navigasi geser sentuh (touch swipe pada perangkat mobile), seret kursor (mouse drag), trackpad, tombol panah navigasi, serta indikator posisi aktif.

Pencarian & Filter: Pencarian langsung berdasarkan judul materi, subtes, kata kunci, serta filter tingkat kesulitan.

Bank Soal & Beragam Mode Latihan

Latihan per Materi (Mini Drill): Soal spesifik yang terikat langsung dengan materi yang baru dipelajari.

Latihan per Bidang Kajian: Fokus pendalaman pada satu subtes tertentu.

Latihan Campuran: Simulasi gabungan lintas subtes secara terstruktur.

Simulasi Berbatas Waktu (Timer): Melatih manajemen waktu pengerjaan layaknya ujian sebenarnya.

Review Kesalahan: Mengumpulkan secara otomatis soal-soal yang pernah salah dijawab agar pengguna dapat mengulang dan mempelajarinya kembali hingga tuntas.

Target PTN & Relasi Program Studi

Mendukung pencarian dan perbandingan minimal 2 pilihan target kampus & program studi.

Mencakup berbagai jenis institusi negeri di Indonesia (Universitas Negeri, Institut Negeri, dan Politeknik Negeri).

Relasi Data Akurat: Daftar program studi yang tampil menyesuaikan secara otomatis dengan perguruan tinggi yang dipilih, disertai keterangan status/sumber referensi resmi (SNPMB / PDDikti) tanpa angka kuota atau passing grade fiktif.

Dashboard Analisis Perkembangan & Gamifikasi Nyata

Nol Data Palsu: Pengguna baru akan melihat empty state yang informatif hingga mulai mengerjakan materi atau latihan soal.

Metrik Pembelajaran: Menampilkan total materi selesai, jumlah soal dikerjakan, persentase akurasi keseluruhan, grafik perkembangan skor, serta pemetaan subtes terkuat dan subtes yang perlu ditingkatkan.

Gamifikasi Sehat: Dilengkapi dengan Daily Learning Streak, sistem Level & XP, Learning Mission harian, dan Achievement yang terhubung langsung dengan progres belajar pengguna.

Sistem Autentikasi & Tema Adaptif

Formulir Bersih: Halaman masuk (Login) dan pendaftaran (Register) dimulai dengan kolom kosong tanpa isian akun contoh, dilengkapi validasi format email, kekuatan/konfirmasi kata sandi, tombol tampilkan/sembunyikan kata sandi, dan persetujuan kebijakan privasi.

Light Mode & Dark Mode: Dua palet warna harmonis dengan kontras tinggi yang nyaman di mata dan menyimpan preferensi tema pengguna secara otomatis.

🛠️ Teknologi yang Digunakan

Frontend Framework: React (dengan TypeScript)

Styling: Tailwind CSS (dengan Design Token kustom untuk Light & Dark Mode)

Ikonografi: Lucide React

State & Penyimpanan: React Hooks (useState, useMemo, useEffect, useRef) & Local Storage (untuk preferensi tema)

📂 Struktur Direktori Proyek

webneou/
├── public/                 (Aset statis dan ikon aplikasi)
├── src/
│   ├── components/         (Komponen UI reusable: Navbar, Carousel, Quiz, Modal, dll.)
│   ├── data/               (Dataset terstruktur: Subtes SNBT, Materi, Bank Soal, Daftar PTN)
│   ├── hooks/              (Custom hooks: pengelolaan tema, progres belajar, timer)
│   ├── pages/              (Halaman utama: Landing, Auth, Katalog, Detail Materi, Latihan, PTN, Dashboard)
│   ├── types/              (Definisi tipe dan interface TypeScript)
│   ├── utils/              (Fungsi bantuan: kalkulasi skor, validasi form, filter)
│   ├── App.tsx             (Root komponen & pengaturan navigasi antarhalaman)
│   └── main.tsx            (Entry point aplikasi)
├── index.html              (Template HTML utama)
├── package.json            (Daftar dependensi dan skrip build)
├── tailwind.config.js      (Konfigurasi tema, warna, dan tipografi)
└── README.md               (Dokumentasi proyek)
