import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  BookOpen,
  GraduationCap,
  Target,
  BarChart3,
  Flame,
  Award,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  Sun,
  Moon,
  LogIn,
  LogOut,
  UserPlus,
  Eye,
  EyeOff,
  Clock,
  Layers,
  Sparkles,
  ArrowRight,
  Check,
  AlertCircle,
  RotateCcw,
  Bookmark,
  Compass,
  Menu,
  X,
  HelpCircle,
  TrendingUp,
  Calendar,
  Building2,
  Info,
  ShieldCheck,
  ListChecks
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';

// ============================================================================
// 1. DESIGN TOKENS & CONSTANTS (SNBT OFFICIAL STRUCTURE & PTN CATALOG)
// ============================================================================

const SNBT_FIELDS = [
  {
    id: 'pu',
    code: 'TPS-PU',
    name: 'Penalaran Umum',
    group: 'Tes Potensi Skolastik (TPS)',
    shortDesc: 'Penalaran induktif, deduktif, dan kuantitatif dalam pemecahan masalah.',
    description:
      'Mengukur kemampuan berpikir logis, menganalisis argumen, menarik kesimpulan yang sah dari premis-premis yang diberikan, serta mengidentifikasi pola kuantitatif sederhana.',
    color: 'indigo'
  },
  {
    id: 'ppu',
    code: 'TPS-PPU',
    name: 'Pengetahuan & Pemahaman Umum',
    group: 'Tes Potensi Skolastik (TPS)',
    shortDesc: 'Keluasan wawasan bahasa, makna kata, dan hubungan antargagasan.',
    description:
      'Menguji kemampuan memahami dan mengomunikasikan pengetahuan umum yang dianggap penting di lingkungan budaya Indonesia, termasuk relasi makna kata dan struktur kalimat efektif.',
    color: 'sky'
  },
  {
    id: 'pbm',
    code: 'TPS-PBM',
    name: 'Pemahaman Bacaan & Menulis',
    group: 'Tes Potensi Skolastik (TPS)',
    shortDesc: 'Kaidah PUEBI/EYD V, kepaduan paragraf, dan penyuntingan teks.',
    description:
      'Mengukur keterampilan membaca pemahaman mendalam serta kemampuan menulis sesuai kaidah Ejaan Bahasa Indonesia yang Disempurnakan (EYD Edisi V), diksi, dan koherensi paragraf.',
    color: 'teal'
  },
  {
    id: 'pk',
    code: 'TPS-PK',
    name: 'Pengetahuan Kuantitatif',
    group: 'Tes Potensi Skolastik (TPS)',
    shortDesc: 'Konsep dasar matematika, aljabar, geometri, dan kecukupan data.',
    description:
      'Mengukur kedalaman penguasaan konsep matematika dasar, operasi bilangan, aljabar, geometri, statistika dasar, serta analisis kecukupan data.',
    color: 'amber'
  },
  {
    id: 'lbi',
    code: 'LIT-ID',
    name: 'Literasi Bahasa Indonesia',
    group: 'Tes Literasi',
    shortDesc: 'Analisis informasi, inferensi, dan evaluasi teks sastra maupun nonsastra.',
    description:
      'Mengukur kemampuan memahami, menggunakan, mengevaluasi, dan merefleksikan berbagai jenis teks berbahasa Indonesia dalam konteks personal, sosial budaya, dan saintifik.',
    color: 'rose'
  },
  {
    id: 'lbe',
    code: 'LIT-EN',
    name: 'Literasi Bahasa Inggris',
    group: 'Tes Literasi',
    shortDesc: 'Reading comprehension, author tone, inference, dan sintesis teks akademik.',
    description:
      'Mengukur kemampuan memahami teks berbahasa Inggris tingkat lanjut, menemukan gagasan utama, menyimpulkan informasi tersirat, serta membandingkan dua sudut pandang teks.',
    color: 'violet'
  },
  {
    id: 'pm',
    code: 'LIT-PM',
    name: 'Penalaran Matematika',
    group: 'Tes Literasi',
    shortDesc: 'Pemodelan matematika untuk menyelesaikan masalah kontekstual nyata.',
    description:
      'Mengukur kemampuan merumuskan, menggunakan, dan menafsirkan konsep matematika dalam memecahkan masalah kehidupan sehari-hari dan konteks ilmiah.',
    color: 'emerald'
  }
];

const MATERIALS_DATA = [
  {
    id: 'pu-silogisme',
    fieldId: 'pu',
    subtopic: 'Penalaran Deduktif',
    title: 'Logika Proposisi, Ekuivalensi, dan Penarikan Simpulan',
    difficulty: 'Dasar',
    estimatedMinutes: 20,
    summary:
      'Memahami hukum implikasi (jika-maka), kontraposisi, modus ponens, modus tollens, dan silogisme hipotetis untuk menghindari jebakan kesimpulan tidak sah.',
    objectives: [
      'Membedakan pernyataan implikasi, konvers, invers, dan kontraposisi.',
      'Menerapkan aturan Modus Ponens, Modus Tollens, dan Silogisme secara tepat.',
      'Mengidentifikasi kesesatan berpikir (logical fallacy) dalam soal cerita.'
    ],
    conceptIntro:
      'Dalam Penalaran Deduktif SNBT, kebenaran kesimpulan bergantung sepenuhnya pada struktur logika premis, bukan pada opini atau pengetahuan luar teks. Jika premis dianggap benar, maka kesimpulan yang sah harus mengikuti hukum logika formal.',
    deepExplanation: [
      {
        heading: '1. Implikasi dan Kontraposisi (p ⇒ q ≡ ~q ⇒ ~p)',
        body: 'Pernyataan "Jika p maka q" hanya bernilai salah apabila p benar tetapi q salah. Nilai kebenaran "Jika p maka q" selalu ekuivalen dengan kontraposisinya, yaitu "Jika tidak q maka tidak p". Sebaliknya, konvers (q ⇒ p) dan invers (~p ⇒ ~q) TIDAK otomatis bernilai sama dengan pernyataan awal.'
      },
      {
        heading: '2. Modus Ponens & Modus Tollens',
        body: 'Modus Ponens: Premis 1 (p ⇒ q), Premis 2 (p), Simpulan (q). Modus Tollens: Premis 1 (p ⇒ q), Premis 2 (~q), Simpulan (~p). Jebakan tersering terjadi ketika Premis 2 berupa (~p) atau (q), yang secara logika tidak menghasilkan simpulan pasti.'
      },
      {
        heading: '3. Negasi Implikasi (~(p ⇒ q) ≡ p ∧ ~q)',
        body: 'Ingkaran dari pernyataan "Jika hujan turun, maka jalanan basah" bukanlah "Jika hujan tidak turun, maka jalanan tidak basah", melainkan "Hujan turun DAN jalanan tidak basah".'
      }
    ],
    example: {
      caseTitle: 'Analisis Premis Bersyarat',
      statement:
        'Premis 1: Jika peserta lolos seleksi administrasi, maka peserta berhak mengikuti ujian tulis.\nPremis 2: Raka tidak berhak mengikuti ujian tulis.',
      analysis:
        'Misalkan p = lolos seleksi administrasi, q = berhak mengikuti ujian tulis. Premis 1 berbentuk p ⇒ q. Premis 2 adalah ~q. Berdasarkan Modus Tollens, simpulan yang sah adalah ~p: "Raka tidak lolos seleksi administrasi."'
    },
    tips: [
      'Ubah kalimat verbal panjang menjadi simbol p, q, dan r agar struktur logika langsung terlihat.',
      'Waspadai kata "sebagian/beberapa" yang berpasangan dengan "semua": simpulan dari "Semua A adalah B" dan "Sebagian B adalah C" adalah "Tidak dapat disimpulkan" kecuali irisan himpunannya pasti.'
    ],
    commonMistakes: [
      'Menganggap "Jika p maka q" sama artinya dengan "Jika tidak p maka tidak q" (kesalahan invers).',
      'Menarik kesimpulan berdasarkan asumsi dunia nyata yang tidak tertulis pada premis.'
    ],
    recap:
      'Kunci utama penalaran deduktif adalah konsistensi pada bentuk logika: p ⇒ q ekuivalen dengan ~q ⇒ ~p, sedangkan negasinya adalah p ∧ ~q.'
  },
  {
    id: 'pu-pola-bilangan',
    fieldId: 'pu',
    subtopic: 'Penalaran Kuantitatif',
    title: 'Analisis Pola Barisan dan Hubungan Kuantitatif',
    difficulty: 'Menengah',
    estimatedMinutes: 25,
    summary:
      'Strategi sistematis mengidentifikasi pola barisan satu larik, dua larik, fibonaci modifikasi, serta operasi bilangan dalam diagram.',
    objectives: [
      'Mengenali pola selisih bertingkat dan pola lompat (multi-larik).',
      'Menentukan hubungan operasi aritmetika pada tabel atau gambar bilangan.',
      'Menghitung perubahan persentase secara cepat tanpa kalkulator.'
    ],
    conceptIntro:
      'Penalaran kuantitatif pada subtes Penalaran Umum menekankan pengenalan pola dan keteraturan hubungan antarangka, bukan hafalan rumus kalkulus yang rumit.',
    deepExplanation: [
      {
        heading: '1. Strategi Pemeriksaan Barisan',
        body: 'Periksa selisih antarsuku berdekatan terlebih dahulu. Jika selisih tidak konstan, periksa selisih tingkat kedua (barisan aritmetika bertingkat) atau periksa hubungan lompat 1 suku (larik ganjil dan larik genap).'
      },
      {
        heading: '2. Pola Kombinasi Operasi',
        body: 'Beberapa barisan menggunakan kombinasi operasi berulang, misalnya ×2 lalu +3, atau kuadrat bilangan asli yang ditambah/dikurangi konstanta tetap (n² ± c).'
      }
    ],
    example: {
      caseTitle: 'Barisan Dua Larik',
      statement: 'Tentukan suku berikutnya dari barisan: 3, 12, 6, 15, 12, 18, 24, ...',
      analysis:
        'Larik ganjil (suku ke-1, 3, 5, 7): 3, 6, 12, 24 (dikali 2). Larik genap (suku ke-2, 4, 6): 12, 15, 18 (ditambah 3). Suku ke-8 berada pada larik genap, sehingga nilainya adalah 18 + 3 = 21.'
    },
    tips: [
      'Jika barisan naik turun secara bergantian, hampir selalu merupakan barisan dua larik atau operasi perkalian/pembagian negatif.',
      'Hafalkan bilangan kuadrat (1² sampai 20²) dan bilangan prima agar lebih peka terhadap pola tersembunyi.'
    ],
    commonMistakes: [
      'Terpaku pada dua suku pertama saja tanpa memverifikasi pola hingga suku kelima atau keenam.',
      'Kurang teliti menghitung selisih pada bilangan negatif.'
    ],
    recap:
      'Uji pola minimal pada tiga transisi berurutan untuk memastikan aturan barisan berlaku konsisten.'
  },
  {
    id: 'ppu-makna-kata',
    fieldId: 'ppu',
    subtopic: 'Semantik & Relasi Makna',
    title: 'Makna Kontekstual, Polisemi, dan Hubungan Semantis',
    difficulty: 'Dasar',
    estimatedMinutes: 18,
    summary:
      'Membedah perbedaan makna leksikal dan gramatikal, asosiasi kata, serta analogi hubungan antarkata dalam paragraf.',
    objectives: [
      'Menentukan makna kata berimbuhan sesuai konteks kalimat.',
      'Membedakan sinonim mutlak, hiponim-hipernim, dan asosiasi makna.',
      'Menganalisis kata yang mengalami pergeseran makna (ameliorasi, peyorasi, sinestesia).'
    ],
    conceptIntro:
      'Dalam PPU, sebuah kata dapat memiliki arti berbeda bergantung pada kalimat yang melingkupinya. Pemahaman makna kata menuntut pembacaan konteks sebelum dan sesudah kata tersebut.',
    deepExplanation: [
      {
        heading: '1. Makna Leksikal vs Makna Kontekstual',
        body: 'Makna leksikal adalah makna dasar sesuai kamus (KBBI), sedangkan makna kontekstual terbentuk akibat situasi pemakaian dalam kalimat. Misalnya kata "menggantung" pada "lukisan menggantung di dinding" berbeda dengan "nasibnya masih menggantung".'
      },
      {
        heading: '2. Relasi Makna Kata',
        body: 'Hipernim adalah kata umum (contoh: kendaraan), sedangkan hiponim adalah kata khusus (contoh: kereta, bus). Memahami hierarki ini membantu menjawab soal penggantian kata tanpa mengubah makna kalimat.'
      }
    ],
    example: {
      caseTitle: 'Analisis Kata Berimbuhan',
      statement:
        'Kalimat: "Kebijakan fiskal tersebut bertujuan meredam gejolak inflasi di sektor pangan."',
      analysis:
        'Kata "meredam" bermakna kontekstual "mengurangi atau menahan laju kenaikan", bukan makna harfiah "menghilangkan suara".'
    },
    tips: [
      'Gunakan teknik substitusi: masukkan setiap opsi jawaban ke dalam kalimat asli untuk menguji kelogisan makna dan struktur.',
      'Perhatikan kelas kata (nomina, verba, adjektiva) dari kata yang ditanyakan; kata pengganti harus memiliki kelas kata yang sama.'
    ],
    commonMistakes: [
      'Memilih arti kamus yang paling umum tanpa membaca kalimat secara utuh.',
      'Mengabaikan kesesuaian imbuhan pada pilihan pengganti kata.'
    ],
    recap:
      'Selalu cocokkan kelas kata dan konteks kalimat saat menentukan sinonim atau makna kata.'
  },
  {
    id: 'pbm-eyd-kalimat',
    fieldId: 'pbm',
    subtopic: 'Kaidah Kebahasaan & EYD V',
    title: 'Kalimat Efektif, Konjungsi, dan Kaidah Penulisan EYD V',
    difficulty: 'Menengah',
    estimatedMinutes: 25,
    summary:
      'Menguasai syarat kalimat efektif (kesepadanan struktur, kehematan, kesejajaran) serta pembaruan kaidah tanda baca dan kata baku.',
    objectives: [
      'Mengidentifikasi kalimat tidak efektif akibat ketiadaan subjek atau predikat.',
      'Membedakan penggunaan konjungsi intrakalimat dan antarkalimat.',
      'Menerapkan penulisan huruf kapital, huruf miring, dan tanda koma secara presisi.'
    ],
    conceptIntro:
      'Pemahaman Bacaan dan Menulis menuntut ketelitian tinggi terhadap struktur sintaksis bahasa Indonesia baku serta ketepatan penggunaan tanda baca sesuai pedoman EYD Edisi V.',
    deepExplanation: [
      {
        heading: '1. Jebakan Preposisi di Awal Kalimat',
        body: 'Kalimat yang diawali preposisi seperti "Bagi...", "Untuk...", "Dalam...", atau "Kepada..." sering kehilangan subjeknya karena frasa tersebut berfungsi sebagai keterangan. Contoh salah: "Bagi mahasiswa baru wajib mengikuti orientasi."'
      },
      {
        heading: '2. Konjungsi Antarkalimat vs Intrakalimat',
        body: 'Konjungsi antarkalimat (Oleh karena itu, Namun, Dengan demikian, Selain itu) selalu diletakkan di awal kalimat dan wajib diikuti tanda koma (,). Sebaliknya, "sedangkan" dan "melainkan" adalah konjungsi intrakalimat yang didahului tanda koma di tengah kalimat.'
      },
      {
        heading: '3. Kesejajaran Bentuk (Paralelisme)',
        body: 'Dalam perincian, bentuk kata harus sejajar. Jika rincian pertama menggunakan verba aktif berimbuhan me- (mengumpulkan, mengolah), maka rincian berikutnya juga harus berimbuhan me- (dan menyajikan), bukan pasif (dan penyajian).'
      }
    ],
    example: {
      caseTitle: 'Penyuntingan Kalimat Tidak Efektif',
      statement:
        'Kalimat awal: "Dalam penelitian ini membahas tentang pengaruh kualitas tidur terhadap konsentrasi belajar."',
      analysis:
        'Terdapat dua kesalahan: (1) kata "Dalam" membuat subjek hilang; (2) kata "membahas" adalah verba transitif yang langsung diikuti objek tanpa preposisi "tentang". Perbaikan: "Penelitian ini membahas pengaruh kualitas tidur terhadap konsentrasi belajar."'
    },
    tips: [
      'Cari terlebih dahulu inti kalimat (Subjek dan Predikat) sebelum memeriksa tanda baca.',
      'Ingat bahwa konjungsi "sehingga", "karena", "agar", dan "bahwa" tidak boleh didahului tanda koma.'
    ],
    commonMistakes: [
      'Menggunakan kata "Namun" di tengah kalimat atau menulis "Sedangkan" di awal kalimat.',
      'Menulis bentuk terikat seperti "pascasarjana", "nonformal", atau "antarkota" secara terpisah (seharusnya digabung kecuali bertemu huruf kapital).'
    ],
    recap:
      'Pastikan setiap kalimat memiliki minimal Subjek + Predikat yang jelas, tanpa preposisi yang mengaburkan subjek.'
  },
  {
    id: 'pk-aljabar-fungsi',
    fieldId: 'pk',
    subtopic: 'Aljabar & Fungsi',
    title: 'Persamaan Kuadrat, Fungsi Komposisi, dan Kecukupan Data',
    difficulty: 'Lanjutan',
    estimatedMinutes: 30,
    summary:
      'Pendalaman sifat akar persamaan kuadrat, fungsi invers, serta metode sistematis menjawab soal tipe kecukupan data (Pernyataan 1 dan 2).',
    objectives: [
      'Menggunakan jumlah dan hasil kali akar persamaan kuadrat tanpa mencari akar satu per satu.',
      'Menentukan nilai fungsi komposisi (f ∘ g)(x) dan invers fungsi linear/rasional.',
      'Menganalisis kecukupan informasi pada soal tipe Data Sufficiency secara objektif.'
    ],
    conceptIntro:
      'Pengetahuan Kuantitatif tidak hanya menguji kemampuan berhitung, tetapi juga ketajaman analisis apakah informasi yang tersedia sudah cukup untuk menjawab pertanyaan secara tunggal dan pasti.',
    deepExplanation: [
      {
        heading: '1. Teorema Vieta pada Persamaan Kuadrat',
        body: 'Untuk ax² + bx + c = 0 dengan akar x₁ dan x₂, berlaku x₁ + x₂ = -b/a dan x₁ · x₂ = c/a. Bentuk simetris seperti x₁² + x₂² dapat dihitung cepat melalui (x₁ + x₂)² - 2x₁x₂.'
      },
      {
        heading: '2. Algoritma Menjawab Kecukupan Data',
        body: 'Uji Pernyataan (1) secara mandiri terlebih dahulu tanpa melihat Pernyataan (2). Setelah itu, lupakan informasi dari (1) dan uji Pernyataan (2) secara mandiri. Baru gabungkan keduanya jika masing-masing pernyataan saja belum cukup menghasilkan satu jawaban tunggal.'
      }
    ],
    example: {
      caseTitle: 'Evaluasi Kecukupan Data',
      statement:
        'Berapakah nilai bilangan bulat x?\n(1) x² = 16\n(2) x > 0',
      analysis:
        'Dari (1) saja: x = 4 atau x = -4 (belum tunggal, tidak cukup). Dari (2) saja: x bisa 1, 2, 3, dst. (tidak cukup). Jika (1) dan (2) digabung: x = 4 (tunggal). Maka DUA pernyataan BERSAMA-SAMA cukup.'
    },
    tips: [
      'Pada soal kecukupan data, kamu tidak perlu menghitung hasil akhir sampai tuntas jika sudah yakin persamaan menghasilkan satu solusi unik.',
      'Selalu periksa syarat domain, misalnya penyebut tidak boleh nol dan bilangan di dalam akar kuadrat tidak negatif.'
    ],
    commonMistakes: [
      'Membawa informasi dari Pernyataan (1) saat sedang menguji Pernyataan (2) secara mandiri.',
      'Lupa bahwa √(x²) = |x|, sehingga x² = 16 memiliki dua nilai real (+4 dan -4).'
    ],
    recap:
      'Isolasi setiap pernyataan saat menguji kecukupan data, dan pastikan solusi bersifat tunggal.'
  },
  {
    id: 'lbi-inferensi-teks',
    fieldId: 'lbi',
    subtopic: 'Pemahaman & Evaluasi Teks',
    title: 'Menemukan Informasi Tersirat, Sikap Penulis, dan Koherensi Teks',
    difficulty: 'Menengah',
    estimatedMinutes: 22,
    summary:
      'Teknik membaca kritis untuk membedakan fakta eksplisit, opini penulis, asumsi tersirat, serta relevansi antarparagraf dalam teks panjang.',
    objectives: [
      'Membedakan pernyataan yang sesuai teks dengan pernyataan yang terlalu melebar (overgeneralization).',
      'Menyimpulkan gagasan utama dan tujuan penulisan teks argumentatif maupun informatif.',
      'Mengevaluasi kekuatan argumen dan bukti pendukung dalam bacaan.'
    ],
    conceptIntro:
      'Literasi Bahasa Indonesia menyajikan bacaan panjang bertema sains, sosial, ekonomi, hingga sastra. Kecepatan menemukan kata kunci dan memetakan ide pokok tiap paragraf sangat menentukan efisiensi waktu.',
    deepExplanation: [
      {
        heading: '1. Teknik Pemetaan Paragraf (Paragraph Mapping)',
        body: 'Baca kalimat pertama dan kalimat terakhir setiap paragraf untuk menangkap alur argumen penulis: apakah paragraf kedua memperkuat, mempertentangkan, atau memberikan contoh bagi paragraf pertama.'
      },
      {
        heading: '2. Ciri Opsi Jawaban Pengecoh',
        body: 'Opsi pengecoh dalam literasi umumnya menggunakan kata ekstrem seperti "selalu", "tidak pernah", "satu-satunya", atau "semua", padahal teks hanya menyatakan "cenderung", "sebagian", atau "berpotensi".'
      }
    ],
    example: {
      caseTitle: 'Identifikasi Sikap Penulis',
      statement:
        'Kutipan: "Meskipun transisi energi terbarukan membutuhkan investasi awal yang besar, penundaan kebijakan justru akan menimbulkan biaya pemulihan lingkungan yang jauh lebih mahal di masa depan."',
      analysis:
        'Penulis mengakui tantangan biaya awal (konsesif), namun secara tegas mendukung percepatan transisi energi terbarukan dengan pertimbangan efisiensi jangka panjang.'
    },
    tips: [
      'Baca pertanyaan terlebih dahulu sebelum membaca teks penuh agar otak fokus menyaring informasi yang dicari.',
      'Verifikasi setiap klaim pada pilihan jawaban dengan menunjuk kalimat spesifik di dalam teks.'
    ],
    commonMistakes: [
      'Memilih jawaban yang benar secara umum, tetapi tidak pernah dibahas di dalam bacaan.',
      'Terjebak pada detail kecil sehingga melupakan gagasan utama keseluruhan teks.'
    ],
    recap:
      'Setiap jawaban benar dalam Literasi Bahasa Indonesia selalu memiliki pijakan bukti tekstual di dalam bacaan.'
  },
  {
    id: 'lbe-main-idea-inference',
    fieldId: 'lbe',
    subtopic: 'Reading Comprehension',
    title: 'Author’s Purpose, Tone, and Textual Inference',
    difficulty: 'Menengah',
    estimatedMinutes: 25,
    summary:
      'Strategi memahami struktur wacana bahasa Inggris akademik, nada tulisan (tone), serta inferensi logis tanpa menerjemahkan kata demi kata.',
    objectives: [
      'Mengidentifikasi main idea dan author’s purpose pada teks ekspositori dan argumentatif.',
      'Menentukan attitude/tone penulis melalui pilihan diksi (adjectives & adverbs).',
      'Menjawab soal inference dan vocabulary-in-context dengan akurat.'
    ],
    conceptIntro:
      'Literasi Bahasa Inggris menguji kemampuan bernalar menggunakan bahasa Inggris sebagai medium informasi akademik, termasuk membandingkan dua bacaan singkat dengan topik serupa.',
    deepExplanation: [
      {
        heading: '1. Distinguishing Main Idea from Supporting Details',
        body: 'Main idea mencakup keseluruhan topik dan sudut pandang utama penulis. Jika sebuah opsi hanya menyebutkan contoh dari paragraf kedua, opsi tersebut terlalu sempit (too narrow) untuk menjadi gagasan utama.'
      },
      {
        heading: '2. Reading Author’s Tone',
        body: 'Perhatikan kata sifat dan penanda transisi seperti "however", "surprisingly", "unfortunately", atau "promising". Diksi netral menandakan tone objective/informative, sedangkan diksi evaluatif menunjukkan critical, cautious, atau supportive tone.'
      }
    ],
    example: {
      caseTitle: 'Inference from Academic Passage',
      statement:
        'Passage: "While urban green spaces have been consistently linked to lower ambient temperatures, recent longitudinal studies suggest that tree canopy diversity plays an even greater role in mitigating heat islands than total park area alone."',
      analysis:
        'Inferensi yang tepat: Dua taman kota dengan luas yang sama dapat memiliki efek pendinginan berbeda bergantung pada keberagaman jenis pohonnya.'
    },
    tips: [
      'Jangan berhenti membaca saat menemukan kosakata asing; tebak maknanya melalui konteks kalimat dan penanda kontras/penjelas.',
      'Untuk soal perbandingan dua teks, buat catatan singkat satu baris mengenai fokus utama Text 1 dan Text 2.'
    ],
    commonMistakes: [
      'Memilih opsi yang mengulang frasa persis dari teks tetapi membalik hubungan sebab-akibatnya.',
      'Salah menafsirkan kata rujukan (pronouns seperti "they", "this phenomenon", "the latter").'
    ],
    recap:
      'Fokus pada hubungan antar-ide (cause-effect, contrast, comparison) dan diksi evaluatif penulis.'
  },
  {
    id: 'pm-pemodelan-kontekstual',
    fieldId: 'pm',
    subtopic: 'Pemodelan & Aritmetika Sosial',
    title: 'Pemodelan Masalah Nyata, Peluang, dan Statistika Terapan',
    difficulty: 'Lanjutan',
    estimatedMinutes: 30,
    summary:
      'Menerjemahkan studi kasus kontekstual (tarif progresif, optimasi kapasitas, peluang kejadian bersyarat, dan interpretasi grafik) ke model matematika.',
    objectives: [
      'Menyusun model pertidaksamaan dan fungsi linear dari narasi kasus nyata.',
      'Menghitung rata-rata gabungan, median data berkelompok, dan sebaran data.',
      'Menyelesaikan masalah peluang dan kaidah pencacahan dalam situasi sehari-hari.'
    ],
    conceptIntro:
      'Penalaran Matematika menilai kemampuan menerapkan konsep matematika pada situasi dunia nyata yang memiliki banyak informasi kontekstual dan satuan berbeda.',
    deepExplanation: [
      {
        heading: '1. Tahap Pemodelan Masalah',
        body: 'Langkah sistematis: (a) Identifikasi besaran yang ditanyakan beserta satuannya; (b) Pilih variabel untuk besaran yang belum diketahui; (c) Susun persamaan/pertidaksamaan; (d) Interpretasikan kembali hasil hitungan terhadap batasan nyata (misalnya jumlah orang harus bilangan bulat).'
      },
      {
        heading: '2. Statistika & Perubahan Rata-Rata',
        body: 'Jika rata-rata n data adalah x̄, maka jumlah seluruh data adalah n · x̄. Konsep ini sangat efisien untuk mencari nilai data yang baru masuk atau keluar dari kelompok.'
      }
    ],
    example: {
      caseTitle: 'Optimasi Anggaran & Kapasitas',
      statement:
        'Sebuah panitia seminar menyewa ruangan berkapasitas maksimal 120 kursi dengan biaya tetap Rp1.500.000,00 dan biaya konsumsi Rp35.000,00 per peserta. Jika tiket dijual Rp60.000,00 per orang, berapa peserta minimal agar panitia tidak rugi?',
      analysis:
        'Total pendapatan ≥ Total biaya ⇒ 60.000n ≥ 1.500.000 + 35.000n ⇒ 25.000n ≥ 1.500.000 ⇒ n ≥ 60 peserta.'
    },
    tips: [
      'Selalu periksa konsistensi satuan (menit vs jam, meter vs kilometer, ribu vs juta) sebelum melakukan operasi hitung.',
      'Periksa apakah soal meminta nilai minimum, maksimum, atau selisih.'
    ],
    commonMistakes: [
      'Lupa membulatkan ke atas pada kasus kapasitas/kendaraan (misal butuh 4,2 bus berarti harus menyewa 5 bus).',
      'Keliru membaca skala sumbu vertikal pada grafik yang tidak dimulai dari angka nol.'
    ],
    recap:
      'Ubah narasi panjang menjadi daftar variabel dan satuan terlebih dahulu sebelum menyusun persamaan.'
  }
];

const QUESTION_BANK = [
  // PU Questions
  {
    id: 'q-pu-1',
    fieldId: 'pu',
    materialId: 'pu-silogisme',
    difficulty: 'Dasar',
    question:
      'Jika semua mahasiswa tingkat akhir wajib menyusun skripsi, dan sebagian mahasiswa tingkat akhir mengikuti program magang industri, manakah simpulan yang paling tepat?',
    options: [
      'Semua mahasiswa yang mengikuti magang industri wajib menyusun skripsi.',
      'Sebagian mahasiswa yang mengikuti program magang industri wajib menyusun skripsi.',
      'Tidak ada mahasiswa magang industri yang menyusun skripsi.',
      'Semua mahasiswa tingkat akhir mengikuti program magang industri.',
      'Sebagian mahasiswa yang wajib menyusun skripsi bukan mahasiswa tingkat akhir.'
    ],
    correctIndex: 1,
    explanation:
      'Karena seluruh anggota himpunan mahasiswa tingkat akhir (M) berada di dalam himpunan wajib skripsi (S), dan sebagian M beririsan dengan peserta magang industri (I), maka irisan M dan I pasti termasuk dalam S. Jadi, sebagian mahasiswa yang mengikuti magang industri wajib menyusun skripsi.'
  },
  {
    id: 'q-pu-2',
    fieldId: 'pu',
    materialId: 'pu-silogisme',
    difficulty: 'Menengah',
    question:
      'Premis 1: Jika pasokan air irigasi terpenuhi, maka panen padi di daerah X meningkat.\nPremis 2: Panen padi di daerah X tidak meningkat atau harga beras di pasar lokal stabil.\nPremis 3: Harga beras di pasar lokal tidak stabil.\nSimpulan yang sah dari ketiga premis tersebut adalah ...',
    options: [
      'Pasokan air irigasi terpenuhi.',
      'Panen padi di daerah X meningkat.',
      'Pasokan air irigasi tidak terpenuhi.',
      'Harga beras stabil karena pasokan air terpenuhi.',
      'Tidak dapat ditarik simpulan yang pasti.'
    ],
    correctIndex: 2,
    explanation:
      'Dari Premis 2 (~q ∨ r) dan Premis 3 (~r), dengan silogisme disjungtif diperoleh ~q (panen padi tidak meningkat). Selanjutnya dari Premis 1 (p ⇒ q) dan ~q, dengan Modus Tollens diperoleh ~p: "Pasokan air irigasi tidak terpenuhi."'
  },
  {
    id: 'q-pu-3',
    fieldId: 'pu',
    materialId: 'pu-pola-bilangan',
    difficulty: 'Dasar',
    question: 'Perhatikan barisan bilangan berikut: 4, 7, 13, 22, 34, ... Bilangan yang tepat untuk mengisi titik-titik tersebut adalah ...',
    options: ['46', '47', '49', '51', '52'],
    correctIndex: 2,
    explanation:
      'Selisih antarsuku berurutan membentuk barisan aritmetika: +3, +6, +9, +12. Pola penambah berikutnya adalah +15, sehingga 34 + 15 = 49.'
  },
  {
    id: 'q-pu-4',
    fieldId: 'pu',
    materialId: 'pu-pola-bilangan',
    difficulty: 'Menengah',
    question:
      'Sebuah toko memberikan diskon 20% untuk sebuah buku, kemudian memberikan diskon tambahan 10% dari harga setelah diskon pertama. Berapa persen total penurunan harga buku tersebut dari harga semula?',
    options: ['28%', '30%', '32%', '25%', '27%'],
    correctIndex: 0,
    explanation:
      'Misalkan harga awal = 100. Setelah diskon 20%, harga menjadi 80. Diskon tambahan 10% dari 80 adalah 8, sehingga harga akhir = 80 - 8 = 72. Total penurunan harga adalah 100 - 72 = 28%.'
  },
  {
    id: 'q-pu-5',
    fieldId: 'pu',
    materialId: 'pu-silogisme',
    difficulty: 'Menengah',
    question:
      'Pernyataan: "Jika sebuah kota memperluas jalur transportasi publik berbasis rel, maka kemacetan di pusat kota berkurang."\nIngkaran (negasi) yang paling tepat dari pernyataan tersebut adalah ...',
    options: [
      'Jika sebuah kota tidak memperluas jalur transportasi publik berbasis rel, maka kemacetan di pusat kota tidak berkurang.',
      'Sebuah kota memperluas jalur transportasi publik berbasis rel dan kemacetan di pusat kota tidak berkurang.',
      'Kemacetan di pusat kota berkurang meskipun jalur transportasi publik berbasis rel tidak diperluas.',
      'Jika kemacetan di pusat kota tidak berkurang, maka kota tersebut tidak memperluas jalur transportasi publik berbasis rel.',
      'Sebuah kota tidak memperluas jalur transportasi publik berbasis rel atau kemacetan di pusat kota tidak berkurang.'
    ],
    correctIndex: 1,
    explanation:
      'Ingkaran dari pernyataan implikasi (p ⇒ q) adalah (p ∧ ~q). Maka negasi dari "Jika p maka q" adalah "p terjadi DAN q tidak terjadi", yaitu: "Sebuah kota memperluas jalur transportasi publik berbasis rel dan kemacetan di pusat kota tidak berkurang."'
  },
  {
    id: 'q-pu-6',
    fieldId: 'pu',
    materialId: 'pu-silogisme',
    difficulty: 'Lanjutan',
    question:
      'Lima peserta diskusi—Alya, Bima, Citra, Dimas, dan Eka—duduk melingkar mengelilingi meja bundar.\n• Alya duduk bersebelahan dengan Bima.\n• Citra tidak duduk di sebelah Bima maupun Dimas.\n• Eka duduk tepat di antara Alya dan Citra.\nSiapakah yang duduk tepat di sebelah kiri dan kanan Dimas?',
    options: [
      'Alya dan Bima',
      'Bima dan Citra',
      'Alya dan Citra',
      'Bima dan Eka',
      'Citra dan Eka'
    ],
    correctIndex: 0,
    explanation:
      'Susun urutan melingkar: Eka berada di antara Alya dan Citra (Alya – Eka – Citra). Alya bersebelahan dengan Bima, sehingga posisi Bima di sisi lain Alya (Bima – Alya – Eka – Citra). Tersisa satu kursi di antara Bima dan Citra yang ditempati Dimas. Urutan melingkar penuh: Dimas – Bima – Alya – Eka – Citra. Jadi Dimas diapit oleh Alya dan Bima.'
  },
  {
    id: 'q-pu-7',
    fieldId: 'pu',
    materialId: 'pu-pola-bilangan',
    difficulty: 'Lanjutan',
    question:
      'Perhatikan pola barisan dua larik berikut: 2, 5, 6, 9, 18, 13, 54, 17, X, Y.\nNilai X + Y yang memenuhi pola tersebut adalah ...',
    options: ['179', '183', '185', '191', '195'],
    correctIndex: 1,
    explanation:
      'Larik ganjil (suku ke-1, 3, 5, 7, 9): 2, 6, 18, 54, X (setiap suku dikali 3), sehingga X = 54 × 3 = 162. Larik genap (suku ke-2, 4, 6, 8, 10): 5, 9, 13, 17, Y (setiap suku ditambah 4), sehingga Y = 17 + 4 = 21. Nilai X + Y = 162 + 21 = 183.'
  },
  {
    id: 'q-pu-8',
    fieldId: 'pu',
    materialId: 'pu-pola-bilangan',
    difficulty: 'Menengah',
    question:
      'Perbandingan usia Rendra dan Sinta 4 tahun yang lalu adalah 2 : 3. Jika jumlah usia mereka saat ini adalah 38 tahun, berapakah usia Sinta 5 tahun yang akan datang?',
    options: ['22 tahun', '25 tahun', '27 tahun', '29 tahun', '31 tahun'],
    correctIndex: 2,
    explanation:
      'Jumlah usia mereka saat ini = 38 tahun, maka jumlah usia mereka 4 tahun lalu = 38 - 8 = 30 tahun. Dengan perbandingan 2 : 3, usia Sinta 4 tahun lalu = (3/5) × 30 = 18 tahun. Usia Sinta saat ini = 18 + 4 = 22 tahun, sehingga 5 tahun mendatang usianya adalah 22 + 5 = 27 tahun.'
  },
  // PPU Questions
  {
    id: 'q-ppu-1',
    fieldId: 'ppu',
    materialId: 'ppu-makna-kata',
    difficulty: 'Dasar',
    question:
      'Perhatikan kalimat berikut: "Pemerintah berupaya mengakselerasi transformasi digital di sektor pelayanan publik."\nKata yang memiliki makna paling dekat dengan kata "mengakselerasi" pada kalimat tersebut adalah ...',
    options: ['memperluas', 'mempercepat', 'mempermudah', 'mengawasi', 'menyederhanakan'],
    correctIndex: 1,
    explanation:
      'Menurut KBBI, akselerasi berarti percepatan atau proses mempercepat. Dalam konteks kalimat tersebut, "mengakselerasi" bermakna "mempercepat".'
  },
  {
    id: 'q-ppu-2',
    fieldId: 'ppu',
    materialId: 'ppu-makna-kata',
    difficulty: 'Menengah',
    question:
      'Manakah pasangan kata berikut yang memiliki hubungan makna serupa dengan pasangan KARSINOGEN : KANKER?',
    options: [
      'Vaksin : Imunitas',
      'Patogen : Infeksi',
      'Antibiotik : Bakteri',
      'Diagnosis : Gejala',
      'Nutrisi : Metabolisme'
    ],
    correctIndex: 1,
    explanation:
      'Karsinogen adalah zat atau agen pemicu terjadinya kanker. Hubungan analogi yang sepadan adalah Patogen (agen penyebab penyakit) yang memicu terjadinya Infeksi.'
  },
  {
    id: 'q-ppu-3',
    fieldId: 'ppu',
    materialId: 'ppu-makna-kata',
    difficulty: 'Menengah',
    question:
      'Kalimat manakah yang mengandung kata mengalami perubahan makna sinestesia (pertukaran tanggapan dua indra berbeda)?',
    options: [
      'Sarjana lulusan universitas negeri itu kini menjabat sebagai kepala biro.',
      'Kritik yang disampaikan dalam forum tersebut terdengar sangat pedas.',
      'Para perantau pulang ke kampung halaman menjelang hari raya.',
      'Saudagar kaya itu menyumbangkan sebagian hartanya untuk panti asuhan.',
      'Ibu membeli beberapa ikat bayam segar di pasar tradisional.'
    ],
    correctIndex: 1,
    explanation:
      'Kata "pedas" sejatinya merupakan tanggapan indra pengecap (lidah), tetapi dalam kalimat tersebut dipasangkan dengan kata "terdengar" (indra pendengaran). Pergeseran tanggapan antarindra ini disebut sinestesia.'
  },
  {
    id: 'q-ppu-4',
    fieldId: 'ppu',
    materialId: 'ppu-makna-kata',
    difficulty: 'Lanjutan',
    question:
      'Perhatikan kalimat berikut: "Regulasi baru itu menjadi katalisator bagi pertumbuhan ekosistem riset di perguruan tinggi."\nMakna asosiatif kata "katalisator" pada kalimat di atas adalah ...',
    options: [
      'penghambat utama yang memperlambat proses',
      'pemicu yang mempercepat terjadinya perubahan atau perkembangan',
      'tolok ukur keberhasilan suatu kebijakan publik',
      'pengganti sementara dari sistem yang sudah berjalan',
      'batasan hukum yang mengikat seluruh sivitas akademika'
    ],
    correctIndex: 1,
    explanation:
      'Dalam kimia, katalisator adalah zat yang mempercepat laju reaksi. Secara asosiatif dalam konteks sosial/kebijakan, "katalisator" bermakna faktor pemicu yang mempercepat suatu proses perubahan atau pertumbuhan.'
  },
  {
    id: 'q-ppu-5',
    fieldId: 'ppu',
    materialId: 'ppu-makna-kata',
    difficulty: 'Dasar',
    question:
      'Manakah kelompok kata berikut yang menunjukkan hubungan hipernim – hiponim secara tepat?',
    options: [
      'Mamalia – Paus, Kelelawar, Lumba-lumba',
      'Mawar – Melati, Anggrek, Tulip',
      'Dokter – Stetoskop, Resep, Rumah Sakit',
      'Panas – Dingin, Hangat, Sejuk',
      'Membaca – Menulis, Menyimak, Berbicara'
    ],
    correctIndex: 0,
    explanation:
      'Hipernim adalah kata umum (superordinat), sedangkan hiponim adalah kata-kata khusus yang tercakup di dalamnya. "Mamalia" merupakan hipernim bagi "Paus, Kelelawar, Lumba-lumba".'
  },
  // PBM Questions
  {
    id: 'q-pbm-1',
    fieldId: 'pbm',
    materialId: 'pbm-eyd-kalimat',
    difficulty: 'Dasar',
    question:
      'Manakah kalimat berikut yang penulisannya sesuai dengan kaidah EYD Edisi V dan struktur kalimat efektif?',
    options: [
      'Bagi seluruh peserta seminar diharapkan hadir tepat waktu.',
      'Penelitian itu bertujuan untuk menganalisa dampak perubahan iklim.',
      'Oleh karena itu, setiap perguruan tinggi perlu memperkuat budaya riset.',
      'Para hadirin sekalian dimohon berdiri sejenak.',
      'Produk tersebut di produksi secara massal di kawasan industri.'
    ],
    correctIndex: 2,
    explanation:
      'Opsi C tepat karena konjungsi antarkalimat "Oleh karena itu" diikuti tanda koma dan memiliki subjek serta predikat jelas. Opsi A tidak bersubjek karena kata "Bagi"; Opsi B menggunakan bentuk tidak baku "menganalisa" (seharusnya menganalisis); Opsi D pleonastis ("Para hadirin sekalian"); Opsi E salah menulis awalan "di-" dipisah pada verba pasif "diproduksi".'
  },
  {
    id: 'q-pbm-2',
    fieldId: 'pbm',
    materialId: 'pbm-eyd-kalimat',
    difficulty: 'Menengah',
    question:
      'Penulisan kata serapan dan bentuk terikat yang baku terdapat pada kalimat ...',
    options: [
      'Ia melanjutkan studi pasca sarjana di bidang teknik lingkungan.',
      'Kegiatan ekstra kurikuler membantu mengasah kepemimpinan siswa.',
      'Sistem transportasi antar kota kini semakin terintegrasi.',
      'Lembaga nonpemerintah tersebut aktif mendampingi masyarakat pesisir.',
      'Jadwal ujian praktek akan diumumkan pekan depan.'
    ],
    correctIndex: 3,
    explanation:
      'Bentuk terikat seperti non-, pasca-, ekstra-, dan antar- ditulis serangkai dengan kata yang mengikutinya apabila tidak diawali huruf kapital. Jadi "nonpemerintah" baku, sedangkan "pasca sarjana", "ekstra kurikuler", dan "antar kota" seharusnya digabung. Kata "praktek" juga tidak baku (baku: praktik).'
  },
  {
    id: 'q-pbm-3',
    fieldId: 'pbm',
    materialId: 'pbm-eyd-kalimat',
    difficulty: 'Menengah',
    question:
      'Perhatikan kalimat berikut: "Tim peneliti tidak hanya mengumpulkan data lapangan, ... mengolahnya menjadi model prediksi cuaca."\nKonjungsi korelatif yang tepat untuk melengkapi bagian rumpang tersebut adalah ...',
    options: [
      'melainkan juga',
      'tetapi juga',
      'namun juga',
      'akan tetapi',
      'sedangkan'
    ],
    correctIndex: 1,
    explanation:
      'Pasangan konjungsi korelatif yang baku dalam bahasa Indonesia adalah "tidak hanya ..., tetapi juga ..." dan "bukan hanya ..., melainkan juga ...". Karena klausa pertama menggunakan "tidak hanya", pasangannya adalah "tetapi juga".'
  },
  {
    id: 'q-pbm-4',
    fieldId: 'pbm',
    materialId: 'pbm-eyd-kalimat',
    difficulty: 'Lanjutan',
    question:
      'Manakah penulisan tanda baca dan huruf kapital yang paling tepat sesuai EYD Edisi V?',
    options: [
      'Mereka berencana mendaki Gunung Semeru pada bulan Agustus mendatang.',
      'Ibu membeli Jeruk Bali dan Pisang Ambon di pasar.',
      'Sungai itu meluap sehingga menggenangi pemukiman warga di sekitar bantaran.',
      'Prof. Dr. Rahmat Hidayat, M.Si. dikukuhkan sebagai Guru Besar.',
      'Kami telah membaca buku Sejarah Nasional Indonesia karya Sartono Kartodirdjo.'
    ],
    correctIndex: 0,
    explanation:
      'Opsi A tepat: nama diri geografi (Gunung Semeru) dan nama bulan (Agustus) diawali huruf kapital, sedangkan kata "bulan" ditulis kecil. Pada Opsi B, nama jenis (jeruk bali, pisang ambon) seharusnya huruf kecil. Pada Opsi C, "pemukiman" tidak baku (baku: permukiman). Pada Opsi D, "guru besar" bukan gelar yang diikuti nama sehingga ditulis kecil. Pada Opsi E, judul buku seharusnya ditulis miring.'
  },
  {
    id: 'q-pbm-5',
    fieldId: 'pbm',
    materialId: 'pbm-eyd-kalimat',
    difficulty: 'Dasar',
    question:
      'Perbaikan yang tepat agar kalimat "Mahasiswa yang mana sering berdiskusi di perpustakaan itu meraih juara karya tulis ilmiah" menjadi kalimat baku adalah ...',
    options: [
      'Menghilangkan kata "yang mana" dan menggantinya dengan "yang".',
      'Menambahkan tanda koma setelah kata "perpustakaan".',
      'Mengganti kata "meraih" menjadi "diraih oleh".',
      'Menghilangkan kata "itu" di tengah kalimat.',
      'Mengubah kata "sering" menjadi "sering kali".'
    ],
    correctIndex: 0,
    explanation:
      'Penggunaan frasa "yang mana" sebagai kata penghubung klausa relatif merupakan terjemahan harfiah dari bahasa Inggris ("which/who") dan tidak baku dalam bahasa Indonesia. Seharusnya cukup menggunakan kata "yang".'
  },
  // PK Questions
  {
    id: 'q-pk-1',
    fieldId: 'pk',
    materialId: 'pk-aljabar-fungsi',
    difficulty: 'Menengah',
    question:
      'Diketahui persamaan kuadrat x² - 5x + 3 = 0 memiliki akar-akar x₁ dan x₂. Nilai dari x₁² + x₂² adalah ...',
    options: ['19', '21', '25', '28', '31'],
    correctIndex: 0,
    explanation:
      'Berdasarkan Teorema Vieta, x₁ + x₂ = 5 dan x₁ · x₂ = 3. Maka x₁² + x₂² = (x₁ + x₂)² - 2(x₁ · x₂) = 5² - 2(3) = 25 - 6 = 19.'
  },
  {
    id: 'q-pk-2',
    fieldId: 'pk',
    materialId: 'pk-aljabar-fungsi',
    difficulty: 'Lanjutan',
    question:
      'Apakah bilangan bulat positif n merupakan bilangan prima?\n(1) 10 < n < 16\n(2) n merupakan bilangan ganjil\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.',
    options: [
      'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
      'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
      'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
      'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
      'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.'
    ],
    correctIndex: 4,
    explanation:
      'Dari (1), nilai n yang mungkin adalah 11, 12, 13, 14, 15 (ada prima dan komposit, tidak cukup). Dari (2), n bisa 1, 3, 9, 15, dst. (tidak cukup). Jika (1) dan (2) digabung, nilai n yang memenuhi adalah 11 (prima), 13 (prima), dan 15 (bukan prima). Karena masih menghasilkan jawaban "ya" sekaligus "tidak", kedua pernyataan bersama-sama tetap tidak cukup.'
  },
  {
    id: 'q-pk-3',
    fieldId: 'pk',
    materialId: 'pk-aljabar-fungsi',
    difficulty: 'Dasar',
    question:
      'Diketahui fungsi f(x) = 3x - 2 dan g(x) = x² + 1. Nilai dari (f ∘ g)(2) adalah ...',
    options: ['11', '13', '15', '17', '19'],
    correctIndex: 1,
    explanation:
      'Hitung terlebih dahulu g(2) = 2² + 1 = 5. Selanjutnya substitusikan ke f(x): (f ∘ g)(2) = f(g(2)) = f(5) = 3(5) - 2 = 13.'
  },
  {
    id: 'q-pk-4',
    fieldId: 'pk',
    materialId: 'pk-aljabar-fungsi',
    difficulty: 'Menengah',
    question:
      'Jika garis g melalui titik (2, 5) dan tegak lurus terhadap garis 2x + 4y = 12, manakah persamaan garis g?',
    options: [
      'y = 2x + 1',
      'y = 2x - 1',
      'y = -2x + 9',
      'y = ½x + 4',
      'y = -½x + 6'
    ],
    correctIndex: 0,
    explanation:
      'Gradien garis 2x + 4y = 12 adalah m₁ = -2/4 = -½. Karena tegak lurus, m₁ · m₂ = -1, sehingga m₂ = 2. Persamaan garis melalui (2, 5) dengan gradien 2 adalah y - 5 = 2(x - 2) ⇒ y = 2x + 1.'
  },
  {
    id: 'q-pk-5',
    fieldId: 'pk',
    materialId: 'pk-aljabar-fungsi',
    difficulty: 'Lanjutan',
    question:
      'Dalam suatu kelas yang terdiri atas 36 siswa, 20 siswa gemar Matematika, 18 siswa gemar Fisika, dan 6 siswa tidak gemar keduanya. Jika dipilih satu siswa secara acak, peluang terpilihnya siswa yang gemar kedua mata pelajaran tersebut adalah ...',
    options: ['1/9', '1/6', '2/9', '1/4', '1/3'],
    correctIndex: 2,
    explanation:
      'Gunakan prinsip inklusi-eksklusi: n(S) = n(M) + n(F) - n(M ∩ F) + n(M ∪ F)ᶜ ⇒ 36 = 20 + 18 - x + 6 ⇒ 36 = 44 - x ⇒ x = 8 siswa. Peluang terpilihnya siswa yang gemar keduanya adalah 8/36 = 2/9.'
  },
  // LBI Questions
  {
    id: 'q-lbi-1',
    fieldId: 'lbi',
    materialId: 'lbi-inferensi-teks',
    difficulty: 'Menengah',
    question:
      'Bacalah kutipan berikut:\n"Penggunaan pupuk kimia secara berlebihan dalam jangka panjang memang meningkatkan produktivitas panen sesaat, tetapi perlahan menurunkan kandungan bahan organik tanah dan mengurangi keragaman mikroorganisme penyubur alami."\nSimpulan yang paling sesuai dengan kutipan tersebut adalah ...',
    options: [
      'Pupuk kimia sama sekali tidak memberikan manfaat bagi hasil panen.',
      'Produktivitas panen hanya dapat ditingkatkan melalui pupuk organik.',
      'Dampak jangka pendek pupuk kimia berbanding terbalik dengan kelestarian kesuburan tanah jangka panjang.',
      'Mikroorganisme tanah akan musnah sepenuhnya dalam satu musim tanam.',
      'Petani wajib menghentikan seluruh penggunaan pupuk kimia mulai tahun ini.'
    ],
    correctIndex: 2,
    explanation:
      'Teks menunjukkan kontras antara peningkatan produktivitas sesaat (jangka pendek) dengan penurunan kualitas organik tanah dalam jangka panjang. Opsi lain mengandung generalisasi berlebihan yang tidak didukung teks.'
  },
  {
    id: 'q-lbi-2',
    fieldId: 'lbi',
    materialId: 'lbi-inferensi-teks',
    difficulty: 'Dasar',
    question:
      'Bacalah kutipan berikut:\n"Perpustakaan daerah kini tidak lagi sekadar berfungsi sebagai ruang penyimpanan buku cetak, melainkan berkembang menjadi ruang temu komunitas, pusat literasi digital, dan inkubator diskusi publik."\nTujuan utama penulis menyampaikan informasi tersebut adalah ...',
    options: [
      'Mengkritik berkurangnya koleksi buku cetak di perpustakaan daerah.',
      'Menggambarkan transformasi peran perpustakaan daerah di era modern.',
      'Membandingkan fasilitas perpustakaan kota dengan perpustakaan desa.',
      'Mengajak masyarakat menyumbangkan buku fisik ke perpustakaan.',
      'Menjelaskan sejarah berdirinya perpustakaan daerah di Indonesia.'
    ],
    correctIndex: 1,
    explanation:
      'Frasa "tidak lagi sekadar ... melainkan berkembang menjadi ..." secara jelas menunjukkan tujuan penulis menggambarkan pergeseran dan perluasan fungsi perpustakaan daerah.'
  },
  {
    id: 'q-lbi-3',
    fieldId: 'lbi',
    materialId: 'lbi-inferensi-teks',
    difficulty: 'Menengah',
    question:
      'Bacalah kutipan berikut:\n"Penerapan ekonomi sirkular di sektor manufaktur tidak hanya berfokus pada daur ulang limbah akhir, tetapi dimulai sejak tahap perancangan produk agar komponennya mudah diperbaiki, digunakan kembali, dan memiliki umur pakai lebih panjang."\nAsumsi dasar yang melandasi gagasan dalam kutipan tersebut adalah ...',
    options: [
      'Daur ulang limbah akhir sudah cukup menyelesaikan seluruh persoalan sampah industri.',
      'Desain awal suatu produk memengaruhi jumlah limbah yang dihasilkan di kemudian hari.',
      'Produk yang mudah diperbaiki selalu memiliki biaya produksi yang lebih murah.',
      'Sektor manufaktur saat ini belum memiliki regulasi pengelolaan limbah.',
      'Konsumen lebih menyukai produk sekali pakai dibandingkan produk tahan lama.'
    ],
    correctIndex: 1,
    explanation:
      'Pernyataan bahwa ekonomi sirkular dimulai sejak tahap perancangan produk agar umur pakainya panjang mengasumsikan bahwa keputusan desain awal sangat menentukan efisiensi sumber daya dan timbulan limbah di akhir siklus.'
  },
  {
    id: 'q-lbi-4',
    fieldId: 'lbi',
    materialId: 'lbi-inferensi-teks',
    difficulty: 'Lanjutan',
    question:
      'Bacalah dua kutipan berikut:\nTeks 1: "Pembelajaran berbasis proyek melatih siswa memecahkan persoalan nyata secara kolaboratif sehingga pemahaman konsep bertahan lebih lama."\nTeks 2: "Tanpa pendampingan terstruktur dan rubrik penilaian yang jelas, pembelajaran berbasis proyek berisiko menyita waktu belajar tanpa penguasaan materi inti."\nHubungan antara Teks 1 dan Teks 2 adalah ...',
    options: [
      'Teks 2 membantah seluruh manfaat pembelajaran berbasis proyek yang dijelaskan pada Teks 1.',
      'Teks 2 memberikan syarat dan catatan kritis atas keberhasilan metode yang dipaparkan pada Teks 1.',
      'Teks 1 dan Teks 2 membahas dua metode evaluasi yang tidak saling berkaitan.',
      'Teks 2 merupakan contoh penerapan langsung dari pernyataan pada Teks 1.',
      'Teks 1 menyimpulkan kelemahan yang dikemukakan pada Teks 2.'
    ],
    correctIndex: 1,
    explanation:
      'Teks 1 menjelaskan keunggulan pembelajaran berbasis proyek, sedangkan Teks 2 melengkapinya dengan kondisi/prasyarat (pendampingan terstruktur dan rubrik jelas) agar risiko kegagalan penguasaan materi dapat dihindari.'
  },
  {
    id: 'q-lbi-5',
    fieldId: 'lbi',
    materialId: 'lbi-inferensi-teks',
    difficulty: 'Dasar',
    question:
      'Bacalah kutipan berikut:\n"Hutan mangrove di wilayah pesisir berfungsi sebagai sabuk hijau alami yang meredam energi gelombang pasang sekaligus menjadi habitat pemijahan berbagai biota laut bernilai ekonomis."\nBerdasarkan kutipan tersebut, manakah pernyataan yang bernilai BENAR?',
    options: [
      'Hutan mangrove hanya bermanfaat bagi kelestarian ekosistem darat.',
      'Keberadaan mangrove berkontribusi pada perlindungan pesisir dan ketahanan ekonomi perikanan.',
      'Gelombang pasang dapat dihilangkan sepenuhnya apabila pesisir ditanami mangrove.',
      'Biota laut tidak dapat berkembang biak di luar kawasan hutan mangrove.',
      'Fungsi ekologis mangrove bertentangan dengan pemanfaatan ekonomi masyarakat pesisir.'
    ],
    correctIndex: 1,
    explanation:
      'Teks secara eksplisit menyebut dua fungsi utama: meredam gelombang pasang (perlindungan pesisir) dan menjadi habitat pemijahan biota laut bernilai ekonomis (mendukung ekonomi perikanan).'
  },
  // LBE Questions
  {
    id: 'q-lbe-1',
    fieldId: 'lbe',
    materialId: 'lbe-main-idea-inference',
    difficulty: 'Menengah',
    question:
      'Read the following excerpt:\n"Although remote work offers employees greater flexibility and eliminates daily commuting stress, organizations must intentionally design collaborative rituals to prevent gradual erosion of team cohesion."\nWhich of the following best reflects the author’s perspective?',
    options: [
      'Remote work should be abolished because it destroys team cohesion.',
      'Eliminating commuting stress is the only advantage of remote work.',
      'Remote work is beneficial, yet it requires deliberate strategies to maintain team connectedness.',
      'Employees prefer working in offices rather than having flexible schedules.',
      'Team cohesion improves automatically when employees work from home.'
    ],
    correctIndex: 2,
    explanation:
      'The author acknowledges clear benefits of remote work (flexibility, less commuting stress) while emphasizing the need for intentional collaborative practices to protect team cohesion.'
  },
  {
    id: 'q-lbe-2',
    fieldId: 'lbe',
    materialId: 'lbe-main-idea-inference',
    difficulty: 'Lanjutan',
    question:
      'In the sentence "Researchers remain cautious about extrapolating laboratory findings to complex coastal ecosystems," the word "extrapolating" is closest in meaning to ...',
    options: [
      'concealing',
      'extending conclusions',
      'disproving',
      'simplifying equipment',
      'repeating experiments'
    ],
    correctIndex: 1,
    explanation:
      '"Extrapolating" in scientific writing means extending or projecting findings from a known, controlled context (laboratory) to a broader or unknown situation (complex coastal ecosystems).'
  },
  {
    id: 'q-lbe-3',
    fieldId: 'lbe',
    materialId: 'lbe-main-idea-inference',
    difficulty: 'Dasar',
    question:
      'Read the passage:\n"Sleep deprivation impairs not only attention and working memory, but also the brain’s ability to consolidate newly acquired information into long-term storage."\nWhat is the main topic of the passage?',
    options: [
      'Methods to cure chronic insomnia in university students',
      'The cognitive consequences of insufficient sleep on memory and focus',
      'How long-term memories are stored during physical exercise',
      'Differences between short-term attention and visual perception',
      'Why adults require fewer hours of sleep than adolescents'
    ],
    correctIndex: 1,
    explanation:
      'The passage directly summarizes how lack of sleep negatively impacts cognitive functions: attention, working memory, and memory consolidation.'
  },
  {
    id: 'q-lbe-4',
    fieldId: 'lbe',
    materialId: 'lbe-main-idea-inference',
    difficulty: 'Menengah',
    question:
      'Read the excerpt:\n"Critics often dismiss citizen science projects as lacking professional rigor; however, standardized digital protocols and cross-verification tools have enabled volunteers to generate datasets comparable in accuracy to those collected by specialists."\nWhat is the author’s tone toward citizen science?',
    options: [
      'Skeptical and dismissive',
      'Indifferent and detached',
      'Supportive and defensive of its credibility',
      'Alarmist and pessimistic',
      'Sarcastic and critical'
    ],
    correctIndex: 2,
    explanation:
      'By countering critics with evidence ("standardized digital protocols and cross-verification tools have enabled volunteers to generate datasets comparable in accuracy"), the author defends and supports the reliability of citizen science.'
  },
  {
    id: 'q-lbe-5',
    fieldId: 'lbe',
    materialId: 'lbe-main-idea-inference',
    difficulty: 'Lanjutan',
    question:
      'Read the excerpt:\n"While solar panel efficiency has climbed steadily over the past decade, grid-scale adoption remains constrained by intermittency—the simple fact that sunlight does not align neatly with peak evening electricity demand."\nBased on the text, what is the primary obstacle to wider grid-scale solar adoption?',
    options: [
      'The declining efficiency of modern photovoltaic cells',
      'A mismatch between energy generation times and peak consumption hours',
      'Excessive electricity supply during evening hours',
      'The inability of power grids to transmit renewable energy',
      'Lack of public interest in clean energy technologies'
    ],
    correctIndex: 1,
    explanation:
      'The text defines "intermittency" as the misalignment between when sunlight is available (daytime) and when electricity demand peaks (evening).'
  },
  // PM Questions
  {
    id: 'q-pm-1',
    fieldId: 'pm',
    materialId: 'pm-pemodelan-kontekstual',
    difficulty: 'Menengah',
    question:
      'Rata-rata nilai ujian matematika 15 siswa di sebuah kelas adalah 76. Setelah 5 siswa mengikuti ujian susulan dan nilainya digabungkan, rata-rata kelas meningkat menjadi 78. Berapakah rata-rata nilai kelima siswa yang mengikuti ujian susulan tersebut?',
    options: ['80', '82', '84', '86', '88'],
    correctIndex: 2,
    explanation:
      'Jumlah nilai awal 15 siswa = 15 × 76 = 1.140. Jumlah nilai total 20 siswa = 20 × 78 = 1.560. Jumlah nilai 5 siswa susulan = 1.560 - 1.140 = 420. Rata-rata 5 siswa tersebut = 420 / 5 = 84.'
  },
  {
    id: 'q-pm-2',
    fieldId: 'pm',
    materialId: 'pm-pemodelan-kontekstual',
    difficulty: 'Lanjutan',
    question:
      'Sebuah layanan ekspedisi menetapkan tarif pengiriman paket dalam kota sebesar Rp12.000,00 untuk 2 kg pertama dan Rp4.500,00 untuk setiap 1 kg berikutnya (pembulatan ke atas per kilogram). Jika Budi membayar Rp34.500,00 untuk mengirim satu paket, berapakah berat maksimal paket Budi?',
    options: ['5 kg', '6 kg', '7 kg', '8 kg', '9 kg'],
    correctIndex: 2,
    explanation:
      'Biaya setelah 2 kg pertama = Rp34.500 - Rp12.000 = Rp22.500. Tambahan berat = 22.500 / 4.500 = 5 kg. Jadi berat total maksimal paket adalah 2 kg + 5 kg = 7 kg.'
  },
  {
    id: 'q-pm-3',
    fieldId: 'pm',
    materialId: 'pm-pemodelan-kontekstual',
    difficulty: 'Dasar',
    question:
      'Sebuah tangki air berkapasitas 1.200 liter diisi menggunakan keran A dengan debit 15 liter/menit. Setelah 30 menit, keran B dibuka untuk membantu pengisian dengan debit 10 liter/menit hingga tangki penuh. Berapa menit waktu total yang diperlukan untuk mengisi tangki hingga penuh?',
    options: ['45 menit', '50 menit', '55 menit', '60 menit', '65 menit'],
    correctIndex: 3,
    explanation:
      'Volume air yang terisi selama 30 menit pertama oleh keran A = 30 × 15 = 450 liter. Sisa kapasitas tangki = 1.200 - 450 = 750 liter. Debit gabungan keran A dan B = 15 + 10 = 25 liter/menit. Waktu mengisi sisa tangki = 750 / 25 = 30 menit. Waktu total = 30 + 30 = 60 menit.'
  },
  {
    id: 'q-pm-4',
    fieldId: 'pm',
    materialId: 'pm-pemodelan-kontekstual',
    difficulty: 'Menengah',
    question:
      'Sebuah kedai kopi menjual dua paket minuman: Paket Hemat (2 kopi susu dan 1 roti bakar) seharga Rp46.000,00 dan Paket Rame (3 kopi susu dan 2 roti bakar) seharga Rp74.000,00. Jika Rina membeli 1 kopi susu dan 1 roti bakar, berapa rupiah yang harus ia bayar?',
    options: ['Rp26.000,00', 'Rp28.000,00', 'Rp30.000,00', 'Rp32.000,00', 'Rp34.000,00'],
    correctIndex: 1,
    explanation:
      'Misalkan harga 1 kopi susu = k dan 1 roti bakar = r. Diketahui 2k + r = 46.000 dan 3k + 2r = 74.000. Kurangkan kedua persamaan: (3k + 2r) - (2k + r) = 74.000 - 46.000 ⇒ k + r = 28.000. Jadi harga 1 kopi susu dan 1 roti bakar adalah Rp28.000,00.'
  },
  {
    id: 'q-pm-5',
    fieldId: 'pm',
    materialId: 'pm-pemodelan-kontekstual',
    difficulty: 'Lanjutan',
    question:
      'Sebuah lahan berbentuk persegi panjang memiliki keliling 64 meter. Jika panjang lahan tersebut 8 meter lebih panjang daripada lebarnya, berapakah luas maksimal kolam ikan yang dapat dibuat di dalam lahan tersebut apabila harus disisakan jalan setapak selebar 1 meter di sekeliling tepi lahan?',
    options: ['168 m²', '180 m²', '192 m²', '210 m²', '240 m²'],
    correctIndex: 1,
    explanation:
      'Keliling = 2(p + l) = 64 ⇒ p + l = 32. Karena p = l + 8, maka (l + 8) + l = 32 ⇒ 2l = 24 ⇒ l = 12 m dan p = 20 m. Karena disisakan jalan setapak 1 meter di setiap sisi (kiri-kanan dan atas-bawah), ukuran kolam menjadi panjang = 20 - 2 = 18 m dan lebar = 12 - 2 = 10 m. Luas kolam = 18 × 10 = 180 m².'
  }
];

// Verified Institutional & Program Relations (SNPMB / PDDikti Reference Structure)
// Note: Specific annual quota/applicant numbers are only displayed when verified or explicitly marked as pending verification.
const PTN_CATALOG = [
  {
    id: 'ui',
    name: 'Universitas Indonesia (UI)',
    type: 'Universitas Negeri',
    province: 'Jawa Barat & DKI Jakarta',
    city: 'Depok / Salemba',
    source: 'Portal SNPMB & PDDikti Kemdiktisaintek',
    programs: [
      { id: 'ui-ilkom', name: 'Ilmu Komputer', degree: 'S1', group: 'Saintek / Komputasi', dataStatus: 'Terdaftar Resmi SNPMB (Cek kuota berjalan di sidata-ptn-snpmb.bppp.kemdikbud.go.id)' },
      { id: 'ui-fk', name: 'Pendidikan Dokter', degree: 'S1', group: 'Kesehatan', dataStatus: 'Terdaftar Resmi SNPMB (Cek kuota berjalan di sidata-ptn-snpmb.bppp.kemdikbud.go.id)' },
      { id: 'ui-fh', name: 'Ilmu Hukum', degree: 'S1', group: 'Sosial & Hukum', dataStatus: 'Terdaftar Resmi SNPMB (Cek kuota berjalan di sidata-ptn-snpmb.bppp.kemdikbud.go.id)' },
      { id: 'ui-feb-akuntansi', name: 'Akuntansi', degree: 'S1', group: 'Ekonomi & Bisnis', dataStatus: 'Terdaftar Resmi SNPMB (Cek kuota berjalan di sidata-ptn-snpmb.bppp.kemdikbud.go.id)' },
      { id: 'ui-psikologi', name: 'Psikologi', degree: 'S1', group: 'Psikologi', dataStatus: 'Terdaftar Resmi SNPMB (Cek kuota berjalan di sidata-ptn-snpmb.bppp.kemdikbud.go.id)' },
      { id: 'ui-ti', name: 'Teknik Industri', degree: 'S1', group: 'Rekayasa', dataStatus: 'Terdaftar Resmi SNPMB (Cek kuota berjalan di sidata-ptn-snpmb.bppp.kemdikbud.go.id)' }
    ]
  },
  {
    id: 'itb',
    name: 'Institut Teknologi Bandung (ITB)',
    type: 'Institut Negeri',
    province: 'Jawa Barat',
    city: 'Bandung / Jatinangor',
    source: 'Portal SNPMB & PDDikti Kemdiktisaintek',
    programs: [
      { id: 'itb-stei-k', name: 'Sekolah Teknik Elektro dan Informatika - Komputasi (STEI-K)', degree: 'S1', group: 'Fakultas/Sekolah Tahap Pertama', dataStatus: 'Terdaftar Resmi SNPMB (Penjurusan tahun kedua sesuai aturan ITB)' },
      { id: 'itb-fti', name: 'Fakultas Teknologi Industri (FTI)', degree: 'S1', group: 'Fakultas/Sekolah Tahap Pertama', dataStatus: 'Terdaftar Resmi SNPMB (Penjurusan tahun kedua sesuai aturan ITB)' },
      { id: 'itb-ftmd', name: 'Fakultas Teknik Mesin dan Dirgantara (FTMD)', degree: 'S1', group: 'Fakultas/Sekolah Tahap Pertama', dataStatus: 'Terdaftar Resmi SNPMB (Penjurusan tahun kedua sesuai aturan ITB)' },
      { id: 'itb-sbm', name: 'Sekolah Bisnis dan Manajemen (SBM)', degree: 'S1', group: 'Bisnis & Manajemen', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'itb-fsrd', name: 'Fakultas Seni Rupa dan Desain (FSRD)', degree: 'S1', group: 'Seni & Desain (Portofolio)', dataStatus: 'Terdaftar Resmi SNPMB' }
    ]
  },
  {
    id: 'ugm',
    name: 'Universitas Gadjah Mada (UGM)',
    type: 'Universitas Negeri',
    province: 'DI Yogyakarta',
    city: 'Sleman, Yogyakarta',
    source: 'Portal SNPMB & PDDikti Kemdiktisaintek',
    programs: [
      { id: 'ugm-kedokteran', name: 'Kedokteran', degree: 'S1', group: 'Kesehatan', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'ugm-ilkom', name: 'Ilmu Komputer', degree: 'S1', group: 'MIPA & Komputasi', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'ugm-hi', name: 'Ilmu Hubungan Internasional', degree: 'S1', group: 'Sosial & Politik', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'ugm-manajemen', name: 'Manajemen', degree: 'S1', group: 'Ekonomi & Bisnis', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'ugm-trpl', name: 'Teknologi Rekayasa Perangkat Lunak', degree: 'D4 (Sarjana Terapan)', group: 'Sekolah Vokasi UGM', dataStatus: 'Terdaftar Resmi SNPMB' }
    ]
  },
  {
    id: 'its',
    name: 'Institut Teknologi Sepuluh Nopember (ITS)',
    type: 'Institut Negeri',
    province: 'Jawa Timur',
    city: 'Surabaya',
    source: 'Portal SNPMB & PDDikti Kemdiktisaintek',
    programs: [
      { id: 'its-if', name: 'Teknik Informatika', degree: 'S1', group: 'Teknologi Elektro & Informatika Cerdas', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'its-si', name: 'Sistem Informasi', degree: 'S1', group: 'Teknologi Elektro & Informatika Cerdas', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'its-tk', name: 'Teknik Kimia', degree: 'S1', group: 'Teknologi Industri & Rekayasa Sistem', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'its-statistika', name: 'Statistika', degree: 'S1', group: 'Sains & Analitika Data', dataStatus: 'Terdaftar Resmi SNPMB' }
    ]
  },
  {
    id: 'ipb',
    name: 'IPB University (Institut Pertanian Bogor)',
    type: 'Institut Negeri',
    province: 'Jawa Barat',
    city: 'Bogor',
    source: 'Portal SNPMB & PDDikti Kemdiktisaintek',
    programs: [
      { id: 'ipb-ilkom', name: 'Ilmu Komputer', degree: 'S1', group: 'Sekolah Sains Data, Matematika & Informatika', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'ipb-statistika', name: 'Statistika dan Sains Data', degree: 'S1', group: 'Sekolah Sains Data, Matematika & Informatika', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'ipb-gizi', name: 'Ilmu Gizi', degree: 'S1', group: 'Ekologi Manusia', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'ipb-agribisnis', name: 'Agribisnis', degree: 'S1', group: 'Ekonomi & Manajemen', dataStatus: 'Terdaftar Resmi SNPMB' }
    ]
  },
  {
    id: 'unair',
    name: 'Universitas Airlangga (UNAIR)',
    type: 'Universitas Negeri',
    province: 'Jawa Timur',
    city: 'Surabaya',
    source: 'Portal SNPMB & PDDikti Kemdiktisaintek',
    programs: [
      { id: 'unair-fk', name: 'Kedokteran', degree: 'S1', group: 'Kesehatan', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'unair-farmasi', name: 'Farmasi', degree: 'S1', group: 'Kesehatan', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'unair-fh', name: 'Ilmu Hukum', degree: 'S1', group: 'Hukum', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'unair-sainsdata', name: 'Teknologi Sains Data', degree: 'S1', group: 'Teknologi Maju & Multidisiplin', dataStatus: 'Terdaftar Resmi SNPMB' }
    ]
  },
  {
    id: 'undip',
    name: 'Universitas Diponegoro (UNDIP)',
    type: 'Universitas Negeri',
    province: 'Jawa Tengah',
    city: 'Semarang',
    source: 'Portal SNPMB & PDDikti Kemdiktisaintek',
    programs: [
      { id: 'undip-ts', name: 'Teknik Sipil', degree: 'S1', group: 'Teknik', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'undip-kesmas', name: 'Kesehatan Masyarakat', degree: 'S1', group: 'Kesehatan', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'undip-ekonomi', name: 'Ekonomi', degree: 'S1', group: 'Ekonomika & Bisnis', dataStatus: 'Terdaftar Resmi SNPMB' }
    ]
  },
  {
    id: 'ub',
    name: 'Universitas Brawijaya (UB)',
    type: 'Universitas Negeri',
    province: 'Jawa Timur',
    city: 'Malang',
    source: 'Portal SNPMB & PDDikti Kemdiktisaintek',
    programs: [
      { id: 'ub-ti', name: 'Teknik Informatika', degree: 'S1', group: 'Ilmu Komputer', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'ub-agro', name: 'Agroekoteknologi', degree: 'S1', group: 'Pertanian', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'ub-adm', name: 'Ilmu Administrasi Bisnis', degree: 'S1', group: 'Ilmu Administrasi', dataStatus: 'Terdaftar Resmi SNPMB' }
    ]
  },
  {
    id: 'unhas',
    name: 'Universitas Hasanuddin (UNHAS)',
    type: 'Universitas Negeri',
    province: 'Sulawesi Selatan',
    city: 'Makassar',
    source: 'Portal SNPMB & PDDikti Kemdiktisaintek',
    programs: [
      { id: 'unhas-fk', name: 'Pendidikan Dokter', degree: 'S1', group: 'Kedokteran', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'unhas-kelautan', name: 'Ilmu Kelautan', degree: 'S1', group: 'Ilmu Kelautan & Perikanan', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'unhas-tp', name: 'Teknik Pertambangan', degree: 'S1', group: 'Teknik', dataStatus: 'Terdaftar Resmi SNPMB' }
    ]
  },
  {
    id: 'usu',
    name: 'Universitas Sumatera Utara (USU)',
    type: 'Universitas Negeri',
    province: 'Sumatera Utara',
    city: 'Medan',
    source: 'Portal SNPMB & PDDikti Kemdiktisaintek',
    programs: [
      { id: 'usu-fk', name: 'Pendidikan Dokter', degree: 'S1', group: 'Kedokteran', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'usu-ti', name: 'Teknologi Informasi', degree: 'S1', group: 'Ilmu Komputer & Teknologi Informasi', dataStatus: 'Terdaftar Resmi SNPMB' },
      { id: 'usu-akuntansi', name: 'Akuntansi', degree: 'S1', group: 'Ekonomi & Bisnis', dataStatus: 'Terdaftar Resmi SNPMB' }
    ]
  },
  {
    id: 'pnj',
    name: 'Politeknik Negeri Jakarta (PNJ)',
    type: 'Politeknik Negeri',
    province: 'Jawa Barat',
    city: 'Depok',
    source: 'Portal SNPMB Vokasi & PDDikti',
    programs: [
      { id: 'pnj-ti', name: 'Teknik Informatika', degree: 'D4 (Sarjana Terapan)', group: 'Teknik Informatika & Komputer', dataStatus: 'Terdaftar Resmi SNPMB Vokasi' },
      { id: 'pnj-tmd', name: 'Teknik Multimedia Digital', degree: 'D4 (Sarjana Terapan)', group: 'Teknik Informatika & Komputer', dataStatus: 'Terdaftar Resmi SNPMB Vokasi' },
      { id: 'pnj-keuangan', name: 'Keuangan dan Perbankan', degree: 'D4 (Sarjana Terapan)', group: 'Akuntansi', dataStatus: 'Terdaftar Resmi SNPMB Vokasi' },
      { id: 'pnj-konstruksi', name: 'Teknik Konstruksi Gedung', degree: 'D3', group: 'Teknik Sipil', dataStatus: 'Terdaftar Resmi SNPMB Vokasi' }
    ]
  },
  {
    id: 'polban',
    name: 'Politeknik Negeri Bandung (POLBAN)',
    type: 'Politeknik Negeri',
    province: 'Jawa Barat',
    city: 'Bandung Barat',
    source: 'Portal SNPMB Vokasi & PDDikti',
    programs: [
      { id: 'polban-ti', name: 'Teknik Informatika', degree: 'D4 (Sarjana Terapan)', group: 'Teknik Komputer & Informatika', dataStatus: 'Terdaftar Resmi SNPMB Vokasi' },
      { id: 'polban-aero', name: 'Teknik Aeronautika', degree: 'D3', group: 'Teknik Mesin', dataStatus: 'Terdaftar Resmi SNPMB Vokasi' },
      { id: 'polban-energi', name: 'Teknik Konservasi Energi', degree: 'D4 (Sarjana Terapan)', group: 'Teknik Konversi Energi', dataStatus: 'Terdaftar Resmi SNPMB Vokasi' }
    ]
  },
  {
    id: 'pens',
    name: 'Politeknik Elektronika Negeri Surabaya (PENS)',
    type: 'Politeknik Negeri',
    province: 'Jawa Timur',
    city: 'Surabaya',
    source: 'Portal SNPMB Vokasi & PDDikti',
    programs: [
      { id: 'pens-ti', name: 'Teknik Informatika', degree: 'D4 (Sarjana Terapan)', group: 'Teknik Informatika & Komputer', dataStatus: 'Terdaftar Resmi SNPMB Vokasi' },
      { id: 'pens-mekatronika', name: 'Teknik Mekatronika', degree: 'D4 (Sarjana Terapan)', group: 'Teknik Elektro', dataStatus: 'Terdaftar Resmi SNPMB Vokasi' },
      { id: 'pens-sainsdata', name: 'Sains Data Terapan', degree: 'D4 (Sarjana Terapan)', group: 'Teknik Informatika & Komputer', dataStatus: 'Terdaftar Resmi SNPMB Vokasi' }
    ]
  }
];

// ============================================================================
// 2. REUSABLE UI COMPONENTS (THEME-AWARE, ACCESSIBLE, MODULAR)
// ============================================================================

const Badge = ({ children, variant = 'neutral', className = '' }) => {
  const variants = {
    neutral: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    primary: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
    warning: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
    danger: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70'
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${variants[variant] || variants.neutral} ${className}`}>
      {children}
    </span>
  );
};

const Card = ({ children, className = '', onClick }) => (
  <div
    onClick={onClick}
    className={`rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-all duration-200 ${
      onClick ? 'cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md' : ''
    } ${className}`}
  >
    {children}
  </div>
);

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  onClick
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed select-none';
  const variants = {
    primary: 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white shadow-sm',
    secondary:
      'bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 border border-slate-200 dark:border-slate-700',
    outline:
      'bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700',
    ghost: 'bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300',
    success: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
  };
  const sizes = {
    sm: 'px-3.5 py-2 text-xs min-h-[36px]',
    md: 'px-5 py-2.5 text-sm min-h-[44px]',
    lg: 'px-6 py-3.5 text-base min-h-[48px]'
  };
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
};

const EmptyState = ({ icon: Icon, title, description, actionLabel, onAction }) => (
  <div className="flex flex-col items-center justify-center text-center p-8 sm:p-12 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/50">
    <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1.5">{title}</h3>
    <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mb-6 leading-relaxed">{description}</p>
    {actionLabel && onAction && (
      <Button onClick={onAction} size="md">
        {actionLabel}
      </Button>
    )}
  </div>
);

// ============================================================================
// 3. INTERACTIVE HORIZONTAL FIELD CAROUSEL (TOUCH SWIPE + MOUSE DRAG + ARROWS)
// ============================================================================

const FieldCarousel = ({ fields, selectedFieldId, onSelectField, completedMaterialIds, materials }) => {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const updateActiveIndicator = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    const idx = Math.round(ratio * (fields.length - 1));
    setActiveIndex(Math.min(Math.max(idx, 0), fields.length - 1));
  };

  const scrollByDirection = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = 300;
    el.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
  };

  const handleMouseDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false
    };
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.3;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            Bidang Kajian Resmi SNBT
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Geser kartu ke samping atau pilih bidang untuk memfilter katalog materi.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-label="Geser bidang kajian ke kiri"
            onClick={() => scrollByDirection(-1)}
            className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Geser bidang kajian ke kanan"
            onClick={() => scrollByDirection(1)}
            className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={updateActiveIndicator}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className={`flex gap-4 overflow-x-auto pb-3 pt-1 snap-x snap-mandatory scroll-smooth select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ scrollbarWidth: 'none' }}
      >
        <div
          onClick={() => {
            if (!dragState.current.moved) onSelectField('all');
          }}
          className={`snap-start shrink-0 w-[260px] sm:w-[285px] rounded-2xl p-5 border transition-all ${
            selectedFieldId === 'all'
              ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 dark:border-indigo-500 ring-1 ring-indigo-500/30'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <Badge variant={selectedFieldId === 'all' ? 'primary' : 'neutral'}>Semua Subtes</Badge>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {materials.length} Modul
            </span>
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 mb-1.5">
            Seluruh Bidang Kajian
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            Menampilkan gabungan lengkap 7 subtes TPS dan Tes Literasi SNBT.
          </p>
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            {completedMaterialIds.length} / {materials.length} modul selesai
          </div>
        </div>

        {fields.map((field) => {
          const fieldMaterials = materials.filter((m) => m.fieldId === field.id);
          const doneCount = fieldMaterials.filter((m) => completedMaterialIds.includes(m.id)).length;
          const isSelected = selectedFieldId === field.id;

          return (
            <div
              key={field.id}
              onClick={() => {
                if (!dragState.current.moved) onSelectField(field.id);
              }}
              className={`snap-start shrink-0 w-[265px] sm:w-[295px] rounded-2xl p-5 border transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 dark:border-indigo-500 ring-1 ring-indigo-500/30'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant={isSelected ? 'primary' : 'neutral'}>{field.code}</Badge>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {fieldMaterials.length} Modul
                  </span>
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 mb-1.5">
                  {field.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {field.shortDesc}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">{field.group}</span>
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  {doneCount}/{fieldMaterials.length} selesai
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Position Indicator Dots */}
      <div className="flex items-center justify-center gap-1.5 pt-1">
        {fields.map((f, idx) => (
          <button
            key={f.id}
            type="button"
            aria-label={`Posisi ${idx + 1}`}
            onClick={() => {
              if (!trackRef.current) return;
              const maxScroll = trackRef.current.scrollWidth - trackRef.current.clientWidth;
              const target = (idx / Math.max(fields.length - 1, 1)) * maxScroll;
              trackRef.current.scrollTo({ left: target, behavior: 'smooth' });
            }}
            className={`h-1.5 rounded-full transition-all ${
              activeIndex === idx
                ? 'w-6 bg-indigo-600 dark:bg-indigo-400'
                : 'w-1.5 bg-slate-300 dark:bg-slate-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// 4. INTERACTIVE QUIZ / MINI DRILL ENGINE
// ============================================================================

const QuizEngine = ({
  title,
  subtitle,
  questions,
  timedSeconds = 0,
  onComplete,
  onExit
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(timedSeconds);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (timedSeconds > 0) {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            handleFinish(true);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, timedSeconds]);

  const currentQuestion = questions[currentIdx];

  const handleSelectOption = (optionIdx) => {
    if (submitted) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx
    }));
  };

  const handleFinish = (autoSubmitted = false) => {
    setSubmitted(true);
    let correctCount = 0;
    const wrongIds = [];
    const perField = {};

    questions.forEach((q) => {
      const userAns = answers[q.id];
      const isCorrect = userAns === q.correctIndex;
      if (isCorrect) {
        correctCount += 1;
      } else {
        wrongIds.push(q.id);
      }
      if (!perField[q.fieldId]) {
        perField[q.fieldId] = { total: 0, correct: 0 };
      }
      perField[q.fieldId].total += 1;
      if (isCorrect) perField[q.fieldId].correct += 1;
    });

    const accuracy = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

    if (onComplete) {
      onComplete({
        title,
        totalQuestions: questions.length,
        correctCount,
        wrongCount: questions.length - correctCount,
        accuracy,
        durationSeconds: elapsedSeconds,
        wrongIds,
        perField,
        autoSubmitted,
        timestamp: new Date().toISOString()
      });
    }
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (!questions || questions.length === 0) {
    return (
      <EmptyState
        icon={HelpCircle}
        title="Belum Ada Soal pada Mode Ini"
        description="Pilih kategori atau materi lain untuk memulai sesi latihan."
        actionLabel="Kembali"
        onAction={onExit}
      />
    );
  }

  if (submitted) {
    const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const accuracy = Math.round((correctCount / questions.length) * 100);

    // Identify strongest & weakest field in this session
    const fieldBreakdown = Object.entries(
      questions.reduce((acc, q) => {
        if (!acc[q.fieldId]) acc[q.fieldId] = { total: 0, correct: 0 };
        acc[q.fieldId].total += 1;
        if (answers[q.id] === q.correctIndex) acc[q.fieldId].correct += 1;
        return acc;
      }, {})
    ).map(([fieldId, stat]) => {
      const f = SNBT_FIELDS.find((item) => item.id === fieldId);
      return {
        fieldId,
        name: f ? f.name : fieldId,
        accuracy: Math.round((stat.correct / stat.total) * 100),
        correct: stat.correct,
        total: stat.total
      };
    });

    const sortedFields = [...fieldBreakdown].sort((a, b) => b.accuracy - a.accuracy);
    const strongest = sortedFields[0];
    const weakest = sortedFields[sortedFields.length - 1];

    return (
      <div className="space-y-6">
        <Card className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <Badge variant="success" className="mb-2">Evaluasi Selesai</Badge>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">{title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Waktu pengerjaan: {formatTime(elapsedSeconds)}
              </p>
            </div>
            <Button variant="secondary" onClick={onExit}>
              Selesai & Kembali
            </Button>
          </div>

          {/* Summary Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-6">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Akurasi</div>
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{accuracy}%</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Total Soal</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">{questions.length}</div>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/50">
              <div className="text-xs text-emerald-700 dark:text-emerald-400 mb-1">Jawaban Benar</div>
              <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">{correctCount}</div>
            </div>
            <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-800/50">
              <div className="text-xs text-rose-700 dark:text-rose-400 mb-1">Jawaban Salah</div>
              <div className="text-2xl font-bold text-rose-700 dark:text-rose-400">
                {questions.length - correctCount}
              </div>
            </div>
          </div>

          {/* Diagnostic Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                Bidang Dikuasai
              </div>
              <div className="font-bold text-slate-900 dark:text-slate-100">
                {strongest ? `${strongest.name} (${strongest.accuracy}%)` : '-'}
              </div>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
                Perlu Ditingkatkan
              </div>
              <div className="font-bold text-slate-900 dark:text-slate-100">
                {weakest ? `${weakest.name} (${weakest.accuracy}%)` : '-'}
              </div>
            </div>
          </div>

          {/* Detailed Explanations */}
          <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 mb-4">
            Pembahasan Lengkap Setiap Soal
          </h3>
          <div className="space-y-4">
            {questions.map((q, idx) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.correctIndex;
              const fieldInfo = SNBT_FIELDS.find((f) => f.id === q.fieldId);

              return (
                <div
                  key={q.id}
                  className={`p-5 rounded-xl border ${
                    isCorrect
                      ? 'border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/30 dark:bg-emerald-950/20'
                      : 'border-rose-200 dark:border-rose-800/60 bg-rose-50/30 dark:bg-rose-950/20'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
                        Soal #{idx + 1}
                      </span>
                      <Badge variant="neutral">{fieldInfo?.name}</Badge>
                      <Badge variant="neutral">{q.difficulty}</Badge>
                    </div>
                    {isCorrect ? (
                      <Badge variant="success">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Benar
                      </Badge>
                    ) : (
                      <Badge variant="danger">
                        <XCircle className="w-3.5 h-3.5" />{' '}
                        {userAns === undefined ? 'Tidak Dijawab' : 'Kurang Tepat'}
                      </Badge>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 whitespace-pre-line mb-4 leading-relaxed">
                    {q.question}
                  </p>

                  <div className="space-y-2 mb-4">
                    {q.options.map((opt, optIdx) => {
                      const isTargetCorrect = optIdx === q.correctIndex;
                      const isUserSelected = optIdx === userAns;
                      let optionStyle =
                        'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300';
                      if (isTargetCorrect) {
                        optionStyle =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-medium';
                      } else if (isUserSelected && !isTargetCorrect) {
                        optionStyle =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                      }
                      return (
                        <div
                          key={optIdx}
                          className={`p-3 rounded-lg border text-xs sm:text-sm flex items-start gap-2.5 ${optionStyle}`}
                        >
                          <span className="font-bold shrink-0">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
                      Pembahasan
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {q.explanation}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;

  return (
    <Card className="p-5 sm:p-8">
      {/* Quiz Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">{title}</h2>
          {subtitle && <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
            <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            {timedSeconds > 0 ? `Sisa: ${formatTime(remainingSeconds)}` : formatTime(elapsedSeconds)}
          </div>
          <Button variant="ghost" size="sm" onClick={onExit}>
            Keluar
          </Button>
        </div>
      </div>

      {/* Question Navigator Pills */}
      <div className="flex items-center gap-2 overflow-x-auto py-4">
        {questions.map((q, idx) => {
          const isAnswered = answers[q.id] !== undefined;
          const isCurrent = idx === currentIdx;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentIdx(idx)}
              className={`w-9 h-9 rounded-lg text-xs font-bold shrink-0 transition ${
                isCurrent
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : isAnswered
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Active Question Body */}
      <div className="py-4">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="primary">
            Soal {currentIdx + 1} dari {questions.length}
          </Badge>
          <Badge variant="neutral">{currentQuestion.difficulty}</Badge>
        </div>

        <p className="text-base sm:text-lg text-slate-900 dark:text-slate-100 font-medium whitespace-pre-line leading-relaxed mb-6">
          {currentQuestion.question}
        </p>

        <div className="space-y-3">
          {currentQuestion.options.map((option, optIdx) => {
            const isSelected = answers[currentQuestion.id] === optIdx;
            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => handleSelectOption(optIdx)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 min-h-[52px] ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/50 dark:border-indigo-500 text-slate-900 dark:text-slate-100 ring-1 ring-indigo-500/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                    isSelected
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {String.fromCharCode(65 + optIdx)}
                </span>
                <span className="text-sm sm:text-base leading-relaxed pt-0.5">{option}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800">
        <Button
          variant="outline"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((prev) => Math.max(prev - 1, 0))}
        >
          <ChevronLeft className="w-4 h-4" /> Sebelumnya
        </Button>

        <span className="text-xs text-slate-500 dark:text-slate-400">
          Terjawab: {answeredCount} / {questions.length}
        </span>

        {currentIdx < questions.length - 1 ? (
          <Button onClick={() => setCurrentIdx((prev) => Math.min(prev + 1, questions.length - 1))}>
            Berikutnya <ChevronRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button variant="success" onClick={() => handleFinish(false)}>
            Kumpulkan Jawaban <Check className="w-4 h-4" />
          </Button>
        )}
      </div>
    </Card>
  );
};

// ============================================================================
// 5. AUTHENTICATION VIEW (ZERO PRE-FILLED DATA, FULL FRONTEND VALIDATION)
// ============================================================================

const AuthView = ({ onAuthenticated, onCancel }) => {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [infoNotice, setInfoNotice] = useState('');

  const resetForm = (nextMode) => {
    setMode(nextMode);
    setFullName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setAgreedTerms(false);
    setErrors({});
    setInfoNotice('');
  };

  const validate = () => {
    const nextErrors = {};
    if (mode === 'register' && !fullName.trim()) {
      nextErrors.fullName = 'Nama lengkap wajib diisi.';
    }
    if (!email.trim()) {
      nextErrors.email = 'Alamat email wajib diisi.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Format alamat email tidak valid.';
    }
    if (!password) {
      nextErrors.password = 'Kata sandi wajib diisi.';
    } else if (password.length < 8) {
      nextErrors.password = 'Kata sandi minimal terdiri dari 8 karakter.';
    }
    if (mode === 'register') {
      if (!confirmPassword) {
        nextErrors.confirmPassword = 'Konfirmasi kata sandi wajib diisi.';
      } else if (confirmPassword !== password) {
        nextErrors.confirmPassword = 'Konfirmasi kata sandi tidak cocok.';
      }
      if (!agreedTerms) {
        nextErrors.agreedTerms = 'Anda perlu menyetujui Ketentuan Penggunaan dan Kebijakan Privasi.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanEmail = email.trim().toLowerCase();
    const derivedName =
      mode === 'register'
        ? fullName.trim()
        : cleanEmail.split('@')[0].replace(/[._-]/g, ' ');

    onAuthenticated({
      name: derivedName,
      email: cleanEmail,
      createdAt: new Date().toISOString()
    });
  };

  return (
    <div className="max-w-md mx-auto py-8 sm:py-12 px-4">
      <Card className="p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">
            W
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {mode === 'login' ? 'Masuk ke WEBNEOU' : 'Buat Akun Belajar'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ruang Belajar dan Persiapan Masuk PTN
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 mb-6">
          <button
            type="button"
            onClick={() => resetForm('login')}
            className={`py-2 text-sm font-semibold rounded-lg transition ${
              mode === 'login'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => resetForm('register')}
            className={`py-2 text-sm font-semibold rounded-lg transition ${
              mode === 'register'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Daftar
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {mode === 'register' && (
            <div>
              <label
                htmlFor="auth-fullname"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Nama Lengkap <span className="text-rose-500">*</span>
              </label>
              <input
                id="auth-fullname"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Masukkan nama lengkap Anda"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {errors.fullName && (
                <p className="text-xs text-rose-600 dark:text-rose-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                </p>
              )}
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Alamat Email <span className="text-rose-500">*</span>
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan alamat email aktif"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.email && (
              <p className="text-xs text-rose-600 dark:text-rose-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="auth-password"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Kata Sandi <span className="text-rose-500">*</span>
              </label>
              {mode === 'login' && (
                <button
                  type="button"
                  onClick={() =>
                    setInfoNotice(
                      'Pemulihan kata sandi memerlukan layanan email/backend autentikasi. Silakan hubungi administrator atau daftar ulang akun lokal Anda.'
                    )
                  }
                  className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Lupa kata sandi?
                </button>
              )}
            </div>
            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                className="w-full pl-4 pr-11 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 p-1"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-rose-600 dark:text-rose-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.password}
              </p>
            )}
          </div>

          {mode === 'register' && (
            <>
              <div>
                <label
                  htmlFor="auth-confirm-password"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Konfirmasi Kata Sandi <span className="text-rose-500">*</span>
                </label>
                <input
                  id="auth-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi kata sandi Anda"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {errors.confirmPassword && (
                  <p className="text-xs text-rose-600 dark:text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.confirmPassword}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="mt-1 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Saya menyetujui Ketentuan Penggunaan dan Kebijakan Privasi penyimpanan progres belajar WEBNEOU.
                  </span>
                </label>
                {errors.agreedTerms && (
                  <p className="text-xs text-rose-600 dark:text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.agreedTerms}
                  </p>
                )}
              </div>
            </>
          )}

          {infoNotice && (
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300">
              {infoNotice}
            </div>
          )}

          <div className="pt-2 space-y-2.5">
            <Button type="submit" className="w-full">
              {mode === 'login' ? (
                <>
                  <LogIn className="w-4 h-4" /> Masuk ke Ruang Belajar
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" /> Daftar & Mulai Belajar
                </>
              )}
            </Button>
            <Button type="button" variant="ghost" className="w-full" onClick={onCancel}>
              Kembali ke Beranda
            </Button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 shrink-0 text-indigo-600 dark:text-indigo-400 mt-0.5" />
          <span>
            Sesi belajar dikelola pada perangkat Anda tanpa data contoh bawaan. Integrasi autentikasi lintas-perangkat membutuhkan koneksi layanan backend/database.
          </span>
        </div>
      </Card>
    </div>
  );
};

// ============================================================================
// 6. TARGET PTN & PROGRAM STUDI SELECTOR (RELATIONAL & VERIFIED SOURCES)
// ============================================================================

const TargetPTNView = ({ targets, onSaveTargets }) => {
  const [searchCampus, setSearchCampus] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [activeSlot, setActiveSlot] = useState(0); // 0 = Pilihan 1, 1 = Pilihan 2

  const filteredInstitutions = useMemo(() => {
    return PTN_CATALOG.filter((inst) => {
      const matchesType = filterType === 'all' || inst.type === filterType;
      const q = searchCampus.trim().toLowerCase();
      const matchesQuery =
        !q ||
        inst.name.toLowerCase().includes(q) ||
        inst.province.toLowerCase().includes(q) ||
        inst.city.toLowerCase().includes(q) ||
        inst.programs.some((p) => p.name.toLowerCase().includes(q));
      return matchesType && matchesQuery;
    });
  }, [searchCampus, filterType]);

  const currentSlot = targets[activeSlot] || { institutionId: '', programId: '' };
  const selectedInstitution = PTN_CATALOG.find((i) => i.id === currentSlot.institutionId) || null;

  const handleSelectInstitution = (instId) => {
    const next = [...targets];
    next[activeSlot] = { institutionId: instId, programId: '' };
    onSaveTargets(next);
  };

  const handleSelectProgram = (progId) => {
    const next = [...targets];
    next[activeSlot] = { ...currentSlot, programId: progId };
    onSaveTargets(next);
  };

  const handleClearSlot = (slotIdx) => {
    const next = [...targets];
    next[slotIdx] = { institutionId: '', programId: '' };
    onSaveTargets(next);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <Badge variant="primary" className="mb-2">Perencanaan Akademik SNPMB</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Target Kampus & Program Studi
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            Pilih hingga dua target Perguruan Tinggi Negeri (Universitas, Institut, atau Politeknik Negeri). Daftar program studi otomatis menyesuaikan kampus yang dipilih.
          </p>
        </div>
      </div>

      {/* Comparison Cards for Pilihan 1 & Pilihan 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[0, 1].map((slotIdx) => {
          const slotData = targets[slotIdx] || { institutionId: '', programId: '' };
          const inst = PTN_CATALOG.find((i) => i.id === slotData.institutionId);
          const prog = inst?.programs.find((p) => p.id === slotData.programId);
          const isEditing = activeSlot === slotIdx;

          return (
            <Card
              key={slotIdx}
              onClick={() => setActiveSlot(slotIdx)}
              className={`p-5 sm:p-6 transition-all ${
                isEditing
                  ? 'ring-2 ring-indigo-600 dark:ring-indigo-500 border-indigo-600 dark:border-indigo-500'
                  : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <Badge variant={isEditing ? 'primary' : 'neutral'}>
                  Pilihan Target #{slotIdx + 1} {isEditing ? '(Sedang Diatur)' : ''}
                </Badge>
                {inst && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClearSlot(slotIdx);
                    }}
                    className="text-xs text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400"
                  >
                    Atur Ulang
                  </button>
                )}
              </div>

              {inst && prog ? (
                <div className="space-y-3">
                  <div>
                    <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {inst.type} • {inst.city}, {inst.province}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {prog.name}
                    </h3>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {inst.name}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="success">Jenjang {prog.degree}</Badge>
                    <Badge variant="neutral">{prog.group}</Badge>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Status & Daya Tampung:</span>{' '}
                      {prog.dataStatus}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Sumber Rujukan:</span>{' '}
                      {inst.source}
                    </div>
                  </div>
                </div>
              ) : inst ? (
                <div className="py-4">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{inst.name}</div>
                  <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">
                    Kampus telah dipilih. Silakan pilih program studi yang tersedia di bawah.
                  </p>
                </div>
              ) : (
                <div className="py-5 text-sm text-slate-500 dark:text-slate-400">
                  Belum ada target untuk Pilihan #{slotIdx + 1}. Klik kartu ini lalu pilih perguruan tinggi dan program studi di bawah.
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Step 1: Select Institution */}
      <Card className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              1. Pilih Perguruan Tinggi Negeri (Pilihan #{activeSlot + 1})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Mencakup Universitas Negeri, Institut Negeri, dan Politeknik Negeri.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchCampus}
                onChange={(e) => setSearchCampus(e.target.value)}
                placeholder="Cari kampus, kota, atau prodi..."
                className="w-full sm:w-64 pl-9 pr-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <select
              aria-label="Filter jenis perguruan tinggi"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">Semua Jenis PTN</option>
              <option value="Universitas Negeri">Universitas Negeri</option>
              <option value="Institut Negeri">Institut Negeri</option>
              <option value="Politeknik Negeri">Politeknik Negeri</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[340px] overflow-y-auto pr-1">
          {filteredInstitutions.map((inst) => {
            const isSelected = currentSlot.institutionId === inst.id;
            return (
              <button
                key={inst.id}
                type="button"
                onClick={() => handleSelectInstitution(inst.id)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/50 dark:border-indigo-500'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                    {inst.type}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {inst.programs.length} prodi
                  </span>
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-slate-100">{inst.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {inst.city}, {inst.province}
                </div>
              </button>
            );
          })}
        </div>

        {/* Step 2: Program Studi Linked Strictly to Selected Institution */}
        {selectedInstitution && (
          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                2. Pilih Program Studi di {selectedInstitution.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Menampilkan hanya program studi yang terdaftar pada {selectedInstitution.name}.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {selectedInstitution.programs.map((prog) => {
                const isProgSelected = currentSlot.programId === prog.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => handleSelectProgram(prog.id)}
                    className={`text-left p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                      isProgSelected
                        ? 'border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40 dark:border-emerald-500'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm text-slate-900 dark:text-slate-100">
                        {prog.name}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Jenjang: {prog.degree} • {prog.group}
                      </div>
                    </div>
                    {isProgSelected && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-start gap-3 text-xs text-slate-600 dark:text-slate-400">
          <Info className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Transparansi Data Akademik:</strong> WEBNEOU tidak menampilkan angka passing grade atau rasio keketatan spekulatif. Rujukan resmi daya tampung dan jumlah peminat tahun berjalan dapat diverifikasi langsung melalui portal resmi SNPMB (sidata-ptn-snpmb.bppp.kemdikbud.go.id) dan PDDikti.
          </p>
        </div>
      </Card>
    </div>
  );
};

// ============================================================================
// 7. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Theme state (persisted safely in session/local preference if available)
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = window.localStorage?.getItem('webneou_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch (_) {
      // Ignore storage access errors in restricted iframes
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage?.setItem('webneou_theme', darkMode ? 'dark' : 'light');
    } catch (_) {
      // Ignore storage access errors
    }
  }, [darkMode]);

  // Navigation & User State (NO pre-filled user data)
  const [activePage, setActivePage] = useState('landing'); // 'landing' | 'auth' | 'catalog' | 'material-detail' | 'practice' | 'ptn' | 'dashboard'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Learning Progress State (Real activity only, starts empty)
  const [completedMaterialIds, setCompletedMaterialIds] = useState([]);
  const [studiedMaterialIds, setStudiedMaterialIds] = useState([]);
  const [quizHistory, setQuizHistory] = useState([]);
  const [wrongQuestionIds, setWrongQuestionIds] = useState([]);
  const [studyDates, setStudyDates] = useState([]); // Array of 'YYYY-MM-DD'
  const [ptnTargets, setPtnTargets] = useState([
    { institutionId: '', programId: '' },
    { institutionId: '', programId: '' }
  ]);

  // Catalog & Search Filters
  const [selectedFieldId, setSelectedFieldId] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [activeMaterialId, setActiveMaterialId] = useState(null);
  const [miniDrillActive, setMiniDrillActive] = useState(false);

  // Practice Mode State
  const [activeQuizConfig, setActiveQuizConfig] = useState(null);
  const [practiceFieldSelection, setPracticeFieldSelection] = useState('pu');

  const todayStr = new Date().toISOString().slice(0, 10);

  const recordStudyToday = () => {
    setStudyDates((prev) => (prev.includes(todayStr) ? prev : [...prev, todayStr]));
  };

  // Filtered & Sorted Materials
  const filteredMaterials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = MATERIALS_DATA.filter((m) => {
      const matchField = selectedFieldId === 'all' || m.fieldId === selectedFieldId;
      const matchDiff = difficultyFilter === 'all' || m.difficulty === difficultyFilter;
      const fieldObj = SNBT_FIELDS.find((f) => f.id === m.fieldId);
      const matchQuery =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.subtopic.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        (fieldObj && fieldObj.name.toLowerCase().includes(q));
      return matchField && matchDiff && matchQuery;
    });

    if (sortBy === 'duration-asc') {
      list = [...list].sort((a, b) => a.estimatedMinutes - b.estimatedMinutes);
    } else if (sortBy === 'title-asc') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [selectedFieldId, difficultyFilter, searchQuery, sortBy]);

  const activeMaterial = useMemo(
    () => MATERIALS_DATA.find((m) => m.id === activeMaterialId) || null,
    [activeMaterialId]
  );

  const openMaterialDetail = (materialId) => {
    setActiveMaterialId(materialId);
    setMiniDrillActive(false);
    setStudiedMaterialIds((prev) => (prev.includes(materialId) ? prev : [...prev, materialId]));
    recordStudyToday();
    setActivePage('material-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkMaterialComplete = (materialId) => {
    setCompletedMaterialIds((prev) => (prev.includes(materialId) ? prev : [...prev, materialId]));
    recordStudyToday();
  };

  const handleQuizComplete = (result) => {
    setQuizHistory((prev) => [result, ...prev]);
    recordStudyToday();
    setWrongQuestionIds((prev) => {
      const nextSet = new Set(prev);
      result.wrongIds.forEach((id) => nextSet.add(id));
      return Array.from(nextSet);
    });
  };

  // Dashboard Analytics Derived Strictly from Real User Activity
  const analytics = useMemo(() => {
    const totalQuestionsAnswered = quizHistory.reduce((sum, item) => sum + item.totalQuestions, 0);
    const totalCorrect = quizHistory.reduce((sum, item) => sum + item.correctCount, 0);
    const totalDurationSec = quizHistory.reduce((sum, item) => sum + item.durationSeconds, 0);
    const overallAccuracy =
      totalQuestionsAnswered > 0 ? Math.round((totalCorrect / totalQuestionsAnswered) * 100) : 0;

    // Per-field accuracy
    const fieldStats = SNBT_FIELDS.map((field) => {
      let total = 0;
      let correct = 0;
      quizHistory.forEach((session) => {
        if (session.perField && session.perField[field.id]) {
          total += session.perField[field.id].total;
          correct += session.perField[field.id].correct;
        }
      });
      return {
        id: field.id,
        code: field.code,
        name: field.name,
        total,
        correct,
        accuracy: total > 0 ? Math.round((correct / total) * 100) : null
      };
    });

    const practicedFields = fieldStats.filter((f) => f.accuracy !== null);
    const sortedByAcc = [...practicedFields].sort((a, b) => b.accuracy - a.accuracy);
    const strongestField = sortedByAcc[0] || null;
    const weakestField = sortedByAcc.length > 0 ? sortedByAcc[sortedByAcc.length - 1] : null;

    // Score progression chart data
    const progressionData = [...quizHistory]
      .reverse()
      .map((item, index) => ({
        sesi: `Sesi ${index + 1}`,
        akurasi: item.accuracy,
        soal: item.totalQuestions
      }));

    // Streak calculation (consecutive days ending today or yesterday)
    let streak = 0;
    if (studyDates.length > 0) {
      const sortedDates = [...studyDates].sort().reverse();
      const today = new Date(todayStr);
      let cursor = new Date(sortedDates[0]);
      const diffFromToday = Math.round((today - cursor) / (1000 * 60 * 60 * 24));
      if (diffFromToday <= 1) {
        streak = 1;
        for (let i = 1; i < sortedDates.length; i++) {
          const prevDate = new Date(sortedDates[i]);
          const gap = Math.round((cursor - prevDate) / (1000 * 60 * 60 * 24));
          if (gap === 1) {
            streak += 1;
            cursor = prevDate;
          } else {
            break;
          }
        }
      }
    }

    // Gamification: Level & Achievements derived from real actions
    const xp =
      completedMaterialIds.length * 50 +
      totalCorrect * 15 +
      quizHistory.length * 20;
    const level = Math.floor(xp / 150) + 1;
    const nextLevelXp = level * 150;

    const achievements = [
      {
        id: 'ach-first-material',
        title: 'Langkah Pertama',
        desc: 'Menyelesaikan 1 modul materi pembelajaran.',
        unlocked: completedMaterialIds.length >= 1
      },
      {
        id: 'ach-ten-questions',
        title: 'Analis Tekun',
        desc: 'Mengerjakan minimal 10 soal latihan.',
        unlocked: totalQuestionsAnswered >= 10
      },
      {
        id: 'ach-high-accuracy',
        title: 'Presisi Tinggi',
        desc: 'Mencapai akurasi minimal 80% pada sesi latihan.',
        unlocked: quizHistory.some((q) => q.accuracy >= 80 && q.totalQuestions >= 2)
      },
      {
        id: 'ach-ptn-target',
        title: 'Kompas Masa Depan',
        desc: 'Menetapkan pilihan target PTN dan Program Studi.',
        unlocked: ptnTargets.some((t) => t.institutionId && t.programId)
      }
    ];

    const missions = [
      {
        id: 'mis-material',
        title: 'Selesaikan 2 modul materi',
        current: Math.min(completedMaterialIds.length, 2),
        target: 2
      },
      {
        id: 'mis-questions',
        title: 'Kerjakan 10 soal latihan',
        current: Math.min(totalQuestionsAnswered, 10),
        target: 10
      },
      {
        id: 'mis-target',
        title: 'Lengkapi 2 pilihan target PTN',
        current: ptnTargets.filter((t) => t.institutionId && t.programId).length,
        target: 2
      }
    ];

    return {
      totalQuestionsAnswered,
      totalCorrect,
      totalDurationMin: Math.max(1, Math.round(totalDurationSec / 60)),
      hasDuration: totalDurationSec > 0,
      overallAccuracy,
      fieldStats,
      practicedFields,
      strongestField,
      weakestField,
      progressionData,
      streak,
      xp,
      level,
      nextLevelXp,
      achievements,
      missions
    };
  }, [quizHistory, completedMaterialIds, studyDates, ptnTargets, todayStr]);

  const navItems = [
    { id: 'landing', label: 'Beranda' },
    { id: 'catalog', label: 'Katalog Materi' },
    { id: 'practice', label: 'Latihan & Bank Soal' },
    { id: 'ptn', label: 'Target PTN' },
    { id: 'dashboard', label: 'Dashboard' }
  ];

  const navigateTo = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    if (pageId !== 'practice') {
      setActiveQuizConfig(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 flex flex-col">
      {/* ====================================================================
          TOP NAVIGATION BAR (RESPONSIVE, STICKY, ACCESSIBLE)
         ==================================================================== */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => navigateTo('landing')}
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-base shadow-sm">
              W
            </div>
            <div>
              <span className="font-extrabold tracking-tight text-lg text-slate-900 dark:text-white block leading-none">
                WEBNEOU
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                Persiapan Masuk PTN
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive =
                activePage === item.id ||
                (item.id === 'catalog' && activePage === 'material-detail');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Theme Toggle + Auth */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={darkMode ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'}
              onClick={() => setDarkMode((prev) => !prev)}
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 max-w-[140px] truncate">
                  {user.name}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setUser(null);
                    navigateTo('landing');
                  }}
                >
                  <LogOut className="w-4 h-4" /> Keluar
                </Button>
              </div>
            ) : (
              <Button
                variant="primary"
                size="sm"
                className="hidden sm:inline-flex"
                onClick={() => navigateTo('auth')}
              >
                <LogIn className="w-4 h-4" /> Masuk
              </Button>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-label="Buka menu navigasi"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium ${
                  activePage === item.id
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              {user ? (
                <div className="flex items-center justify-between px-2 py-1">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Masuk sebagai: {user.name}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setUser(null);
                      setMobileMenuOpen(false);
                    }}
                  >
                    Keluar
                  </Button>
                </div>
              ) : (
                <Button className="w-full" onClick={() => navigateTo('auth')}>
                  <LogIn className="w-4 h-4" /> Masuk / Daftar Akun
                </Button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          MAIN CONTENT AREA
         ==================================================================== */}
      <main className="flex-1">
        {/* ------------------------------------------------------------------
            PAGE 1: LANDING PAGE (CLEAN HERO WITHOUT "AI MASUK PTN" OR FAKE STATS)
           ------------------------------------------------------------------ */}
        {activePage === 'landing' && (
          <div className="space-y-16 sm:space-y-24 pb-20">
            {/* Hero Section */}
            <section className="pt-10 sm:pt-16 lg:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <Badge variant="primary">
                    <GraduationCap className="w-3.5 h-3.5" /> Ruang Belajar & Persiapan Masuk PTN
                  </Badge>

                  <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                    WEBNEOU — Persiapan Terstruktur Menuju Perguruan Tinggi Negeri Impian
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    Pelajari konsep inti 7 subtes SNBT secara sistematis, uji pemahaman melalui mini drill dan bank soal berpembahasan, serta rencanakan pilihan kampus dan program studi tujuanmu dalam satu ruang belajar yang tenang dan terukur.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Button size="lg" onClick={() => navigateTo('catalog')}>
                      Mulai Belajar Sekarang <ArrowRight className="w-4 h-4" />
                    </Button>
                    <Button size="lg" variant="secondary" onClick={() => navigateTo('practice')}>
                      Eksplorasi Bank Soal
                    </Button>
                  </div>
                </div>

                {/* Clean Educational Illustration Card */}
                <div className="lg:col-span-5">
                  <Card className="p-6 sm:p-7 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-900/70">
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                          <Compass className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            Alur Belajar WEBNEOU
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            Struktur Kurikulum SNBT
                          </div>
                        </div>
                      </div>
                      <Badge variant="neutral">7 Subtes</Badge>
                    </div>

                    <div className="space-y-3">
                      {[
                        {
                          step: '01',
                          title: 'Pahami Konsep & Contoh',
                          desc: 'Materi mendalam dengan tips dan analisis kesalahan umum.'
                        },
                        {
                          step: '02',
                          title: 'Uji Diri dengan Mini Drill',
                          desc: 'Latihan terfokus langsung setelah membaca setiap modul.'
                        },
                        {
                          step: '03',
                          title: 'Simulasi Bank Soal & Review',
                          desc: 'Latihan per subtes, campuran, berbatas waktu, dan ulangi soal salah.'
                        },
                        {
                          step: '04',
                          title: 'Pemetaan Target PTN & Prodi',
                          desc: 'Bandingkan dua pilihan kampus dan program studi tujuan.'
                        }
                      ].map((item) => (
                        <div
                          key={item.step}
                          className="flex items-start gap-3.5 p-3 rounded-xl bg-white dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800"
                        >
                          <span className="text-xs font-extrabold px-2 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                            {item.step}
                          </span>
                          <div>
                            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {item.title}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </section>

            {/* Section 1: Keunggulan Platform */}
            <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  Dirancang untuk Fokus Belajar Jangka Panjang
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
                  Setiap fitur disusun untuk membantu pemahaman konsep secara mendalam tanpa distraksi visual.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    Materi Sistematis & Bertahap
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Setiap modul dilengkapi tujuan belajar, penjabaran konsep, studi kasus, tips pengerjaan, serta peringatan kesalahan umum yang sering menjebak peserta.
                  </p>
                </Card>

                <Card className="p-6 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <ListChecks className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    Latihan Adaptif & Review Kesalahan
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Kerjakan latihan per materi, per bidang kajian, simulasi berbatas waktu, hingga mode khusus untuk mengulang soal yang pernah salah dijawab.
                  </p>
                </Card>

                <Card className="p-6 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    Pemilihan Kampus & Prodi Terhubung
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Eksplorasi Universitas Negeri, Institut Negeri, dan Politeknik Negeri dengan daftar program studi yang terikat akurat pada masing-masing institusi.
                  </p>
                </Card>
              </div>
            </section>

            {/* Section 2: Bidang Kajian (Interactive Carousel) */}
            <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <FieldCarousel
                fields={SNBT_FIELDS}
                selectedFieldId={selectedFieldId}
                onSelectField={(fieldId) => {
                  setSelectedFieldId(fieldId);
                  navigateTo('catalog');
                }}
                completedMaterialIds={completedMaterialIds}
                materials={MATERIALS_DATA}
              />
            </section>

            {/* Section 3: Target Kampus & Dashboard Preview */}
            <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <Badge variant="primary">Target PTN & Program Studi</Badge>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Bandingkan Dua Pilihan Kampus Tujuanmu
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Pilih Perguruan Tinggi Negeri impianmu—mulai dari Universitas Negeri, Institut Negeri, hingga Politeknik Negeri—dan tentukan dua pilihan program studi dengan rujukan sumber resmi SNPMB dan PDDikti.
                  </p>
                </div>
                <div>
                  <Button variant="secondary" onClick={() => navigateTo('ptn')}>
                    Atur Target PTN <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>

              <Card className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <Badge variant="success">Analisis Perkembangan Belajar</Badge>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Pantau Akurasi & Konsistensi Harian Secara Nyata
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Dashboard menampilkan grafik perkembangan akurasi, pemetaan subtes terkuat dan yang perlu ditingkatkan, serta misi belajar harian berdasarkan aktivitas latihanmu yang sebenarnya.
                  </p>
                </div>
                <div>
                  <Button variant="secondary" onClick={() => navigateTo('dashboard')}>
                    Buka Dashboard Belajar <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </section>

            {/* Section 4: Final Call to Action */}
            <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <Card className="p-8 sm:p-10 bg-indigo-600 dark:bg-indigo-950 border-indigo-600 dark:border-indigo-800 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-bold">
                    Siap Memulai Sesi Belajarmu Hari Ini?
                  </h2>
                  <p className="text-sm sm:text-base text-indigo-100 leading-relaxed">
                    Mulai dari memahami konsep dasar subtes pilihanmu, kerjakan mini drill, dan catat setiap kemajuan menuju kampus tujuan.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigateTo('catalog')}
                    className="px-6 py-3.5 rounded-xl bg-white text-indigo-700 font-bold text-sm hover:bg-indigo-50 transition shadow-sm"
                  >
                    Mulai Belajar
                  </button>
                  {!user && (
                    <button
                      type="button"
                      onClick={() => navigateTo('auth')}
                      className="px-6 py-3.5 rounded-xl bg-indigo-700/80 hover:bg-indigo-700 text-white border border-indigo-400/40 font-semibold text-sm transition"
                    >
                      Buat Akun
                    </button>
                  )}
                </div>
              </Card>
            </section>
          </div>
        )}

        {/* ------------------------------------------------------------------
            PAGE 2: LOGIN & REGISTRATION
           ------------------------------------------------------------------ */}
        {activePage === 'auth' && (
          <AuthView
            onAuthenticated={(userData) => {
              setUser(userData);
              navigateTo('dashboard');
            }}
            onCancel={() => navigateTo('landing')}
          />
        )}

        {/* ------------------------------------------------------------------
            PAGE 3: LEARNING MATERIAL CATALOG
           ------------------------------------------------------------------ */}
        {activePage === 'catalog' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <Badge variant="primary" className="mb-2">Katalog Pembelajaran SNBT</Badge>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                  Materi Belajar & Mini Drill
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Pilih bidang kajian atau cari topik spesifik untuk mempelajari konsep dan mengerjakan latihan terarah.
                </p>
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                Progres Selesai:{' '}
                <span className="font-bold text-indigo-600 dark:text-indigo-400">
                  {completedMaterialIds.length} / {MATERIALS_DATA.length} Modul
                </span>
              </div>
            </div>

            {/* Interactive Field Carousel */}
            <FieldCarousel
              fields={SNBT_FIELDS}
              selectedFieldId={selectedFieldId}
              onSelectField={setSelectedFieldId}
              completedMaterialIds={completedMaterialIds}
              materials={MATERIALS_DATA}
            />

            {/* Search & Filter Toolbar */}
            <Card className="p-4 sm:p-5">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-6 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari judul materi, submateri, atau kata kunci..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="md:col-span-3">
                  <select
                    aria-label="Filter tingkat kesulitan"
                    value={difficultyFilter}
                    onChange={(e) => setDifficultyFilter(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="all">Semua Tingkat Kesulitan</option>
                    <option value="Dasar">Tingkat Dasar</option>
                    <option value="Menengah">Tingkat Menengah</option>
                    <option value="Lanjutan">Tingkat Lanjutan</option>
                  </select>
                </div>
                <div className="md:col-span-3">
                  <select
                    aria-label="Urutkan materi"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="default">Urutan Kurikulum</option>
                    <option value="duration-asc">Durasi Tercepat</option>
                    <option value="title-asc">Judul (A - Z)</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Material Cards Grid */}
            {filteredMaterials.length === 0 ? (
              <EmptyState
                icon={Search}
                title="Materi Tidak Ditemukan"
                description="Tidak ada modul materi yang cocok dengan kata kunci atau filter yang Anda pilih."
                actionLabel="Atur Ulang Filter"
                onAction={() => {
                  setSelectedFieldId('all');
                  setDifficultyFilter('all');
                  setSearchQuery('');
                }}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredMaterials.map((mat) => {
                  const fieldObj = SNBT_FIELDS.find((f) => f.id === mat.fieldId);
                  const isCompleted = completedMaterialIds.includes(mat.id);
                  const isStudied = studiedMaterialIds.includes(mat.id);
                  const drillCount = QUESTION_BANK.filter((q) => q.materialId === mat.id).length;

                  return (
                    <Card
                      key={mat.id}
                      onClick={() => openMaterialDetail(mat.id)}
                      className="p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <Badge variant="primary">{fieldObj?.code}</Badge>
                          <div className="flex items-center gap-1.5">
                            <Badge variant="neutral">{mat.difficulty}</Badge>
                            {isCompleted ? (
                              <Badge variant="success">Selesai</Badge>
                            ) : isStudied ? (
                              <Badge variant="warning">Diproses</Badge>
                            ) : null}
                          </div>
                        </div>

                        <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mb-1">
                          {fieldObj?.name} • {mat.subtopic}
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2 leading-snug">
                          {mat.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                          {mat.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {mat.estimatedMinutes} menit
                        </span>
                        <span className="font-semibold text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1">
                          Buka Modul ({drillCount} Drill) <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------
            PAGE 4: MATERIAL DETAIL & INTEGRATED MINI DRILL
           ------------------------------------------------------------------ */}
        {activePage === 'material-detail' && activeMaterial && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button variant="ghost" size="sm" onClick={() => navigateTo('catalog')}>
                <ChevronLeft className="w-4 h-4" /> Kembali ke Katalog Materi
              </Button>
              <div className="flex items-center gap-2">
                {completedMaterialIds.includes(activeMaterial.id) ? (
                  <Badge variant="success">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Modul Selesai
                  </Badge>
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleMarkMaterialComplete(activeMaterial.id)}
                  >
                    <Check className="w-4 h-4" /> Tandai Selesai
                  </Button>
                )}
              </div>
            </div>

            {miniDrillActive ? (
              <QuizEngine
                title={`Mini Drill: ${activeMaterial.title}`}
                subtitle="Latihan soal terfokus untuk menguji pemahaman materi yang baru dipelajari."
                questions={QUESTION_BANK.filter((q) => q.materialId === activeMaterial.id)}
                onComplete={(res) => {
                  handleQuizComplete(res);
                  handleMarkMaterialComplete(activeMaterial.id);
                }}
                onExit={() => setMiniDrillActive(false)}
              />
            ) : (
              <Card className="p-6 sm:p-10 space-y-8">
                {/* Header */}
                <div className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="primary">
                      {SNBT_FIELDS.find((f) => f.id === activeMaterial.fieldId)?.name}
                    </Badge>
                    <Badge variant="neutral">{activeMaterial.subtopic}</Badge>
                    <Badge variant="neutral">{activeMaterial.difficulty}</Badge>
                    <span className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1 ml-1">
                      <Clock className="w-3.5 h-3.5" /> Estimasi {activeMaterial.estimatedMinutes} menit
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                    {activeMaterial.title}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeMaterial.summary}
                  </p>
                </div>

                {/* Learning Objectives */}
                <div className="p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/70 space-y-2.5">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    Tujuan Pembelajaran
                  </h2>
                  <ul className="space-y-2">
                    {activeMaterial.objectives.map((obj, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-slate-800 dark:text-slate-200 flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Systematic Concept Explanation */}
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    Penjelasan Konsep
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activeMaterial.conceptIntro}
                  </p>

                  <div className="space-y-4 pt-2">
                    {activeMaterial.deepExplanation.map((sec, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-2"
                      >
                        <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                          {sec.heading}
                        </h3>
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {sec.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Example & Analysis */}
                <div className="p-5 sm:p-6 rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Contoh Penerapan: {activeMaterial.example.caseTitle}
                  </div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line bg-white dark:bg-slate-900 p-4 rounded-xl border border-emerald-200/70 dark:border-emerald-900/50">
                    {activeMaterial.example.statement}
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>Analisis:</strong> {activeMaterial.example.analysis}
                  </p>
                </div>

                {/* Tips & Common Mistakes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      Tips Memahami Materi
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {activeMaterial.tips.map((tip, i) => (
                        <li key={i} className="leading-relaxed">
                          • {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      Kesalahan Umum yang Sering Terjadi
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {activeMaterial.commonMistakes.map((mistake, i) => (
                        <li key={i} className="leading-relaxed">
                          • {mistake}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Recap */}
                <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-sm text-slate-800 dark:text-slate-200">
                  <strong>Rangkuman Inti:</strong> {activeMaterial.recap}
                </div>

                {/* Mini Drill CTA */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                      Uji Pemahaman dengan Mini Drill
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Soal latihan khusus topik "{activeMaterial.subtopic}" beserta pembahasan.
                    </p>
                  </div>
                  <Button size="lg" onClick={() => setMiniDrillActive(true)}>
                    Mulai Mini Drill <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------
            PAGE 5: QUESTION BANK & PRACTICE MODES
           ------------------------------------------------------------------ */}
        {activePage === 'practice' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
            {activeQuizConfig ? (
              <QuizEngine
                title={activeQuizConfig.title}
                subtitle={activeQuizConfig.subtitle}
                questions={activeQuizConfig.questions}
                timedSeconds={activeQuizConfig.timedSeconds}
                onComplete={handleQuizComplete}
                onExit={() => setActiveQuizConfig(null)}
              />
            ) : (
              <>
                <div>
                  <Badge variant="primary" className="mb-2">Bank Soal Terstruktur SNBT</Badge>
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                    Sistem Latihan & Simulasi Soal
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
                    Pilih mode latihan sesuai kebutuhan belajarmu. Setiap soal disusun berdasarkan kompetensi resmi SNBT dan dilengkapi pembahasan terperinci.
                  </p>
                </div>

                {/* 4 Practice Modes Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Mode A: Per Bidang Kajian */}
                  <Card className="p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <Badge variant="primary">Mode A • Fokus Subtes</Badge>
                      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                        Latihan per Bidang Kajian
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Perdalam ketajaman pada satu bidang kajian SNBT tertentu tanpa batas waktu.
                      </p>
                      <div>
                        <label
                          htmlFor="practice-field-select"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Pilih Bidang Kajian:
                        </label>
                        <select
                          id="practice-field-select"
                          value={practiceFieldSelection}
                          onChange={(e) => setPracticeFieldSelection(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                        >
                          {SNBT_FIELDS.map((f) => (
                            <option key={f.id} value={f.id}>
                              {f.code} — {f.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <Button
                      onClick={() => {
                        const fieldObj = SNBT_FIELDS.find((f) => f.id === practiceFieldSelection);
                        const qs = QUESTION_BANK.filter((q) => q.fieldId === practiceFieldSelection);
                        setActiveQuizConfig({
                          title: `Latihan Bidang: ${fieldObj?.name}`,
                          subtitle: 'Mode fokus subtes tanpa batas waktu',
                          questions: qs,
                          timedSeconds: 0
                        });
                      }}
                    >
                      Mulai Latihan Subtes <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Card>

                  {/* Mode B: Latihan Campuran */}
                  <Card className="p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <Badge variant="neutral">Mode B • Lintas Subtes</Badge>
                      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                        Latihan Campuran Terstruktur
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Kombinasi soal dari ketujuh subtes TPS dan Literasi untuk melatih kelincahan berpindah pola pikir antarbidang.
                      </p>
                    </div>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        // Pick 1-2 representative questions from each field in structured order
                        const mixed = SNBT_FIELDS.flatMap((f) =>
                          QUESTION_BANK.filter((q) => q.fieldId === f.id).slice(0, 1)
                        );
                        setActiveQuizConfig({
                          title: 'Latihan Campuran 7 Subtes SNBT',
                          subtitle: '7 soal terstruktur mewakili seluruh bidang kajian',
                          questions: mixed,
                          timedSeconds: 0
                        });
                      }}
                    >
                      Mulai Latihan Campuran <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Card>

                  {/* Mode C: Latihan dengan Batas Waktu */}
                  <Card className="p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <Badge variant="warning">Mode C • Simulasi Tempo</Badge>
                      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                        Latihan dengan Batas Waktu (10 Menit)
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Simulasi pengerjaan 8 soal lintas subtes dengan penghitung mundur 10 menit untuk melatih manajemen waktu ujian.
                      </p>
                    </div>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        const timedQs = QUESTION_BANK.slice(0, 8);
                        setActiveQuizConfig({
                          title: 'Simulasi Berbatas Waktu (10 Menit)',
                          subtitle: 'Jawaban otomatis dikumpulkan saat waktu habis',
                          questions: timedQs,
                          timedSeconds: 600
                        });
                      }}
                    >
                      Mulai Simulasi Timer <Clock className="w-4 h-4" />
                    </Button>
                  </Card>

                  {/* Mode D: Review Kesalahan */}
                  <Card className="p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <Badge variant="danger">Mode D • Perbaikan Akurasi</Badge>
                      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                        Review Kesalahan ({wrongQuestionIds.length} Soal)
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Ulangi khusus soal-soal yang pernah kamu jawab kurang tepat pada sesi latihan sebelumnya hingga benar-benar dikuasai.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      disabled={wrongQuestionIds.length === 0}
                      onClick={() => {
                        const reviewQs = QUESTION_BANK.filter((q) =>
                          wrongQuestionIds.includes(q.id)
                        );
                        setActiveQuizConfig({
                          title: 'Review Soal yang Pernah Salah',
                          subtitle: 'Fokus memperbaiki konsep yang masih keliru',
                          questions: reviewQs,
                          timedSeconds: 0
                        });
                      }}
                    >
                      <RotateCcw className="w-4 h-4" />
                      {wrongQuestionIds.length === 0
                        ? 'Belum Ada Riwayat Kesalahan'
                        : `Latih Ulang ${wrongQuestionIds.length} Soal`}
                    </Button>
                  </Card>
                </div>
              </>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------
            PAGE 6: TARGET PTN & PROGRAM STUDI
           ------------------------------------------------------------------ */}
        {activePage === 'ptn' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <TargetPTNView targets={ptnTargets} onSaveTargets={setPtnTargets} />
          </div>
        )}

        {/* ------------------------------------------------------------------
            PAGE 7: ANALYTICS DASHBOARD & GAMIFICATION (REAL DATA ONLY)
           ------------------------------------------------------------------ */}
        {activePage === 'dashboard' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                  {user ? `Halo, ${user.name}` : 'Dashboard Perkembangan Belajar'}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Seluruh statistik, grafik, streak, dan pencapaian dihitung langsung dari aktivitas belajarmu yang nyata.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/70 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-500" />
                  <div>
                    <div className="text-xs text-amber-800 dark:text-amber-300 font-semibold">
                      {analytics.streak} Hari Streak
                    </div>
                  </div>
                </div>
                <div className="px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800/70">
                  <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                    Level {analytics.level} ({analytics.xp}/{analytics.nextLevelXp} XP)
                  </div>
                </div>
              </div>
            </div>

            {/* Empty State if Zero Activity */}
            {studiedMaterialIds.length === 0 && quizHistory.length === 0 ? (
              <EmptyState
                icon={BarChart3}
                title="Belum ada aktivitas belajar. Mulai pelajari materi pertamamu untuk melihat perkembangan di sini."
                description="Setelah Anda membuka modul materi atau mengerjakan latihan soal, dashboard akan otomatis menampilkan grafik akurasi, analisis subtes terkuat, serta pencapaian belajar Anda."
                actionLabel="Pelajari Materi Pertama"
                onAction={() => navigateTo('catalog')}
              />
            ) : (
              <>
                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="p-5">
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                      Materi Dipelajari / Selesai
                    </div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                      {studiedMaterialIds.length} / {completedMaterialIds.length}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      dari {MATERIALS_DATA.length} modul tersedia
                    </div>
                  </Card>

                  <Card className="p-5">
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                      Total Soal Dikerjakan
                    </div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                      {analytics.totalQuestionsAnswered}
                    </div>
                    <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                      {analytics.totalCorrect} jawaban benar
                    </div>
                  </Card>

                  <Card className="p-5">
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                      Persentase Akurasi
                    </div>
                    <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                      {analytics.totalQuestionsAnswered > 0 ? `${analytics.overallAccuracy}%` : '-'}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      dari {quizHistory.length} sesi latihan
                    </div>
                  </Card>

                  <Card className="p-5">
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                      Total Waktu Latihan
                    </div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                      {analytics.hasDuration ? `${analytics.totalDurationMin} Menit` : '0 Menit'}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      tercatat otomatis saat latihan
                    </div>
                  </Card>
                </div>

                {/* Charts Section */}
                {analytics.progressionData.length > 0 && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="p-6">
                      <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
                        Grafik Perkembangan Akurasi
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                        Persentase jawaban benar pada setiap sesi latihan yang diselesaikan.
                      </p>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={analytics.progressionData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                            <XAxis dataKey="sesi" tick={{ fontSize: 12 }} />
                            <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Area
                              type="monotone"
                              dataKey="akurasi"
                              stroke="#4f46e5"
                              fill="#4f46e5"
                              fillOpacity={0.18}
                              name="Akurasi (%)"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </Card>

                    <Card className="p-6">
                      <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
                        Akurasi per Bidang Kajian
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                        Perbandingan capaian pada subtes yang sudah pernah dilatih.
                      </p>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={analytics.practicedFields}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                            <XAxis dataKey="code" tick={{ fontSize: 11 }} />
                            <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Bar
                              dataKey="accuracy"
                              fill="#10b981"
                              radius={[6, 6, 0, 0]}
                              name="Akurasi (%)"
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </Card>
                  </div>
                )}

                {/* Strongest & Weakest Subtest + Recommendations */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="p-5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                      Bidang Kajian Terkuat
                    </div>
                    <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {analytics.strongestField
                        ? `${analytics.strongestField.name} (${analytics.strongestField.accuracy}%)`
                        : 'Belum ada data latihan'}
                    </div>
                  </Card>

                  <Card className="p-5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
                      Perlu Ditingkatkan
                    </div>
                    <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {analytics.weakestField
                        ? `${analytics.weakestField.name} (${analytics.weakestField.accuracy}%)`
                        : 'Belum ada data latihan'}
                    </div>
                  </Card>

                  <Card className="p-5 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
                        Rekomendasi Berikutnya
                      </div>
                      <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        {analytics.weakestField
                          ? `Perdalam modul pada subtes ${analytics.weakestField.name}.`
                          : 'Kerjakan mini drill pada modul yang baru kamu baca.'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('practice')}
                      className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-3 inline-flex items-center gap-1 hover:underline"
                    >
                      Ke Halaman Latihan <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </Card>
                </div>
              </>
            )}

            {/* Gamification: Missions & Achievements */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    Misi Belajar Aktif
                  </h2>
                  <Badge variant="primary">Progres Nyata</Badge>
                </div>
                <div className="space-y-3">
                  {analytics.missions.map((m) => {
                    const pct = Math.round((m.current / m.target) * 100);
                    return (
                      <div
                        key={m.id}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-2"
                      >
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {m.title}
                          </span>
                          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                            {m.current}/{m.target}
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                          <div
                            className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>

              <Card className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-500" />
                    Pencapaian (Achievements)
                  </h2>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {analytics.achievements.filter((a) => a.unlocked).length} /{' '}
                    {analytics.achievements.length} terbuka
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {analytics.achievements.map((ach) => (
                    <div
                      key={ach.id}
                      className={`p-4 rounded-xl border transition ${
                        ach.unlocked
                          ? 'border-amber-300 bg-amber-50/60 dark:border-amber-700/70 dark:bg-amber-950/30'
                          : 'border-slate-200 dark:border-slate-800 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
                          {ach.title}
                        </span>
                        {ach.unlocked && (
                          <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {ach.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}
      </main>

      {/* ====================================================================
          FOOTER
         ==================================================================== */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 dark:text-slate-100">WEBNEOU</span>
            <span>— Ruang Belajar dan Persiapan Masuk PTN</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => navigateTo('catalog')} className="hover:underline">
              Materi SNBT
            </button>
            <button type="button" onClick={() => navigateTo('practice')} className="hover:underline">
              Bank Soal
            </button>
            <button type="button" onClick={() => navigateTo('ptn')} className="hover:underline">
              Target PTN
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
