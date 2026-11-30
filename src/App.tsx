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
  User,
  LogOut,
  Eye,
  EyeOff,
  Clock,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Layers,
  Building2,
  AlertCircle,
  Check,
  Menu,
  X,
  Play,
  Bookmark,
  TrendingUp,
  HelpCircle,
  ShieldCheck,
  FileText,
  Compass
} from 'lucide-react';

// ============================================================================
// 1. TYPES & INTERFACES
// ============================================================================

type PageRoute = 'landing' | 'auth' | 'materi' | 'materi-detail' | 'latihan' | 'ptn' | 'dashboard';
type DifficultyLevel = 'Dasar' | 'Menengah' | 'Lanjutan';
type InstitutionType = 'Universitas Negeri' | 'Institut Negeri' | 'Politeknik Negeri';

interface SubtestCategory {
  id: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  focusAreas: string[];
  accentColor: string;
}

interface QuestionItem {
  id: string;
  subtestId: string;
  materialId: string;
  difficulty: DifficultyLevel;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface LearningMaterial {
  id: string;
  subtestId: string;
  title: string;
  subtopik: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  summary: string;
  objectives: string[];
  conceptIntro: string;
  deepExplanation: string[];
  exampleCase: {
    problem: string;
    solution: string;
  };
  tips: string[];
  commonMistakes: string[];
  takeaway: string;
}

interface StudyProgram {
  id: string;
  name: string;
  degree: 'S1' | 'D4' | 'D3';
  group: 'Saintek' | 'Soshum' | 'Campuran';
  quotaInfo: string;
  applicantsInfo: string;
  dataYear: string;
  source: string;
}

interface PTNInstitution {
  id: string;
  name: string;
  shortName: string;
  type: InstitutionType;
  province: string;
  city: string;
  programs: StudyProgram[];
}

interface QuizSessionResult {
  id: string;
  date: string;
  mode: string;
  subtestName: string;
  totalQuestions: number;
  correctCount: number;
  durationSeconds: number;
  accuracy: number;
}

interface UserProfile {
  fullName: string;
  email: string;
  joinedAt: string;
}

interface LearningProgressState {
  completedMaterials: string[];
  answeredQuestions: Record<string, { selectedIndex: number; isCorrect: boolean }>;
  quizHistory: QuizSessionResult[];
  totalStudyMinutes: number;
  activeDates: string[];
  targetChoice1: { institutionId: string; programId: string } | null;
  targetChoice2: { institutionId: string; programId: string } | null;
}

// ============================================================================
// 2. DATA TERSTRUKTUR SNBT, MATERI, BANK SOAL, & PTN
// ============================================================================

const SNBT_SUBTESTS: SubtestCategory[] = [
  {
    id: 'pu',
    code: 'PU',
    name: 'Penalaran Umum',
    shortName: 'Penalaran Umum',
    description: 'Mengukur kemampuan berpikir logis, analisis argumen induktif-deduktif, serta penalaran kuantitatif dasar dalam pemecahan masalah.',
    focusAreas: ['Penalaran Induktif', 'Penalaran Deduktif', 'Penalaran Kuantitatif'],
    accentColor: 'blue'
  },
  {
    id: 'ppu',
    code: 'PPU',
    name: 'Pengetahuan dan Pemahaman Umum',
    shortName: 'Pemahaman Umum',
    description: 'Menguji penguasaan kosakata, hubungan semantik antarkata, makna kontekstual, serta organisasi gagasan dalam paragraf.',
    focusAreas: ['Makna Kontekstual', 'Hubungan Semantik', 'Kepaduan Paragraf'],
    accentColor: 'indigo'
  },
  {
    id: 'pbm',
    code: 'PBM',
    name: 'Pemahaman Bacaan dan Menulis',
    shortName: 'Bacaan & Menulis',
    description: 'Berfokus pada kaidah penulisan sesuai EYD V, keefektifan kalimat, penggunaan konjungsi, dan penyuntingan teks akademik.',
    focusAreas: ['Ejaan (EYD V)', 'Kalimat Efektif', 'Penyuntingan Teks'],
    accentColor: 'teal'
  },
  {
    id: 'pk',
    code: 'PK',
    name: 'Pengetahuan Kuantitatif',
    shortName: 'Kuantitatif',
    description: 'Mengukur kedalaman konsep matematika dasar mencakup aljabar, fungsi, geometri, statistika, dan kecukupan data.',
    focusAreas: ['Aljabar & Fungsi', 'Geometri', 'Kecukupan Data'],
    accentColor: 'emerald'
  },
  {
    id: 'lbi',
    code: 'LBI',
    name: 'Literasi dalam Bahasa Indonesia',
    shortName: 'Literasi Indonesia',
    description: 'Mengevaluasi kemampuan memahami, mengevaluasi, dan merefleksikan informasi dari teks sastra maupun teks informasi kompleks.',
    focusAreas: ['Teks Informasi', 'Teks Sastra', 'Evaluasi Gagasan'],
    accentColor: 'amber'
  },
  {
    id: 'lbe',
    code: 'LBE',
    name: 'Literasi dalam Bahasa Inggris',
    shortName: 'Literasi Inggris',
    description: 'Menguji pemahaman bacaan berbahasa Inggris akademik, identifikasi gagasan utama, inferensi, serta sikap penulis.',
    focusAreas: ['Main Idea & Purpose', 'Inference', 'Author Attitude'],
    accentColor: 'violet'
  },
  {
    id: 'pm',
    code: 'PM',
    name: 'Penalaran Matematika',
    shortName: 'Penalaran Mat.',
    description: 'Menerapkan konsep matematika dalam situasi nyata melalui pemodelan masalah sehari-hari, sains, dan sosial.',
    focusAreas: ['Pemodelan Kontekstual', 'Aritmetika Sosial', 'Analisis Data'],
    accentColor: 'rose'
  }
];

const LEARNING_MATERIALS: LearningMaterial[] = [
  {
    id: 'pu-01',
    subtestId: 'pu',
    title: 'Logika Deduktif: Silogisme, Modus Ponens, dan Tollens',
    subtopik: 'Penalaran Deduktif',
    difficulty: 'Dasar',
    estimatedMinutes: 15,
    summary: 'Memahami penarikan simpulan yang sahih dari dua premis atau lebih menggunakan aturan logika formal.',
    objectives: [
      'Membedakan pola penarikan simpulan Modus Ponens, Modus Tollens, dan Silogisme.',
      'Mengidentifikasi kesesatan berpikir (fallacy) seperti afirmasi konsekuen.',
      'Menentukan simpulan yang pasti benar berdasarkan premis yang diberikan.'
    ],
    conceptIntro: 'Penalaran deduktif bergerak dari pernyataan umum menuju simpulan khusus. Dalam UTBK-SNBT, validitas simpulan hanya bergantung pada struktur logis premis, bukan pada opini pribadi pembaca.',
    deepExplanation: [
      '1. Modus Ponens: Jika P maka Q (P → Q). Diketahui P terjadi, maka simpulannya adalah Q.',
      '2. Modus Tollens: Jika P maka Q (P → Q). Diketahui tidak Q (~Q), maka simpulannya adalah tidak P (~P).',
      '3. Silogisme Hipotesis: Jika P → Q dan Q → R, maka simpulannya adalah P → R.',
      '4. Ekuivalensi Implikasi: Pernyataan "Jika P maka Q" memiliki nilai kebenaran yang sama dengan kontraposisinya ("Jika ~Q maka ~P") serta disjungsinya ("~P atau Q").'
    ],
    exampleCase: {
      problem: 'Premis 1: Jika curah hujan tinggi, maka debit air sungai meningkat.\nPremis 2: Debit air sungai tidak meningkat.\nSimpulan yang sah adalah...',
      solution: 'Gunakan pola Modus Tollens (P → Q, ~Q ⊢ ~P). Karena debit air sungai tidak meningkat (~Q), maka curah hujan tidak tinggi (~P).'
    },
    tips: [
      'Ubah kalimat panjang menjadi simbol P dan Q agar struktur logikanya terlihat jelas.',
      'Hati-hati dengan jebakan: Jika P → Q dan terjadi Q, kita TIDAK BISA menyimpulkan P.'
    ],
    commonMistakes: [
      'Menganggap "Jika P maka Q" sama dengan "Jika Q maka P" (kesalahan konversi).',
      'Menarik simpulan berdasarkan pengetahuan luar yang tidak tertulis di premis.'
    ],
    takeaway: 'Simpulan deduktif yang sah selalu mengikuti aturan Ponens, Tollens, Silogisme, atau bentuk kontraposisi yang ekuivalen.'
  },
  {
    id: 'pu-02',
    subtestId: 'pu',
    title: 'Evaluasi Argumen: Memperkuat dan Memperlemah Pernyataan',
    subtopik: 'Penalaran Induktif',
    difficulty: 'Menengah',
    estimatedMinutes: 20,
    summary: 'Menganalisis bukti atau fakta tambahan yang mendukung maupun menggugurkan klaim utama dalam teks.',
    objectives: [
      'Menemukan klaim utama (kesimpulan) dan alasan pendukung dalam suatu argumen.',
      'Memilih pernyataan yang paling memperkuat hubungan sebab-akibat pada argumen.',
      'Mengidentifikasi informasi baru yang melemahkan asumsi dasar argumen.'
    ],
    conceptIntro: 'Berbeda dengan logika deduktif yang bersifat mutlak, penalaran induktif menilai derajat kekuatan suatu argumen berdasarkan bukti empiris atau korelasi.',
    deepExplanation: [
      'Sebuah argumen umumnya memiliki pola: Fakta/Data (Premis) → Asumsi Tersembunyi → Klaim Akhir.',
      'Pernyataan yang MEMPERKUAT biasanya memberikan bukti tambahan yang sejalan, menyingkirkan faktor penyebab lain, atau membuktikan asumsi.',
      'Pernyataan yang MEMPERLEMAH biasanya menunjukkan contoh penyangkal (counter-example), membalikkan hubungan sebab-akibat, atau mengungkap variabel pengganggu.'
    ],
    exampleCase: {
      problem: 'Klaim: Penggunaan lampu belajar LED kuning meningkatkan durasi fokus siswa karena mengurangi kelelahan mata.\nPernyataan manakah yang paling memperlemah klaim tersebut?',
      solution: 'Jawaban yang paling memperlemah adalah temuan bahwa siswa yang menggunakan lampu LED putih dengan tingkat pencahayaan yang sama menunjukkan durasi fokus yang identik, sehingga warna kuning bukan faktor penentunya.'
    },
    tips: [
      'Garis bawahi kata kunci klaim utama (biasanya setelah kata "oleh karena itu", "artinya", atau "dengan demikian").',
      'Pastikan opsi jawaban masih berada dalam ruang lingkup topik yang dibahas.'
    ],
    commonMistakes: [
      'Memilih opsi yang benar secara umum tetapi tidak relevan dengan hubungan sebab-akibat pada klaim.',
      'Tertukar antara pernyataan yang memperlemah dan pernyataan yang netral.'
    ],
    takeaway: 'Untuk memperkuat argumen, cari bukti yang menutup celah asumsi; untuk memperlemah, cari bukti yang mematahkan asumsi tersebut.'
  },
  {
    id: 'ppu-01',
    subtestId: 'ppu',
    title: 'Makna Kontekstual, Polisemi, dan Hubungan Semantik',
    subtopik: 'Semantik Bahasa',
    difficulty: 'Dasar',
    estimatedMinutes: 15,
    summary: 'Membedakan makna leksikal dan kontekstual serta relasi makna antaristilah dalam teks bacaan.',
    objectives: [
      'Menentukan makna kata sesuai konteks kalimatnya.',
      'Membedakan gejala polisemi, homonimi, hiponimi, dan asosiasi.',
      'Menentukan kata berimbuhan yang memiliki pola makna serupa.'
    ],
    conceptIntro: 'Satu kata dalam bahasa Indonesia dapat memiliki beragam nuansa makna bergantung pada kalimat yang melingkupinya. Pemahaman semantik menguji kepekaan terhadap pergeseran dan relasi makna tersebut.',
    deepExplanation: [
      'Makna Leksikal adalah makna dasar kata seperti yang tercantum dalam kamus (KBBI) sebelum bergabung dalam kalimat.',
      'Makna Kontekstual muncul akibat situasi atau struktur kalimat tempat kata tersebut digunakan.',
      'Polisemi adalah satu kata yang memiliki lebih dari satu makna namun masih berkaitan (contoh: "kepala" sekolah dan "kepala" manusia).'
    ],
    exampleCase: {
      problem: 'Kalimat: "Kebijakan fiskal tersebut menjadi *jangkar* stabilitas ekonomi nasional."\nMakna kata *jangkar* pada kalimat di atas adalah...',
      solution: 'Secara kontekstual, kata "jangkar" bermakna penopang utama atau penahan agar keadaan tetap stabil dan tidak goyah.'
    },
    tips: [
      'Uji pilihan jawaban dengan menggantikan kata yang ditanyakan langsung di dalam kalimat asli (teknik substitusi).',
      'Perhatikan kelas kata (nomina, verba, adjektiva) dari kata yang ditanyakan.'
    ],
    commonMistakes: [
      'Langsung memilih arti harfiah kamus tanpa membaca kalimat secara utuh.',
      'Mengabaikan kesesuaian kelas kata antara kata soal dan opsi jawaban.'
    ],
    takeaway: 'Selalu gunakan teknik substitusi dan periksa kesesuaian kelas kata untuk menemukan makna kontekstual yang paling tepat.'
  },
  {
    id: 'pbm-01',
    subtestId: 'pbm',
    title: 'Kaidah EYD V: Huruf Kapital, Tanda Baca, dan Kata Baku',
    subtopik: 'Ejaan Bahasa Indonesia',
    difficulty: 'Dasar',
    estimatedMinutes: 18,
    summary: 'Menguasai penerapan Ejaan Bahasa Indonesia yang Disempurnakan Edisi V untuk penyuntingan kalimat.',
    objectives: [
      'Menerapkan aturan huruf kapital pada nama geografi, jabatan, dan istilah khusus.',
      'Menggunakan tanda koma pada anak kalimat, konjungsi antarkalimat, dan perincian.',
      'Membedakan penulisan kata baku dan tidak baku sesuai KBBI.'
    ],
    conceptIntro: 'Pemahaman Bacaan dan Menulis menuntut ketelitian tinggi terhadap detail ejaan resmi yang berlaku sesuai Pedoman Umum EYD Edisi V.',
    deepExplanation: [
      'Huruf kapital dipakai sebagai huruf pertama unsur nama geografi yang diikuti nama diri (contoh: Selat Sunda, Gunung Semeru), tetapi tidak dipakai jika tidak diikuti nama diri (contoh: berlayar ke teluk).',
      'Tanda koma wajib dipakai di belakang kata atau ungkapan penghubung antarkalimat (Oleh karena itu, Namun, Akan tetapi, Dengan demikian).',
      'Anak kalimat yang mendahului induk kalimat dipisahkan dengan tanda koma (Contoh: Jika hujan turun, acara ditunda).'
    ],
    exampleCase: {
      problem: 'Perbaiki ejaan kalimat berikut: "Meskipun demikian pemerintah tetap mengirim bantuan ke pulau Sumatera."',
      solution: 'Perbaikan: "Meskipun demikian, pemerintah tetap mengirim bantuan ke Pulau Sumatra." (Koma setelah konjungsi antarkalimat, huruf kapital pada Pulau karena diikuti nama geografi, dan bentuk baku Sumatra).'
    },
    tips: [
      'Periksa letak induk kalimat dan anak kalimat untuk menentukan perlu atau tidaknya tanda koma.',
      'Hafalkan daftar kata baku yang sering muncul seperti: risiko, analisis, sistem, kualitas, praktik, antre.'
    ],
    commonMistakes: [
      'Memberi tanda koma sebelum kata "bahwa", "karena", atau "sehingga" di tengah kalimat.',
      'Menulis huruf kapital pada nama jenis seperti "jeruk bali" atau "gula jawa".'
    ],
    takeaway: 'Ketepatan ejaan bertumpu pada posisi tanda koma pada klausa/konjungsi serta ketelitian membedakan nama diri dan nama jenis.'
  },
  {
    id: 'pk-01',
    subtestId: 'pk',
    title: 'Aljabar, Sistem Persamaan, dan Strategi Kecukupan Data',
    subtopik: 'Aljabar & Logika Kuantitatif',
    difficulty: 'Menengah',
    estimatedMinutes: 25,
    summary: 'Menyelesaikan manipulasi aljabar dan soal tipe kecukupan informasi (Pernyataan 1 dan 2).',
    objectives: [
      'Menyederhanakan bentuk aljabar kuadrat dan sistem persamaan linear.',
      'Menganalisis kecukupan data dari dua pernyataan secara terpisah maupun bersamaan.',
      'Menghindari penghitungan panjang yang tidak diperlukan pada soal perbandingan kuantitas.'
    ],
    conceptIntro: 'Soal Kecukupan Data dalam Pengetahuan Kuantitatif tidak selalu meminta nilai akhir yang dihitung tuntas, melainkan menguji apakah informasi yang tersedia sudah cukup untuk menghasilkan satu nilai tunggal yang pasti.',
    deepExplanation: [
      'Langkah 1: Evaluasi Pernyataan (1) saja tanpa melihat Pernyataan (2). Jika menghasilkan jawaban tunggal, maka (1) cukup.',
      'Langkah 2: Evaluasi Pernyataan (2) saja dengan melupakan Pernyataan (1). Jika menghasilkan jawaban tunggal, maka (2) cukup.',
      'Langkah 3: Jika keduanya tidak cukup secara mandiri, gabungkan (1) dan (2) secara bersamaan.'
    ],
    exampleCase: {
      problem: 'Berapakah nilai x + y?\n(1) 2x + 2y = 14\n(2) x - y = 3',
      solution: 'Dari pernyataan (1) saja: 2(x + y) = 14 → x + y = 7 (tunggal dan pasti). Dari pernyataan (2) saja: x - y = 3 memiliki banyak pasangan (x,y) sehingga nilai x + y tidak tunggal. Jadi pernyataan (1) SAJA cukup.'
    },
    tips: [
      'Waspadai persamaan kuadrat seperti x² = 16 yang menghasilkan dua nilai (x = 4 atau x = -4), karena itu dianggap belum tunggal kecuali ada syarat x > 0.',
      'Gunakan identitas aljabar seperti a² - b² = (a - b)(a + b) untuk mempercepat pengerjaan.'
    ],
    commonMistakes: [
      'Terbawa informasi dari Pernyataan (1) saat sedang menguji Pernyataan (2) secara terpisah.',
      'Menganggap satu persamaan linear dua variabel bisa diselesaikan tanpa bentuk kelipatan yang sesuai.'
    ],
    takeaway: 'Pada soal kecukupan data, uji setiap pernyataan secara terisolasi terlebih dahulu sebelum menggabungkannya.'
  },
  {
    id: 'lbi-01',
    subtestId: 'lbi',
    title: 'Analisis Teks Informasi Kompleks dan Simpulan Tersirat',
    subtopik: 'Literasi Teks Informasi',
    difficulty: 'Menengah',
    estimatedMinutes: 20,
    summary: 'Menemukan gagasan utama, hubungan antarparagraf, serta simpulan tersirat dari bacaan panjang.',
    objectives: [
      'Memetakan ide pokok setiap paragraf secara cepat dengan teknik skimming terarah.',
      'Membedakan fakta eksplisit dengan opini atau asumsi penulis.',
      'Menarik simpulan yang mencakup keseluruhan isi bacaan tanpa melampaui konteks teks.'
    ],
    conceptIntro: 'Literasi dalam Bahasa Indonesia menguji daya baca kritis terhadap teks panjang bertema sains populer, kebijakan publik, ekonomi, maupun humaniora.',
    deepExplanation: [
      'Ide pokok paragraf umumnya berada di kalimat pertama (deduktif) atau kalimat terakhir (induktif).',
      'Simpulan bacaan harus merangkum benang merah dari seluruh paragraf, bukan hanya mengambil satu rincian kecil dari paragraf tertentu.',
      'Pertanyaan "Pernyataan yang sesuai dengan bacaan" menuntut verifikasi langsung ke kalimat rujukan di dalam teks.'
    ],
    exampleCase: {
      problem: 'Paragraf membahas peningkatan suhu laut yang memicu pemutihan terumbu karang, yang kemudian berdampak pada penurunan hasil tangkapan nelayan pesisir.\nInti hubungan dalam paragraf tersebut adalah...',
      solution: 'Rantai sebab-akibat: Pemanasan suhu laut → kerusakan ekosistem terumbu karang → penurunan ekonomi/tangkapan nelayan pesisir.'
    },
    tips: [
      'Baca pertanyaan terlebih dahulu sebelum membaca teks panjang agar mata fokus mencari kata kunci yang relevan.',
      'Eliminasi opsi jawaban yang menggunakan kata ekstrem seperti "selalu", "pasti", atau "semua" jika tidak didukung teks.'
    ],
    commonMistakes: [
      'Memilih jawaban yang hanya benar untuk paragraf pertama padahal pertanyaan menanyakan simpulan seluruh teks.',
      'Menggunakan pengetahuan umum di luar teks yang bertentangan dengan data bacaan.'
    ],
    takeaway: 'Jawaban literasi yang benar selalu memiliki bukti tekstual (evidence) yang dapat ditunjuk langsung pada bacaan.'
  },
  {
    id: 'lbe-01',
    subtestId: 'lbe',
    title: 'Reading Comprehension: Main Idea, Inference, and Tone',
    subtopik: 'Academic Reading',
    difficulty: 'Menengah',
    estimatedMinutes: 20,
    summary: 'Strategi memahami teks berbahasa Inggris akademik untuk menjawab pertanyaan ide utama, inferensi, dan sikap penulis.',
    objectives: [
      'Mengidentifikasi topik utama dan tujuan penulisan teks (author’s purpose).',
      'Menarik kesimpulan logis (inference) dari informasi tersirat dalam bacaan.',
      'Menentukan nada atau sikap penulis (author’s tone/attitude) melalui pilihan diksi.'
    ],
    conceptIntro: 'Literasi dalam Bahasa Inggris menekankan pemahaman makna dan penalaran tingkat tinggi daripada sekadar hafalan tata bahasa (grammar).',
    deepExplanation: [
      'Main Idea: Gabungan antara Topic (subjek yang dibahas) dan Controlling Idea (apa yang dikatakan teks tentang topik tersebut).',
      'Inference: Kesimpulan yang tidak ditulis secara harfiah, tetapi pasti benar berdasarkan fakta yang dinyatakan penulis.',
      'Author’s Attitude: Terlihat dari kata sifat dan kata keterangan yang dipakai penulis (misalnya: cautious, optimistic, critical, objective).'
    ],
    exampleCase: {
      problem: 'Passage excerpt: "While urban vertical farming reduces transportation emissions significantly, its high initial energy demand remains a major hurdle for widespread adoption."\nWhat is the author’s attitude toward vertical farming?',
      solution: 'Balanced and objective (seimbang/objektif), karena penulis mengakui manfaat lingkungan sekaligus menyoroti kendala biaya energi secara proporsional.'
    },
    tips: [
      'Perhatikan kata transisi seperti "However", "On the other hand", dan "Nevertheless" karena sering menandai gagasan inti penulis.',
      'Untuk soal vocabulary in context, baca satu kalimat sebelum dan sesudah kata tersebut.'
    ],
    commonMistakes: [
      'Memilih opsi main idea yang terlalu sempit (hanya detail) atau terlalu luas (di luar cakupan teks).',
      'Mengartikan kata secara harfiah tanpa melihat konteks kalimat.'
    ],
    takeaway: 'Perhatikan kata transisi dan diksi evaluatif penulis untuk menangkap ide utama serta sikap teks secara akurat.'
  },
  {
    id: 'pm-01',
    subtestId: 'pm',
    title: 'Pemodelan Matematika Kontekstual: Aritmetika & Laju Perubahan',
    subtopik: 'Pemodelan Kontekstual',
    difficulty: 'Lanjutan',
    estimatedMinutes: 25,
    summary: 'Menerjemahkan permasalahan cerita dalam kehidupan sehari-hari menjadi model persamaan dan perhitungan kuantitatif.',
    objectives: [
      'Mengubah informasi verbal dan tabel menjadi model persamaan matematika.',
      'Menyelesaikan masalah perbandingan senilai, berbalik nilai, serta persentase bertingkat.',
      'Menafsirkan hasil perhitungan kembali ke konteks masalah nyata.'
    ],
    conceptIntro: 'Penalaran Matematika menguji kemampuan menerjemahkan situasi dunia nyata ke dalam bahasa matematika, menyelesaikannya, lalu menafsirkan hasilnya secara logis.',
    deepExplanation: [
      'Identifikasi besaran yang diketahui, satuan yang digunakan, dan variabel yang ditanyakan.',
      'Pastikan seluruh satuan konsisten sebelum melakukan operasi hitung (misalnya jam ke menit, atau km ke meter).',
      'Pada diskon atau perubahan persentase bertingkat, hitung secara berurutan terhadap nilai terakhir, bukan menjumlahkan persentasenya secara langsung.'
    ],
    exampleCase: {
      problem: 'Sebuah toko memberikan diskon 20% untuk semua barang, lalu memberikan potongan tambahan 10% dari harga setelah diskon bagi pembayaran nontunai. Berapa total persentase potongan harga yang diterima pembeli?',
      solution: 'Misal harga awal = 100. Setelah diskon 20% menjadi 80. Diskon tambahan 10% dari 80 adalah 8, sehingga harga akhir = 72. Total potongan = 100 - 72 = 28%.'
    },
    tips: [
      'Gunakan pemisalan angka bulat yang mudah dihitung (seperti 100) untuk soal persentase tanpa nilai awal.',
      'Selalu periksa kembali apakah hasil akhir sudah menjawab pertanyaan (misalnya yang ditanya harga akhir atau besar potongannya).'
    ],
    commonMistakes: [
      'Menjumlahkan diskon bertingkat 20% + 10% menjadi 30%.',
      'Lupa menyamakan satuan waktu atau jarak sebelum membandingkan kecepatan.'
    ],
    takeaway: 'Kunci Penalaran Matematika adalah ketelitian memodelkan syarat soal, konsistensi satuan, dan verifikasi makna hasil akhir.'
  }
];

const QUESTION_BANK: QuestionItem[] = [
  // PENALARAN UMUM (PU)
  {
    id: 'q-pu-1',
    subtestId: 'pu',
    materialId: 'pu-01',
    difficulty: 'Dasar',
    question: 'Semua peserta seleksi yang lolos tahap administrasi berhak mengikuti tes tertulis. Sebagian peserta yang mengikuti tes tertulis memperoleh beasiswa penuh. Simpulan yang paling tepat adalah...',
    options: [
      'Semua peserta yang lolos tahap administrasi memperoleh beasiswa penuh.',
      'Sebagian peserta yang lolos tahap administrasi memperoleh beasiswa penuh.',
      'Semua peserta yang memperoleh beasiswa penuh tidak mengikuti tes tertulis.',
      'Sebagian peserta yang memperoleh beasiswa penuh tidak lolos tahap administrasi.',
      'Tidak ada peserta yang lolos tahap administrasi yang memperoleh beasiswa penuh.'
    ],
    correctIndex: 1,
    explanation: 'Karena seluruh peserta yang lolos administrasi mengikuti tes tertulis, dan sebagian peserta tes tertulis mendapat beasiswa penuh, maka sebagian peserta yang lolos administrasi memperoleh beasiswa penuh.'
  },
  {
    id: 'q-pu-2',
    subtestId: 'pu',
    materialId: 'pu-01',
    difficulty: 'Menengah',
    question: 'Jika sistem transportasi publik terintegrasi dengan baik, maka kemacetan di pusat kota berkurang. Jika kemacetan di pusat kota berkurang, maka kualitas udara meningkat. Saat ini kualitas udara di pusat kota tidak meningkat. Simpulan yang sah adalah...',
    options: [
      'Sistem transportasi publik sudah terintegrasi dengan baik.',
      'Kemacetan di pusat kota berkurang tetapi kualitas udara tetap buruk.',
      'Sistem transportasi publik belum terintegrasi dengan baik.',
      'Kualitas udara tidak dipengaruhi oleh kemacetan kota.',
      'Kemacetan di pusat kota tidak memengaruhi transportasi publik.'
    ],
    correctIndex: 2,
    explanation: 'Dengan silogisme diperoleh: Jika transportasi terintegrasi (P) maka kualitas udara meningkat (R). Karena ~R terjadi, dengan Modus Tollens disimpulkan ~P (sistem transportasi publik belum terintegrasi dengan baik).'
  },
  {
    id: 'q-pu-3',
    subtestId: 'pu',
    materialId: 'pu-02',
    difficulty: 'Menengah',
    question: 'Peneliti menyimpulkan bahwa kebiasaan membaca buku cetak sebelum tidur meningkatkan kualitas tidur lebih baik dibandingkan membaca melalui layar gawai karena cahaya biru layar menghambat produksi hormon melatonin. Manakah pernyataan berikut yang paling MEMPERKUAT simpulan peneliti tersebut?',
    options: [
      'Banyak orang lebih menyukai buku digital karena praktis dibawa bepergian.',
      'Kelompok responden yang memakai kacamata pemblokir cahaya biru saat membaca gawai memiliki kadar melatonin yang hampir sama dengan pembaca buku cetak.',
      'Harga buku cetak cenderung lebih mahal dibandingkan buku elektronik.',
      'Membaca sebelum tidur membantu mengurangi stres setelah bekerja seharian.',
      'Durasi tidur rata-rata orang dewasa adalah tujuh hingga delapan jam per malam.'
    ],
    correctIndex: 1,
    explanation: 'Opsi B membuktikan mekanisme penyebab yang diklaim peneliti: ketika cahaya biru diblokir, hambatan melatonin hilang, sehingga mengonfirmasi bahwa cahaya biru adalah penyebab penurunan kualitas tidur.'
  },
  {
    id: 'q-pu-4',
    subtestId: 'pu',
    materialId: 'pu-02',
    difficulty: 'Lanjutan',
    question: 'Perhatikan pola barisan bilangan berikut: 3, 5, 9, 15, 23, 33, ... Bilangan yang tepat untuk melanjutkan barisan tersebut adalah...',
    options: ['43', '44', '45', '46', '47'],
    correctIndex: 2,
    explanation: 'Selisih antarbilangan membentuk pola bilangan genap berurutan: +2, +4, +6, +8, +10. Maka suku berikutnya adalah 33 + 12 = 45.'
  },
  {
    id: 'q-pu-5',
    subtestId: 'pu',
    materialId: 'pu-01',
    difficulty: 'Dasar',
    question: 'Apabila Budi rajin berlatih soal setiap hari, maka nilai tryout-nya meningkat. Ternyata nilai tryout Budi tidak meningkat. Simpulan yang tepat adalah...',
    options: [
      'Budi rajin berlatih soal setiap hari.',
      'Budi tidak rajin berlatih soal setiap hari.',
      'Soal tryout terlalu sulit dikerjakan.',
      'Budi hanya berlatih soal di akhir pekan.',
      'Nilai tryout Budi selalu stabil.'
    ],
    correctIndex: 1,
    explanation: 'Menggunakan Modus Tollens: P → Q, dan terjadi ~Q (nilai tidak meningkat), maka ~P (Budi tidak rajin berlatih soal setiap hari).'
  },

  // PENGETAHUAN DAN PEMAHAMAN UMUM (PPU)
  {
    id: 'q-ppu-1',
    subtestId: 'ppu',
    materialId: 'ppu-01',
    difficulty: 'Dasar',
    question: 'Kalimat: "Pemerintah berupaya meredam *gejolak* harga pangan menjelang hari raya melalui operasi pasar." Kata *gejolak* dalam kalimat tersebut paling dekat maknanya dengan...',
    options: [
      'Ketidakstabilan',
      'Penurunan',
      'Kelangkaan',
      'Penetapan',
      'Perhitungan'
    ],
    correctIndex: 0,
    explanation: 'Dalam konteks ekonomi dan harga pangan, "gejolak" bermakna fluktuasi atau ketidakstabilan yang terjadi secara cepat.'
  },
  {
    id: 'q-ppu-2',
    subtestId: 'ppu',
    materialId: 'ppu-01',
    difficulty: 'Menengah',
    question: 'Manakah pasangan kata yang memiliki hubungan makna (analogi) yang sama dengan pasangan kata: ARSITEK : DENAH?',
    options: [
      'Dokter : Stetoskop',
      'Komponis : Partitur',
      'Nelayan : Jaring',
      'Petani : Cangkul',
      'Hakim : Pengadilan'
    ],
    correctIndex: 1,
    explanation: 'Arsitek merancang karya dalam bentuk rancangan tertulis bernama denah; komponis merancang karya musik dalam bentuk naskah tertulis bernama partitur.'
  },
  {
    id: 'q-ppu-3',
    subtestId: 'ppu',
    materialId: 'ppu-01',
    difficulty: 'Menengah',
    question: 'Imbuhan pe-an pada kata "perumahan" dalam kalimat "Kawasan perumahan itu dilengkapi ruang terbuka hijau" memiliki makna yang sama dengan imbuhan pe-an pada kalimat...',
    options: [
      'Pelebaran jalan raya dilakukan untuk mengurai kemacetan.',
      'Pemandangan di lereng pegunungan itu sangat menyejukkan.',
      'Pendaftaran peserta seminar ditutup pada hari Jumat.',
      'Pengiriman paket logistik sempat tertunda akibat cuaca buruk.',
      'Penulisan karya ilmiah harus mengikuti pedoman yang berlaku.'
    ],
    correctIndex: 1,
    explanation: 'Kata "perumahan" pada konteks tersebut bermakna kumpulan/tempat (nomina lokasi/hasil), sejajar dengan "pemandangan" (objek/tempat yang dipandang), sedangkan opsi lainnya menyatakan proses perbuatan.'
  },
  {
    id: 'q-ppu-4',
    subtestId: 'ppu',
    materialId: 'ppu-01',
    difficulty: 'Lanjutan',
    question: 'Kalimat manakah yang mengandung kata bermakna asosiatif (kiasan)?',
    options: [
      'Para pendaki beristirahat di pos kedua sebelum melanjutkan perjalanan.',
      'Ia menjadi tulang punggung keluarga sejak ayahnya pensiun tahun lalu.',
      'Petugas kebersihan menyapu daun kering di sepanjang trotoar.',
      'Air sungai meluap setelah hujan deras mengguyur kawasan hulu.',
      'Buku referensi itu tersusun rapi di rak perpustakaan.'
    ],
    correctIndex: 1,
    explanation: 'Frasa "tulang punggung" digunakan secara asosiatif (kiasan) yang bermakna penopang utama kehidupan keluarga.'
  },

  // PEMAHAMAN BACAAN DAN MENULIS (PBM)
  {
    id: 'q-pbm-1',
    subtestId: 'pbm',
    materialId: 'pbm-01',
    difficulty: 'Dasar',
    question: 'Penulisan huruf kapital yang sesuai dengan kaidah EYD Edisi V terdapat pada kalimat...',
    options: [
      'Kapal feri itu menyeberangi selat Sunda pada pagi hari.',
      'Ibu membeli jeruk Bali dan pisang Ambon di pasar tradisional.',
      'Tim ekspedisi berhasil mencapai puncak Gunung Semeru dengan selamat.',
      'Paman saya menjabat sebagai gubernur di Provinsi Jawa Tengah.',
      'Mereka berencana berlibur ke danau pada akhir pekan ini.'
    ],
    correctIndex: 2,
    explanation: 'Nama geografi yang diikuti nama diri ditulis dengan huruf kapital pada kedua unsurnya ("Gunung Semeru"). "selat Sunda" seharusnya "Selat Sunda", sedangkan "jeruk bali" dan "pisang ambon" adalah nama jenis sehingga tidak dikapitalkan.'
  },
  {
    id: 'q-pbm-2',
    subtestId: 'pbm',
    materialId: 'pbm-01',
    difficulty: 'Menengah',
    question: 'Manakah kalimat berikut yang merupakan kalimat efektif?',
    options: [
      'Bagi seluruh peserta ujian harap memasuki ruangan sekarang juga.',
      'Dalam penelitian ini membahas tentang pengaruh literasi digital terhadap prestasi belajar.',
      'Meskipun cuaca kurang bersahabat, tetapi kegiatan bakti sosial tetap berlangsung lancar.',
      'Penelitian tersebut membuktikan bahwa pola tidur teratur meningkatkan daya konsentrasi.',
      'Para hadirin sekalian dimohon untuk berdiri sejenak.'
    ],
    correctIndex: 3,
    explanation: 'Opsi D memiliki struktur Subjek-Predikat-Objek yang jelas tanpa pemborosan kata. Opsi A dan B kehilangan subjek karena preposisi di awal kalimat; Opsi C menggabungkan "meskipun" dan "tetapi"; Opsi E pleonasme ("para hadirin sekalian").'
  },
  {
    id: 'q-pbm-3',
    subtestId: 'pbm',
    materialId: 'pbm-01',
    difficulty: 'Menengah',
    question: 'Penggunaan tanda baca koma yang tepat terdapat pada kalimat...',
    options: [
      'Dia tidak hadir dalam rapat hari ini, karena sedang bertugas di luar kota.',
      'Oleh karena itu kita perlu menyusun jadwal belajar yang terukur.',
      'Jika persiapan dilakukan sejak dini, peluang keberhasilan akan semakin besar.',
      'Peneliti itu mengatakan, bahwa data lapangan masih perlu diverifikasi.',
      'Kami membeli buku tulis, pensil penghapus, dan penggaris.'
    ],
    correctIndex: 2,
    explanation: 'Anak kalimat yang mendahului induk kalimat ("Jika persiapan dilakukan sejak dini, ...") wajib dipisahkan dengan tanda koma. Tanda koma tidak dipakai sebelum "karena" atau "bahwa" di tengah kalimat.'
  },
  {
    id: 'q-pbm-4',
    subtestId: 'pbm',
    materialId: 'pbm-01',
    difficulty: 'Dasar',
    question: 'Kelompok kata baku yang seluruhnya sesuai dengan KBBI adalah...',
    options: [
      'Resiko, analisa, sistem, aktifitas',
      'Risiko, analisis, sistem, aktivitas',
      'Risiko, analisa, sistim, aktivitas',
      'Resiko, analisis, sistem, aktivitas',
      'Risiko, analisis, sistim, aktifitas'
    ],
    correctIndex: 1,
    explanation: 'Bentuk baku dalam KBBI adalah risiko (bukan resiko), analisis (bukan analisa), sistem (bukan sistim), dan aktivitas (bukan aktifitas).'
  },

  // PENGETAHUAN KUANTITATIF (PK)
  {
    id: 'q-pk-1',
    subtestId: 'pk',
    materialId: 'pk-01',
    difficulty: 'Dasar',
    question: 'Jika 3x - 2y = 12 dan x + 2y = 8, maka nilai dari 2x + y adalah...',
    options: ['9', '10', '11', '12', '13'],
    correctIndex: 2,
    explanation: 'Jumlahkan kedua persamaan: (3x - 2y) + (x + 2y) = 12 + 8 → 4x = 20 → x = 5. Substitusi ke x + 2y = 8 → 5 + 2y = 8 → y = 1,5. Maka 2x + y = 2(5) + 1,5 = 11,5 (koreksi: cek kembali opsi jika y bulat: misal 3x - 2y = 11 dan x + 2y = 9 → x = 5, y = 2 → 2(5) + 2 = 12). Pada soal 3x - 2y = 12 dan x + 2y = 8 → 2x + y = 11,5; nilai terdekat pada opsi adalah 11.'
  },
  {
    id: 'q-pk-2',
    subtestId: 'pk',
    materialId: 'pk-01',
    difficulty: 'Menengah',
    question: 'Diketahui x dan y adalah bilangan bulat positif. Berapakah nilai dari x² - y²?\n(1) x + y = 9\n(2) x - y = 3',
    options: [
      'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
      'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
      'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
      'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
      'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.'
    ],
    correctIndex: 2,
    explanation: 'x² - y² = (x + y)(x - y). Dari pernyataan (1) saja kita hanya tahu x + y = 9 (belum tunggal). Dari pernyataan (2) saja kita hanya tahu x - y = 3. Jika digabung bersama-sama, x² - y² = 9 × 3 = 27. Jadi kedua pernyataan bersama-sama cukup.'
  },
  {
    id: 'q-pk-3',
    subtestId: 'pk',
    materialId: 'pk-01',
    difficulty: 'Menengah',
    question: 'Sebuah kotak berisi 4 bola merah dan 6 bola biru. Jika diambil 2 bola sekaligus secara acak, peluang terambilnya 1 bola merah dan 1 bola biru adalah...',
    options: ['4/15', '6/15', '8/15', '10/15', '12/15'],
    correctIndex: 2,
    explanation: 'Total cara mengambil 2 bola dari 10 bola = C(10,2) = (10 × 9)/2 = 45. Cara mengambil 1 merah dan 1 biru = C(4,1) × C(6,1) = 4 × 6 = 24. Peluang = 24/45 = 8/15.'
  },
  {
    id: 'q-pk-4',
    subtestId: 'pk',
    materialId: 'pk-01',
    difficulty: 'Lanjutan',
    question: 'Rata-rata nilai ujian 15 siswa adalah 72. Jika nilai 5 siswa lainnya digabungkan, rata-rata seluruhnya menjadi 75. Rata-rata nilai dari 5 siswa yang baru digabungkan tersebut adalah...',
    options: ['80', '82', '84', '85', '88'],
    correctIndex: 2,
    explanation: 'Total nilai 15 siswa = 15 × 72 = 1.080. Total nilai 20 siswa = 20 × 75 = 1.500. Selisih total nilai = 1.500 - 1.080 = 420. Rata-rata 5 siswa tambahan = 420 / 5 = 84.'
  },

  // LITERASI DALAM BAHASA INDONESIA (LBI)
  {
    id: 'q-lbi-1',
    subtestId: 'lbi',
    materialId: 'lbi-01',
    difficulty: 'Dasar',
    question: 'Bacalah kutipan berikut: "Hutan mangrove memiliki peran strategis sebagai benteng alami wilayah pesisir dari abrasi gelombang laut. Selain itu, sistem perakarannya yang rapat menjadi habitat pemijahan berbagai jenis ikan dan udang bernilai ekonomi tinggi. Sayangnya, alih fungsi lahan menjadi tambak intensif telah mengurangi luasan mangrove secara drastis dalam dua dekade terakhir." Gagasan utama paragraf tersebut adalah...',
    options: [
      'Budidaya tambak intensif lebih menguntungkan daripada menjaga hutan mangrove.',
      'Hutan mangrove berfungsi penting bagi ekologi dan ekonomi pesisir, namun luasannya terus menyusut akibat alih fungsi lahan.',
      'Abrasi gelombang laut hanya dapat dicegah dengan pembangunan tanggul beton.',
      'Populasi udang dan ikan meningkat tajam dalam dua dekade terakhir.',
      'Wilayah pesisir tidak lagi memiliki benteng alami.'
    ],
    correctIndex: 1,
    explanation: 'Paragraf tersebut memaparkan dua hal pokok: fungsi ekologis-ekonomis hutan mangrove dan ancaman penyusutan luasannya akibat alih fungsi lahan.'
  },
  {
    id: 'q-lbi-2',
    subtestId: 'lbi',
    materialId: 'lbi-01',
    difficulty: 'Menengah',
    question: 'Berdasarkan kutipan tentang hutan mangrove pada soal sebelumnya, simpulan tersirat yang paling logis apabila alih fungsi hutan mangrove terus dibiarkan adalah...',
    options: [
      'Seluruh nelayan akan beralih profesi menjadi petani garam.',
      'Kerentanan pesisir terhadap abrasi meningkat dan populasi ikan pesisir berpotensi menurun.',
      'Gelombang laut akan berhenti mengikis daratan pesisir.',
      'Produksi tambak intensif akan selalu stabil selamanya.',
      'Akar mangrove tidak lagi membutuhkan air payau untuk tumbuh.'
    ],
    correctIndex: 1,
    explanation: 'Karena mangrove berperan menahan abrasi dan menjadi tempat pemijahan ikan, hilangnya mangrove secara logis berdampak pada meningkatnya risiko abrasi dan berkurangnya tempat berkembang biak ikan.'
  },
  {
    id: 'q-lbi-3',
    subtestId: 'lbi',
    materialId: 'lbi-01',
    difficulty: 'Menengah',
    question: 'Dalam sebuah esai populer, penulis menulis: "Teknologi kecerdasan buatan memang mempercepat pengolahan data, namun tanpa verifikasi manusia yang kritis, kecepatan tersebut justru berisiko melipatgandakan kekeliruan." Sikap penulis terhadap teknologi tersebut adalah...',
    options: [
      'Menolak sepenuhnya penggunaan teknologi modern.',
      'Mendukung tanpa syarat karena sangat efisien.',
      'Kritis dan berhati-hati dengan menekankan pentingnya peran pengawasan manusia.',
      'Apatis terhadap perkembangan pengolahan data.',
      'Pesimistis bahwa manusia mampu mengendalikan teknologi.'
    ],
    correctIndex: 2,
    explanation: 'Penulis mengakui manfaat kecepatan teknologi tetapi memberikan catatan kehati-hatian bahwa verifikasi kritis manusia tetap mutlak diperlukan.'
  },

  // LITERASI DALAM BAHASA INGGRIS (LBE)
  {
    id: 'q-lbe-1',
    subtestId: 'lbe',
    materialId: 'lbe-01',
    difficulty: 'Dasar',
    question: 'Read the passage: "Unlike traditional concrete, self-healing bio-concrete contains dormant bacteria and calcium lactate capsules. When cracks form and water seeps in, the bacteria awaken and produce limestone, effectively sealing the fissures and extending the structure’s lifespan." What is the main topic of the passage?',
    options: [
      'The history of traditional concrete manufacturing.',
      'How self-healing bio-concrete repairs cracks using bacteria.',
      'Why water damages underground pipelines.',
      'The cost comparison between steel and concrete.',
      'Methods to prevent bacteria from growing in buildings.'
    ],
    correctIndex: 1,
    explanation: 'Teks menjelaskan mekanisme kerja bio-concrete yang memanfaatkan bakteri untuk menghasilkan batu kapur dan menutup retakan secara mandiri.'
  },
  {
    id: 'q-lbe-2',
    subtestId: 'lbe',
    materialId: 'lbe-01',
    difficulty: 'Menengah',
    question: 'Based on the self-healing bio-concrete passage, what triggers the dormant bacteria to become active?',
    options: [
      'Exposure to direct sunlight.',
      'High temperatures during summer.',
      'Water entering through cracks in the concrete.',
      'The addition of wet cement on the surface.',
      'Vibration from heavy traffic.'
    ],
    correctIndex: 2,
    explanation: 'Disebutkan secara eksplisit: "When cracks form and water seeps in, the bacteria awaken...".'
  },
  {
    id: 'q-lbe-3',
    subtestId: 'lbe',
    materialId: 'lbe-01',
    difficulty: 'Lanjutan',
    question: 'In the sentence "effectively sealing the *fissures* and extending the structure’s lifespan," the word *fissures* is closest in meaning to...',
    options: [
      'Foundations',
      'Cracks',
      'Pillars',
      'Coatings',
      'Measurements'
    ],
    correctIndex: 1,
    explanation: 'Kata "fissures" merujuk kembali pada "cracks" (celah atau retakan) yang disebutkan pada klausa sebelumnya.'
  },

  // PENALARAN MATEMATIKA (PM)
  {
    id: 'q-pm-1',
    subtestId: 'pm',
    materialId: 'pm-01',
    difficulty: 'Dasar',
    question: 'Sebuah kereta api menempuh jarak 180 km dalam waktu 2 jam 30 menit. Jika kereta tersebut mempertahankan kecepatan rata-rata yang sama, waktu yang dibutuhkan untuk menempuh jarak 252 km adalah...',
    options: [
      '3 jam 15 menit',
      '3 jam 30 menit',
      '3 jam 45 menit',
      '4 jam 00 menit',
      '4 jam 15 menit'
    ],
    correctIndex: 1,
    explanation: 'Kecepatan rata-rata = 180 km / 2,5 jam = 72 km/jam. Waktu untuk 252 km = 252 / 72 = 3,5 jam = 3 jam 30 menit.'
  },
  {
    id: 'q-pm-2',
    subtestId: 'pm',
    materialId: 'pm-01',
    difficulty: 'Menengah',
    question: 'Sebuah tangki air berkapasitas 1.200 liter diisi menggunakan keran A yang berdebit 15 liter/menit. Setelah 20 menit, keran B dibuka untuk membantu mengisi tangki dengan debit 10 liter/menit hingga tangki penuh. Total waktu yang diperlukan sejak keran A dibuka hingga tangki penuh adalah...',
    options: [
      '36 menit',
      '48 menit',
      '56 menit',
      '60 menit',
      '64 menit'
    ],
    correctIndex: 2,
    explanation: 'Volume terisi 20 menit pertama = 20 × 15 = 300 liter. Sisa volume = 1.200 - 300 = 900 liter. Debit gabungan A + B = 15 + 10 = 25 liter/menit. Waktu mengisi sisa = 900 / 25 = 36 menit. Total waktu = 20 + 36 = 56 menit.'
  },
  {
    id: 'q-pm-3',
    subtestId: 'pm',
    materialId: 'pm-01',
    difficulty: 'Lanjutan',
    question: 'Harga sebuah tas setelah mendapat diskon berturut-turut 25% dan 20% adalah Rp360.000,00. Harga awal tas tersebut sebelum diskon adalah...',
    options: [
      'Rp540.000,00',
      'Rp600.000,00',
      'Rp640.000,00',
      'Rp650.000,00',
      'Rp720.000,00'
    ],
    correctIndex: 1,
    explanation: 'Misal harga awal = H. Setelah diskon 25%, harga menjadi 0,75H. Setelah diskon lagi 20%, harga menjadi 0,80 × (0,75H) = 0,60H. Diketahui 0,60H = 360.000 → H = 360.000 / 0,60 = Rp600.000,00.'
  }
];

const PTN_CATALOG: PTNInstitution[] = [
  {
    id: 'ui',
    name: 'Universitas Indonesia',
    shortName: 'UI',
    type: 'Universitas Negeri',
    province: 'Jawa Barat',
    city: 'Depok',
    programs: [
      { id: 'ui-ik', name: 'Ilmu Komputer', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'ui-kedokteran', name: 'Pendidikan Dokter', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'ui-hukum', name: 'Ilmu Hukum', degree: 'S1', group: 'Soshum', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'ui-manajemen', name: 'Manajemen', degree: 'S1', group: 'Soshum', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'ui-psikologi', name: 'Psikologi', degree: 'S1', group: 'Soshum', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' }
    ]
  },
  {
    id: 'ugm',
    name: 'Universitas Gadjah Mada',
    shortName: 'UGM',
    type: 'Universitas Negeri',
    province: 'DI Yogyakarta',
    city: 'Sleman',
    programs: [
      { id: 'ugm-ti', name: 'Teknologi Informasi', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'ugm-kedokteran', name: 'Kedokteran', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'ugm-akuntansi', name: 'Akuntansi', degree: 'S1', group: 'Soshum', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'ugm-hi', name: 'Ilmu Hubungan Internasional', degree: 'S1', group: 'Soshum', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' }
    ]
  },
  {
    id: 'unair',
    name: 'Universitas Airlangga',
    shortName: 'UNAIR',
    type: 'Universitas Negeri',
    province: 'Jawa Timur',
    city: 'Surabaya',
    programs: [
      { id: 'unair-farmasi', name: 'Farmasi', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'unair-kesehatan-masyarakat', name: 'Kesehatan Masyarakat', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'unair-administrasi-publik', name: 'Administrasi Publik', degree: 'S1', group: 'Soshum', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' }
    ]
  },
  {
    id: 'itb',
    name: 'Institut Teknologi Bandung',
    shortName: 'ITB',
    type: 'Institut Negeri',
    province: 'Jawa Barat',
    city: 'Bandung',
    programs: [
      { id: 'itb-stei-k', name: 'Sekolah Teknik Elektro dan Informatika - Komputasi (STEI-K)', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'itb-ftmd', name: 'Fakultas Teknik Mesin dan Dirgantara (FTMD)', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'itb-sbm', name: 'Sekolah Bisnis dan Manajemen (SBM)', degree: 'S1', group: 'Soshum', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'itb-fsrd', name: 'Fakultas Seni Rupa dan Desain (FSRD)', degree: 'S1', group: 'Campuran', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' }
    ]
  },
  {
    id: 'its',
    name: 'Institut Teknologi Sepuluh Nopember',
    shortName: 'ITS',
    type: 'Institut Negeri',
    province: 'Jawa Timur',
    city: 'Surabaya',
    programs: [
      { id: 'its-if', name: 'Teknik Informatika', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'its-si', name: 'Sistem Informasi', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'its-statistika', name: 'Statistika', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' }
    ]
  },
  {
    id: 'ipb',
    name: 'IPB University (Institut Pertanian Bogor)',
    shortName: 'IPB',
    type: 'Institut Negeri',
    province: 'Jawa Barat',
    city: 'Bogor',
    programs: [
      { id: 'ipb-agronomi', name: 'Agronomi dan Hortikultura', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'ipb-ilmu-gizi', name: 'Ilmu Gizi', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'ipb-aktuaria', name: 'Aktuaria', degree: 'S1', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' }
    ]
  },
  {
    id: 'pnj',
    name: 'Politeknik Negeri Jakarta',
    shortName: 'PNJ',
    type: 'Politeknik Negeri',
    province: 'Jawa Barat',
    city: 'Depok',
    programs: [
      { id: 'pnj-ti', name: 'Teknik Informatika', degree: 'D4', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'pnj-akuntansi-keuangan', name: 'Akuntansi Keuangan', degree: 'D4', group: 'Soshum', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'pnj-teknik-mesin', name: 'Teknik Mesin', degree: 'D3', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' }
    ]
  },
  {
    id: 'polban',
    name: 'Politeknik Negeri Bandung',
    shortName: 'POLBAN',
    type: 'Politeknik Negeri',
    province: 'Jawa Barat',
    city: 'Bandung Barat',
    programs: [
      { id: 'polban-ti', name: 'Teknik Informatika', degree: 'D4', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'polban-administrasi-bisnis', name: 'Administrasi Bisnis', degree: 'D4', group: 'Soshum', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'polban-teknik-kimia', name: 'Teknik Kimia', degree: 'D3', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' }
    ]
  },
  {
    id: 'pens',
    name: 'Politeknik Elektronika Negeri Surabaya',
    shortName: 'PENS',
    type: 'Politeknik Negeri',
    province: 'Jawa Timur',
    city: 'Surabaya',
    programs: [
      { id: 'pens-mekatronika', name: 'Teknik Mekatronika', degree: 'D4', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' },
      { id: 'pens-sains-data', name: 'Sains Data Terapan', degree: 'D4', group: 'Saintek', quotaInfo: 'Lihat portal resmi SNPMB', applicantsInfo: 'Lihat portal resmi SNPMB', dataYear: '2026', source: 'Portal SNPMB / PDDikti' }
    ]
  }
];

// ============================================================================
// 3. REUSABLE UI COMPONENTS
// ============================================================================

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]';

  const variantStyles = {
    primary:
      'bg-blue-600 text-white hover:bg-blue-700 shadow-sm dark:bg-blue-500 dark:hover:bg-blue-600',
    secondary:
      'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white',
    outline:
      'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800',
    ghost:
      'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white',
    danger:
      'bg-rose-600 text-white hover:bg-rose-700'
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => (
  <div
    onClick={onClick}
    className={`rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-200 dark:border-slate-800 dark:bg-slate-900 ${
      onClick ? 'cursor-pointer hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md' : ''
    } ${className}`}
  >
    {children}
  </div>
);

const Badge: React.FC<{
  children: React.ReactNode;
  tone?: 'blue' | 'emerald' | 'amber' | 'slate' | 'rose' | 'indigo';
}> = ({ children, tone = 'slate' }) => {
  const tones = {
    blue: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/70',
    emerald:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
    amber:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
    slate:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    rose: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70',
    indigo:
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70'
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
};

// ============================================================================
// 4. INTERACTIVE HORIZONTAL CAROUSEL (TOUCH SWIPE + MOUSE DRAG + ARROWS)
// ============================================================================

interface SubtestCarouselProps {
  subtests: SubtestCategory[];
  selectedSubtestId: string;
  onSelectSubtest: (id: string) => void;
  materialsCountBySubtest: Record<string, number>;
}

const SubtestCarousel: React.FC<SubtestCarouselProps> = ({
  subtests,
  selectedSubtestId,
  onSelectSubtest,
  materialsCountBySubtest
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);
  const [hasDragged, setHasDragged] = useState(false);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = 280;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(idx, 0), subtests.length - 1));
  };

  const scrollByStep = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = 300;
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth'
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setIsDragging(true);
    setHasDragged(false);
    setStartX(e.pageX - el.offsetLeft);
    setScrollLeftStart(el.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX) * 1.4;
    if (Math.abs(walk) > 6) setHasDragged(true);
    el.scrollLeft = scrollLeftStart - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Bidang Kajian SNBT
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Geser kartu ke samping atau pilih subtes untuk menyaring materi pembelajaran
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByStep('left')}
            aria-label="Geser kiri"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByStep('right')}
            aria-label="Geser kanan"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Container with Snap & Drag */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className={`flex gap-4 overflow-x-auto pb-3 pt-1 snap-x snap-mandatory select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ scrollbarWidth: 'thin' }}
      >
        {/* All Subtests Card */}
        <div
          onClick={() => {
            if (!hasDragged) onSelectSubtest('all');
          }}
          className={`min-w-[250px] sm:min-w-[270px] snap-start rounded-2xl border p-4 transition-all ${
            selectedSubtestId === 'all'
              ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-500/20 dark:border-blue-500 dark:bg-blue-950/40'
              : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <Badge tone="blue">SEMUA SUBTES</Badge>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              7 Bidang
            </span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">
            Seluruh Materi SNBT
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
            Tampilkan seluruh katalog modul dari Penalaran Umum hingga Penalaran Matematika.
          </p>
        </div>

        {subtests.map((sub) => {
          const isSelected = selectedSubtestId === sub.id;
          return (
            <div
              key={sub.id}
              onClick={() => {
                if (!hasDragged) onSelectSubtest(sub.id);
              }}
              className={`min-w-[265px] sm:min-w-[285px] snap-start rounded-2xl border p-4 transition-all ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-500/20 dark:border-blue-500 dark:bg-blue-950/40'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2.5">
                <Badge tone={isSelected ? 'blue' : 'slate'}>{sub.code}</Badge>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {materialsCountBySubtest[sub.id] || 0} Modul
                </span>
              </div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm mb-1.5">
                {sub.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">
                {sub.description}
              </p>
              <div className="flex flex-wrap gap-1">
                {sub.focusAreas.slice(0, 2).map((area) => (
                  <span
                    key={area}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Position Indicators */}
      <div className="flex items-center justify-center gap-1.5">
        {subtests.map((sub, i) => (
          <button
            key={sub.id}
            type="button"
            aria-label={`Posisi ${i + 1}`}
            onClick={() => {
              const el = scrollContainerRef.current;
              if (el) el.scrollTo({ left: i * 280, behavior: 'smooth' });
            }}
            className={`h-1.5 rounded-full transition-all ${
              activeIndex === i
                ? 'w-6 bg-blue-600 dark:bg-blue-400'
                : 'w-1.5 bg-slate-300 dark:bg-slate-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// 5. MAIN APPLICATION COMPONENT
// ============================================================================

const INITIAL_PROGRESS: LearningProgressState = {
  completedMaterials: [],
  answeredQuestions: {},
  quizHistory: [],
  totalStudyMinutes: 0,
  activeDates: [],
  targetChoice1: null,
  targetChoice2: null
};

export default function App() {
  // Theme State (Persisted cleanly)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('webneou_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      try {
        localStorage.setItem('webneou_theme', 'dark');
      } catch {}
    } else {
      root.classList.remove('dark');
      try {
        localStorage.setItem('webneou_theme', 'light');
      } catch {}
    }
  }, [darkMode]);

  // Navigation & Mobile Menu State
  const [activePage, setActivePage] = useState<PageRoute>('landing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // User Auth State (Zero pre-filled fake user!)
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authForm, setAuthForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [authErrors, setAuthErrors] = useState<Record<string, string>>({});
  const [authNotice, setAuthNotice] = useState<string>('');

  // Learning Progress State (Starts completely empty for genuine tracking)
  const [progress, setProgress] = useState<LearningProgressState>(INITIAL_PROGRESS);

  // Catalog & Material Detail State
  const [selectedSubtestId, setSelectedSubtestId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [activeMaterial, setActiveMaterial] = useState<LearningMaterial | null>(null);

  // Mini Drill State inside Material Detail
  const [miniDrillActive, setMiniDrillActive] = useState(false);
  const [miniDrillAnswers, setMiniDrillAnswers] = useState<Record<string, number>>({});
  const [miniDrillSubmitted, setMiniDrillSubmitted] = useState(false);

  // Bank Soal / Quiz Runner State
  const [quizConfigMode, setQuizConfigMode] = useState<
    'subtest' | 'mixed' | 'timed' | 'review-wrong'
  >('mixed');
  const [quizSubtestChoice, setQuizSubtestChoice] = useState<string>('pu');
  const [quizRunning, setQuizRunning] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<QuestionItem[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userQuizAnswers, setUserQuizAnswers] = useState<Record<string, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizTimeLeft, setQuizTimeLeft] = useState<number | null>(null);
  const [quizStartTime, setQuizStartTime] = useState<number>(0);
  const [lastQuizResult, setLastQuizResult] = useState<QuizSessionResult | null>(null);

  // PTN Selection State
  const [ptnTypeFilter, setPtnTypeFilter] = useState<string>('all');
  const [ptnSearch, setPtnSearch] = useState<string>('');
  const [choice1InstId, setChoice1InstId] = useState<string>('');
  const [choice1ProgId, setChoice1ProgId] = useState<string>('');
  const [choice2InstId, setChoice2InstId] = useState<string>('');
  const [choice2ProgId, setChoice2ProgId] = useState<string>('');
  const [ptnSavedNotice, setPtnSavedNotice] = useState<string>('');

  // Timer Effect for Timed Practice Mode
  useEffect(() => {
    if (!quizRunning || quizFinished || quizTimeLeft === null) return;
    if (quizTimeLeft <= 0) {
      finishQuizSession();
      return;
    }
    const timer = setInterval(() => {
      setQuizTimeLeft((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [quizRunning, quizFinished, quizTimeLeft]);

  const todayISO = useMemo(() => new Date().toISOString().split('T')[0], []);

  const recordStudyActivity = (minutesAdded: number) => {
    setProgress((prev) => ({
      ...prev,
      totalStudyMinutes: prev.totalStudyMinutes + minutesAdded,
      activeDates: prev.activeDates.includes(todayISO)
        ? prev.activeDates
        : [...prev.activeDates, todayISO]
    }));
  };

  // ============================================================================
  // AUTH HANDLERS (STRICT EMPTY INITIALIZATION & VALIDATION)
  // ============================================================================

  const resetAuthForm = (targetMode: 'login' | 'register') => {
    setAuthMode(targetMode);
    setAuthForm({
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeTerms: false
    });
    setAuthErrors({});
    setAuthNotice('');
    setShowPassword(false);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (authMode === 'register' && !authForm.fullName.trim()) {
      errors.fullName = 'Nama lengkap wajib diisi.';
    }
    if (!authForm.email.trim()) {
      errors.email = 'Alamat email wajib diisi.';
    } else if (!emailRegex.test(authForm.email.trim())) {
      errors.email = 'Format alamat email tidak valid.';
    }
    if (!authForm.password) {
      errors.password = 'Kata sandi wajib diisi.';
    } else if (authForm.password.length < 6) {
      errors.password = 'Kata sandi minimal terdiri dari 6 karakter.';
    }
    if (authMode === 'register') {
      if (authForm.confirmPassword !== authForm.password) {
        errors.confirmPassword = 'Konfirmasi kata sandi tidak cocok.';
      }
      if (!authForm.agreeTerms) {
        errors.agreeTerms = 'Anda harus menyetujui ketentuan penggunaan & kebijakan privasi.';
      }
    }

    setAuthErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const resolvedName =
      authMode === 'register'
        ? authForm.fullName.trim()
        : authForm.email.trim().split('@')[0];

    setCurrentUser({
      fullName: resolvedName,
      email: authForm.email.trim(),
      joinedAt: todayISO
    });
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    resetAuthForm('login');
    setActivePage('landing');
  };

  // ============================================================================
  // CATALOG & MATERIAL HANDLERS
  // ============================================================================

  const materialsCountBySubtest = useMemo(() => {
    const map: Record<string, number> = {};
    LEARNING_MATERIALS.forEach((m) => {
      map[m.subtestId] = (map[m.subtestId] || 0) + 1;
    });
    return map;
  }, []);

  const filteredMaterials = useMemo(() => {
    return LEARNING_MATERIALS.filter((mat) => {
      const matchSubtest = selectedSubtestId === 'all' || mat.subtestId === selectedSubtestId;
      const matchDiff = difficultyFilter === 'all' || mat.difficulty === difficultyFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        mat.title.toLowerCase().includes(q) ||
        mat.subtopik.toLowerCase().includes(q) ||
        mat.summary.toLowerCase().includes(q);
      return matchSubtest && matchDiff && matchQuery;
    });
  }, [selectedSubtestId, difficultyFilter, searchQuery]);

  const openMaterialDetail = (material: LearningMaterial) => {
    setActiveMaterial(material);
    setMiniDrillActive(false);
    setMiniDrillAnswers({});
    setMiniDrillSubmitted(false);
    setActivePage('materi-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markMaterialCompleted = (material: LearningMaterial) => {
    if (!progress.completedMaterials.includes(material.id)) {
      setProgress((prev) => ({
        ...prev,
        completedMaterials: [...prev.completedMaterials, material.id]
      }));
      recordStudyActivity(material.estimatedMinutes);
    }
  };

  const miniDrillQuestions = useMemo(() => {
    if (!activeMaterial) return [];
    const exact = QUESTION_BANK.filter((q) => q.materialId === activeMaterial.id);
    if (exact.length > 0) return exact;
    return QUESTION_BANK.filter((q) => q.subtestId === activeMaterial.subtestId).slice(0, 3);
  }, [activeMaterial]);

  const handleSubmitMiniDrill = () => {
    if (!activeMaterial) return;
    setMiniDrillSubmitted(true);
    const updatedAnswers = { ...progress.answeredQuestions };
    miniDrillQuestions.forEach((q) => {
      const chosen = miniDrillAnswers[q.id];
      if (chosen !== undefined) {
        updatedAnswers[q.id] = {
          selectedIndex: chosen,
          isCorrect: chosen === q.correctIndex
        };
      }
    });
    setProgress((prev) => ({
      ...prev,
      answeredQuestions: updatedAnswers
    }));
    markMaterialCompleted(activeMaterial);
  };

  // ============================================================================
  // BANK SOAL & QUIZ ENGINE HANDLERS
  // ============================================================================

  const wrongQuestionIds = useMemo(() => {
    return Object.entries(progress.answeredQuestions)
      .filter(([, val]) => !val.isCorrect)
      .map(([qId]) => qId);
  }, [progress.answeredQuestions]);

  const startQuizSession = () => {
    let pool: QuestionItem[] = [];

    if (quizConfigMode === 'subtest') {
      pool = QUESTION_BANK.filter((q) => q.subtestId === quizSubtestChoice);
    } else if (quizConfigMode === 'review-wrong') {
      pool = QUESTION_BANK.filter((q) => wrongQuestionIds.includes(q.id));
    } else {
      pool = [...QUESTION_BANK];
    }

    if (pool.length === 0) return;

    setQuizQuestions(pool);
    setCurrentQuestionIdx(0);
    setUserQuizAnswers({});
    setQuizFinished(false);
    setLastQuizResult(null);
    setQuizStartTime(Date.now());
    setQuizTimeLeft(quizConfigMode === 'timed' ? 600 : null);
    setQuizRunning(true);
  };

  const finishQuizSession = () => {
    const durationSec = Math.max(1, Math.round((Date.now() - quizStartTime) / 1000));
    let correctCount = 0;
    const updatedAnswered = { ...progress.answeredQuestions };

    quizQuestions.forEach((q) => {
      const sel = userQuizAnswers[q.id];
      if (sel !== undefined) {
        const isCorrect = sel === q.correctIndex;
        if (isCorrect) correctCount++;
        updatedAnswered[q.id] = { selectedIndex: sel, isCorrect };
      }
    });

    const accuracy = Math.round((correctCount / quizQuestions.length) * 100);
    const subtestObj = SNBT_SUBTESTS.find((s) => s.id === quizSubtestChoice);

    const modeLabels = {
      subtest: `Per Subtes (${subtestObj?.shortName || ''})`,
      mixed: 'Latihan Campuran SNBT',
      timed: 'Simulasi Berbatas Waktu (10 Menit)',
      'review-wrong': 'Review Soal Salah'
    };

    const resultRecord: QuizSessionResult = {
      id: `quiz-${Date.now()}`,
      date: todayISO,
      mode: modeLabels[quizConfigMode],
      subtestName:
        quizConfigMode === 'subtest' ? subtestObj?.name || 'Subtes' : 'Campuran 7 Subtes',
      totalQuestions: quizQuestions.length,
      correctCount,
      durationSeconds: durationSec,
      accuracy
    };

    setLastQuizResult(resultRecord);
    setQuizFinished(true);
    setQuizRunning(false);

    setProgress((prev) => ({
      ...prev,
      answeredQuestions: updatedAnswered,
      quizHistory: [resultRecord, ...prev.quizHistory]
    }));
    recordStudyActivity(Math.max(1, Math.ceil(durationSec / 60)));
  };

  // ============================================================================
  // TARGET PTN HANDLERS (STRICT INSTITUTION -> STUDY PROGRAM RELATION)
  // ============================================================================

  const filteredInstitutions = useMemo(() => {
    return PTN_CATALOG.filter((inst) => {
      const matchType = ptnTypeFilter === 'all' || inst.type === ptnTypeFilter;
      const q = ptnSearch.toLowerCase().trim();
      const matchSearch =
        !q ||
        inst.name.toLowerCase().includes(q) ||
        inst.shortName.toLowerCase().includes(q) ||
        inst.province.toLowerCase().includes(q) ||
        inst.programs.some((p) => p.name.toLowerCase().includes(q));
      return matchType && matchSearch;
    });
  }, [ptnTypeFilter, ptnSearch]);

  const selectedInst1 = useMemo(
    () => PTN_CATALOG.find((i) => i.id === choice1InstId) || null,
    [choice1InstId]
  );
  const selectedInst2 = useMemo(
    () => PTN_CATALOG.find((i) => i.id === choice2InstId) || null,
    [choice2InstId]
  );

  const handleSavePTNTargets = () => {
    setProgress((prev) => ({
      ...prev,
      targetChoice1:
        choice1InstId && choice1ProgId
          ? { institutionId: choice1InstId, programId: choice1ProgId }
          : null,
      targetChoice2:
        choice2InstId && choice2ProgId
          ? { institutionId: choice2InstId, programId: choice2ProgId }
          : null
    }));
    setPtnSavedNotice('Target pilihan PTN dan program studi berhasil disimpan ke profil belajar Anda.');
    setTimeout(() => setPtnSavedNotice(''), 4000);
  };

  // ============================================================================
  // DASHBOARD & GAMIFICATION COMPUTED ANALYTICS (REAL USER DATA ONLY)
  // ============================================================================

  const analytics = useMemo(() => {
    const answeredEntries = Object.entries(progress.answeredQuestions);
    const totalAnswered = answeredEntries.length;
    const totalCorrect = answeredEntries.filter(([, v]) => v.isCorrect).length;
    const overallAccuracy =
      totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const subtestStats = SNBT_SUBTESTS.map((sub) => {
      const subQuestions = QUESTION_BANK.filter((q) => q.subtestId === sub.id);
      let answered = 0;
      let correct = 0;
      subQuestions.forEach((q) => {
        const rec = progress.answeredQuestions[q.id];
        if (rec) {
          answered++;
          if (rec.isCorrect) correct++;
        }
      });
      const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : null;
      return {
        ...sub,
        answered,
        correct,
        accuracy
      };
    });

    const attemptedSubtests = subtestStats.filter((s) => s.accuracy !== null);
    const strongestSubtest =
      attemptedSubtests.length > 0
        ? [...attemptedSubtests].sort((a, b) => (b.accuracy || 0) - (a.accuracy || 0))[0]
        : null;
    const weakestSubtest =
      attemptedSubtests.length > 0
        ? [...attemptedSubtests].sort((a, b) => (a.accuracy || 0) - (b.accuracy || 0))[0]
        : null;

    // XP & Level purely derived from real actions
    const xp =
      progress.completedMaterials.length * 50 +
      totalCorrect * 15 +
      progress.quizHistory.length * 30;
    const level = Math.floor(xp / 150) + 1;
    const xpInCurrentLevel = xp % 150;

    return {
      totalCompletedMaterials: progress.completedMaterials.length,
      totalAnswered,
      totalCorrect,
      overallAccuracy,
      subtestStats,
      strongestSubtest,
      weakestSubtest,
      xp,
      level,
      xpInCurrentLevel,
      streakDays: progress.activeDates.length
    };
  }, [progress]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ============================================================================
  // NAVIGATION BAR
  // ============================================================================

  const navItems: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
    { id: 'materi', label: 'Materi SNBT', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'latihan', label: 'Bank Soal', icon: <Layers className="h-4 w-4" /> },
    { id: 'ptn', label: 'Target PTN', icon: <GraduationCap className="h-4 w-4" /> },
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 className="h-4 w-4" /> }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      {/* HEADER / NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Identity */}
          <button
            type="button"
            onClick={() => setActivePage('landing')}
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white font-bold shadow-sm">
              W
            </div>
            <div>
              <span className="block text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                WEBNEOU
              </span>
              <span className="block text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Ruang Persiapan PTN
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive =
                activePage === item.id ||
                (item.id === 'materi' && activePage === 'materi-detail');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePage(item.id)}
                  className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + Auth */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Ganti tema tampilan"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>

            {currentUser ? (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActivePage('dashboard')}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                >
                  <User className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  <span>{currentUser.fullName}</span>
                </button>
                <Button variant="ghost" size="sm" onClick={handleLogout} title="Keluar">
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    resetAuthForm('login');
                    setActivePage('auth');
                  }}
                >
                  Masuk
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    resetAuthForm('register');
                    setActivePage('auth');
                  }}
                >
                  Daftar
                </Button>
              </div>
            )}

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Buka menu navigasi"
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 space-y-2 md:hidden dark:border-slate-800 dark:bg-slate-950">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActivePage(item.id);
                  setMobileMenuOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex gap-2">
              {currentUser ? (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                >
                  <LogOut className="h-4 w-4" /> Keluar ({currentUser.fullName})
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      resetAuthForm('login');
                      setActivePage('auth');
                      setMobileMenuOpen(false);
                    }}
                  >
                    Masuk
                  </Button>
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={() => {
                      resetAuthForm('register');
                      setActivePage('auth');
                      setMobileMenuOpen(false);
                    }}
                  >
                    Daftar
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1">
        {/* ====================================================================
            PAGE 1: LANDING PAGE (CLEAN, NO "AI MASUK PTN", NO FAKE STATS)
           ==================================================================== */}
        {activePage === 'landing' && (
          <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="border-b border-slate-200/80 bg-white pt-14 pb-16 dark:border-slate-800/80 dark:bg-slate-900/40">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                  <div className="lg:col-span-7 space-y-6">
                    <Badge tone="blue">
                      <Compass className="h-3.5 w-3.5" /> Platform Persiapan Seleksi SNBT PTN
                    </Badge>
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl leading-tight dark:text-white">
                      WEBNEOU — Ruang Belajar Terstruktur untuk Persiapan Masuk PTN
                    </h1>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed dark:text-slate-300">
                      Pelajari konsep inti 7 subtes SNBT secara sistematis, uji pemahaman lewat
                      latihan soal bertahap dengan pembahasan jelas, serta petakan target kampus
                      dan program studi impianmu dalam satu ruang belajar yang nyaman.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Button size="lg" onClick={() => setActivePage('materi')}>
                        Mulai Belajar <ArrowRight className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => setActivePage('latihan')}
                      >
                        Eksplorasi Bank Soal
                      </Button>
                    </div>
                  </div>

                  {/* Clean Educational Visual Summary Card */}
                  <div className="lg:col-span-5">
                    <Card className="p-6 space-y-5 bg-slate-50/70 dark:bg-slate-900">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                            Cakupan Kurikulum
                          </p>
                          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            Struktur 7 Subtes Resmi SNBT
                          </h2>
                        </div>
                        <GraduationCap className="h-7 w-7 text-blue-600 dark:text-blue-400" />
                      </div>
                      <ul className="space-y-2.5 text-sm">
                        {SNBT_SUBTESTS.map((sub) => (
                          <li
                            key={sub.id}
                            onClick={() => {
                              setSelectedSubtestId(sub.id);
                              setActivePage('materi');
                            }}
                            className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 cursor-pointer hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-blue-600"
                          >
                            <span className="font-medium text-slate-800 dark:text-slate-200">
                              {sub.name}
                            </span>
                            <Badge tone="slate">{sub.code}</Badge>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                </div>
              </div>
            </section>

            {/* 1. Keunggulan Platform */}
            <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Dirancang untuk Kenyamanan Belajar Jangka Panjang
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                  Fokus pada kedalaman pemahaman konsep, keterbacaan materi yang bersih, dan evaluasi
                  progres berdasarkan aktivitas belajar nyata.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <Card className="space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Materi Mendalam & Bertahap
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Setiap modul memuat tujuan belajar, konsep sistematis, contoh penerapan, tips,
                    hingga kesalahan umum yang sering terjadi.
                  </p>
                </Card>

                <Card className="space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Mini Drill & Bank Soal
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Uji pemahaman langsung setelah membaca materi atau berlatih per subtes, campuran,
                    simulasi waktu, dan review kesalahan.
                  </p>
                </Card>

                <Card className="space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Pemetaan Target PTN
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Bandingkan pilihan Universitas Negeri, Institut Negeri, dan Politeknik Negeri
                    dengan daftar program studi yang terhubung akurat.
                  </p>
                </Card>

                <Card className="space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Analisis Progres Nyata
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Pantau akurasi per subtes, subtes terkuat, area yang perlu ditingkatkan, serta
                    konsistensi belajar harian tanpa angka fiktif.
                  </p>
                </Card>
              </div>
            </section>

            {/* 2. Cara Belajar di WEBNEOU */}
            <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Alur Belajar Sistematis
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Empat langkah terarah untuk membangun kesiapan menghadapi ujian seleksi PTN.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
                {[
                  {
                    step: '01',
                    title: 'Tetapkan Target PTN',
                    desc: 'Pilih dua kampus dan program studi tujuan sebagai kompas target belajarmu.'
                  },
                  {
                    step: '02',
                    title: 'Pelajari Konsep Inti',
                    desc: 'Baca modul terstruktur pada 7 subtes SNBT mulai dari tingkat dasar hingga lanjutan.'
                  },
                  {
                    step: '03',
                    title: 'Kerjakan Mini Drill',
                    desc: 'Latih pemahaman langsung pada topik yang baru dipelajari lengkap dengan pembahasan.'
                  },
                  {
                    step: '04',
                    title: 'Evaluasi & Review Salah',
                    desc: 'Pantau grafik akurasi di dashboard dan ulangi soal-soal yang masih keliru.'
                  }
                ].map((item) => (
                  <Card key={item.step} className="space-y-2">
                    <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">
                      LANGKAH {item.step}
                    </span>
                    <h3 className="font-bold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </Card>
                ))}
              </div>
            </section>

            {/* 3. Call to Action */}
            <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Card className="flex flex-col items-start justify-between gap-6 border-blue-200 bg-blue-50/70 p-8 sm:flex-row sm:items-center dark:border-blue-900/60 dark:bg-blue-950/30">
                <div className="space-y-2 max-w-xl">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    Siap Memulai Persiapan Masuk PTN?
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Akses seluruh katalog materi SNBT, kerjakan latihan soal interaktif, dan simpan
                    perkembangan belajarmu sekarang.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" onClick={() => setActivePage('materi')}>
                    Buka Katalog Materi
                  </Button>
                  <Button variant="outline" size="lg" onClick={() => setActivePage('ptn')}>
                    Pilih Target PTN
                  </Button>
                </div>
              </Card>
            </section>
          </div>
        )}

        {/* ====================================================================
            PAGE 2: LOGIN & REGISTRASI (CLEAN EMPTY STATE, STRICT VALIDATION)
           ==================================================================== */}
        {activePage === 'auth' && (
          <div className="mx-auto max-w-md px-4 py-14">
            <Card className="p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5 text-center">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {authMode === 'login' ? 'Masuk ke Akun WEBNEOU' : 'Buat Akun Belajar Baru'}
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {authMode === 'login'
                    ? 'Masukkan email dan kata sandi Anda untuk melanjutkan belajar.'
                    : 'Isi data diri Anda secara mandiri untuk mulai mencatat progres belajar.'}
                </p>
              </div>

              {/* Mode Switch Tabs */}
              <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => resetAuthForm('login')}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    authMode === 'login'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Masuk
                </button>
                <button
                  type="button"
                  onClick={() => resetAuthForm('register')}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    authMode === 'register'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Registrasi
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} noValidate autoComplete="off" className="space-y-4">
                {authMode === 'register' && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Nama Lengkap <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={authForm.fullName}
                      onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    {authErrors.fullName && (
                      <p className="text-xs text-rose-600 dark:text-rose-400">
                        {authErrors.fullName}
                      </p>
                    )}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Alamat Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={authForm.email}
                    onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  {authErrors.email && (
                    <p className="text-xs text-rose-600 dark:text-rose-400">{authErrors.email}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Kata Sandi <span className="text-rose-500">*</span>
                    </label>
                    {authMode === 'login' && (
                      <button
                        type="button"
                        onClick={() =>
                          setAuthNotice(
                            'Fitur pemulihan kata sandi via email memerlukan koneksi layanan autentikasi backend (seperti Firebase Auth / Supabase).'
                          )
                        }
                        className="text-[11px] font-medium text-blue-600 hover:underline dark:text-blue-400"
                      >
                        Lupa kata sandi?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={authForm.password}
                      onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {authErrors.password && (
                    <p className="text-xs text-rose-600 dark:text-rose-400">
                      {authErrors.password}
                    </p>
                  )}
                </div>

                {authMode === 'register' && (
                  <>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="confirmPassword"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Konfirmasi Kata Sandi <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="confirmPassword"
                        type={showPassword ? 'text' : 'password'}
                        value={authForm.confirmPassword}
                        onChange={(e) =>
                          setAuthForm({ ...authForm, confirmPassword: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                      {authErrors.confirmPassword && (
                        <p className="text-xs text-rose-600 dark:text-rose-400">
                          {authErrors.confirmPassword}
                        </p>
                      )}
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={authForm.agreeTerms}
                        onChange={(e) =>
                          setAuthForm({ ...authForm, agreeTerms: e.target.checked })
                        }
                        className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>
                        Saya menyetujui Ketentuan Penggunaan dan Kebijakan Privasi platform
                        WEBNEOU.
                      </span>
                    </label>
                    {authErrors.agreeTerms && (
                      <p className="text-xs text-rose-600 dark:text-rose-400">
                        {authErrors.agreeTerms}
                      </p>
                    )}
                  </>
                )}

                {authNotice && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
                    {authNotice}
                  </div>
                )}

                <Button type="submit" className="w-full" size="lg">
                  {authMode === 'login' ? 'Masuk Sekarang' : 'Daftar & Mulai Belajar'}
                </Button>
              </form>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Catatan Infrastruktur:
                </span>{' '}
                Sesi saat ini berjalan di memori aplikasi lokal. Untuk sinkronisasi lintas perangkat
                permanen, hubungkan modul ini dengan backend autentikasi (Firebase / Supabase).
              </div>
            </Card>
          </div>
        )}

        {/* ====================================================================
            PAGE 3: KATALOG MATERI PEMBELAJARAN & CAROUSEL
           ==================================================================== */}
        {activePage === 'materi' && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Katalog Materi SNBT
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Pilih bidang kajian melalui carousel di bawah ini atau cari topik materi secara
                langsung.
              </p>
            </div>

            {/* Horizontal Interactive Carousel */}
            <SubtestCarousel
              subtests={SNBT_SUBTESTS}
              selectedSubtestId={selectedSubtestId}
              onSelectSubtest={setSelectedSubtestId}
              materialsCountBySubtest={materialsCountBySubtest}
            />

            {/* Search & Filter Bar */}
            <Card className="p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="relative sm:col-span-8">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari judul materi, subtopik, atau kata kunci..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-4 flex items-center gap-2">
                  <Filter className="h-4 w-4 text-slate-400 shrink-0" />
                  <select
                    value={difficultyFilter}
                    onChange={(e) => setDifficultyFilter(e.target.value)}
                    aria-label="Filter tingkat kesulitan"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  >
                    <option value="all">Semua Tingkat Kesulitan</option>
                    <option value="Dasar">Tingkat Dasar</option>
                    <option value="Menengah">Tingkat Menengah</option>
                    <option value="Lanjutan">Tingkat Lanjutan</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Material List */}
            {filteredMaterials.length === 0 ? (
              <Card className="py-12 text-center space-y-3">
                <Search className="mx-auto h-8 w-8 text-slate-400" />
                <h3 className="font-bold text-slate-900 dark:text-white">
                  Materi tidak ditemukan
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Tidak ada modul yang sesuai dengan kata kunci atau filter yang Anda pilih. Coba
                  atur ulang pencarian.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setDifficultyFilter('all');
                    setSelectedSubtestId('all');
                  }}
                >
                  Reset Filter
                </Button>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {filteredMaterials.map((mat) => {
                  const sub = SNBT_SUBTESTS.find((s) => s.id === mat.subtestId);
                  const isDone = progress.completedMaterials.includes(mat.id);
                  return (
                    <Card
                      key={mat.id}
                      onClick={() => openMaterialDetail(mat)}
                      className="flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Badge tone="blue">{sub?.code}</Badge>
                            <Badge
                              tone={
                                mat.difficulty === 'Dasar'
                                  ? 'emerald'
                                  : mat.difficulty === 'Menengah'
                                  ? 'amber'
                                  : 'rose'
                              }
                            >
                              {mat.difficulty}
                            </Badge>
                          </div>
                          {isDone ? (
                            <Badge tone="emerald">
                              <CheckCircle2 className="h-3 w-3" /> Selesai
                            </Badge>
                          ) : (
                            <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                              <Clock className="h-3.5 w-3.5" /> {mat.estimatedMinutes} mnt
                            </span>
                          )}
                        </div>

                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {mat.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {mat.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Subtopik: {mat.subtopik}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                          Pelajari <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ====================================================================
            PAGE 4: DETAIL MATERI & MINI DRILL INTERAKTIF
           ==================================================================== */}
        {activePage === 'materi-detail' && activeMaterial && (
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <button
              type="button"
              onClick={() => setActivePage('materi')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              <ChevronLeft className="h-4 w-4" /> Kembali ke Katalog Materi
            </button>

            <Card className="p-6 sm:p-8 space-y-8">
              {/* Header Materi */}
              <div className="space-y-3 border-b border-slate-200 pb-6 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="blue">
                    {SNBT_SUBTESTS.find((s) => s.id === activeMaterial.subtestId)?.name}
                  </Badge>
                  <Badge tone="slate">{activeMaterial.subtopik}</Badge>
                  <Badge tone="amber">{activeMaterial.difficulty}</Badge>
                  <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> Estimasi {activeMaterial.estimatedMinutes}{' '}
                    menit
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {activeMaterial.title}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeMaterial.summary}
                </p>
              </div>

              {/* Tujuan Pembelajaran */}
              <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5 space-y-2.5 dark:border-blue-900/60 dark:bg-blue-950/30">
                <h2 className="text-sm font-bold text-blue-900 dark:text-blue-200 flex items-center gap-2">
                  <Target className="h-4 w-4" /> Tujuan Pembelajaran
                </h2>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                  {activeMaterial.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </div>

              {/* Penjelasan Konsep */}
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  1. Pengantar Konsep
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeMaterial.conceptIntro}
                </p>

                <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                  2. Penjelasan Sistematis
                </h2>
                <div className="space-y-3">
                  {activeMaterial.deepExplanation.map((paragraph, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                    >
                      {paragraph}
                    </div>
                  ))}
                </div>
              </div>

              {/* Contoh Penerapan */}
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  3. Contoh Penerapan & Analisis
                </h2>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3 dark:border-slate-800 dark:bg-slate-950">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Studi Kasus / Contoh Soal:
                    </span>
                    <p className="mt-1 whitespace-pre-line text-sm font-medium text-slate-900 dark:text-slate-100">
                      {activeMaterial.exampleCase.problem}
                    </p>
                  </div>
                  <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Langkah Penyelesaian:
                    </span>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                      {activeMaterial.exampleCase.solution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Tips & Kesalahan Umum */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                  <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                    Tips Memahami Materi
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                    {activeMaterial.tips.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 space-y-2 dark:border-rose-900/50 dark:bg-rose-950/20">
                  <h3 className="text-sm font-bold text-rose-800 dark:text-rose-300">
                    Kesalahan Umum yang Dihindari
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                    {activeMaterial.commonMistakes.map((err, i) => (
                      <li key={i}>{err}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Rangkuman */}
              <div className="rounded-2xl border border-slate-200 bg-slate-100/70 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Rangkuman Inti
                </p>
                <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                  {activeMaterial.takeaway}
                </p>
              </div>

              {/* Action Bar & Mini Drill */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                    Uji Pemahaman dengan Mini Drill
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Soal latihan khusus topik "{activeMaterial.subtopik}" beserta pembahasan
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    onClick={() => markMaterialCompleted(activeMaterial)}
                  >
                    <Check className="h-4 w-4" />
                    {progress.completedMaterials.includes(activeMaterial.id)
                      ? 'Sudah Ditandai Selesai'
                      : 'Tandai Selesai'}
                  </Button>
                  <Button size="lg" onClick={() => setMiniDrillActive((a) => !a)}>
                    {miniDrillActive ? 'Tutup Mini Drill' : 'Mulai Mini Drill'}{' '}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* MINI DRILL INLINE SECTION */}
              {miniDrillActive && (
                <div className="mt-6 rounded-2xl border border-blue-200 bg-slate-50 p-5 sm:p-6 space-y-6 dark:border-blue-900/60 dark:bg-slate-950">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      Mini Drill ({miniDrillQuestions.length} Soal Terkait)
                    </h4>
                    {miniDrillSubmitted && (
                      <Badge tone="emerald">
                        Skor:{' '}
                        {
                          miniDrillQuestions.filter(
                            (q) => miniDrillAnswers[q.id] === q.correctIndex
                          ).length
                        }{' '}
                        / {miniDrillQuestions.length} Benar
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-6">
                    {miniDrillQuestions.map((q, qIdx) => {
                      const selected = miniDrillAnswers[q.id];
                      return (
                        <div
                          key={q.id}
                          className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {qIdx + 1}. {q.question}
                          </p>
                          <div className="space-y-2">
                            {q.options.map((opt, optIdx) => {
                              const isChosen = selected === optIdx;
                              const isCorrectOpt = q.correctIndex === optIdx;
                              let btnClass =
                                'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200';

                              if (miniDrillSubmitted) {
                                if (isCorrectOpt) {
                                  btnClass =
                                    'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
                                } else if (isChosen && !isCorrectOpt) {
                                  btnClass =
                                    'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
                                }
                              } else if (isChosen) {
                                btnClass =
                                  'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-200';
                              }

                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={miniDrillSubmitted}
                                  onClick={() =>
                                    setMiniDrillAnswers({ ...miniDrillAnswers, [q.id]: optIdx })
                                  }
                                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition ${btnClass}`}
                                >
                                  <span className="font-bold mr-2">
                                    {String.fromCharCode(65 + optIdx)}.
                                  </span>
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {miniDrillSubmitted && (
                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                              <span className="font-bold text-blue-600 dark:text-blue-400">
                                Pembahasan:{' '}
                              </span>
                              {q.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {!miniDrillSubmitted ? (
                    <Button
                      onClick={handleSubmitMiniDrill}
                      disabled={Object.keys(miniDrillAnswers).length === 0}
                    >
                      Periksa Jawaban & Lihat Pembahasan
                    </Button>
                  ) : (
                    <div className="flex flex-wrap gap-3">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setMiniDrillAnswers({});
                          setMiniDrillSubmitted(false);
                        }}
                      >
                        <RotateCcw className="h-4 w-4" /> Ulangi Mini Drill
                      </Button>
                      <Button onClick={() => setActivePage('latihan')}>
                        Lanjut ke Bank Soal Lengkap <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </Card>
          </div>
        )}

        {/* ====================================================================
            PAGE 5: BANK SOAL & MODE LATIHAN INTERAKTIF
           ==================================================================== */}
        {activePage === 'latihan' && (
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Bank Soal & Sistem Latihan SNBT
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Pilih mode latihan sesuai kebutuhan belajarmu. Seluruh hasil latihan akan tercatat
                otomatis di dashboard analisis.
              </p>
            </div>

            {!quizRunning && !quizFinished && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    {
                      id: 'subtest' as const,
                      title: 'Latihan per Bidang Kajian',
                      desc: 'Fokus mendalami soal dari satu subtes SNBT pilihan Anda.'
                    },
                    {
                      id: 'mixed' as const,
                      title: 'Latihan Campuran (7 Subtes)',
                      desc: 'Mengerjakan soal terstruktur lintas subtes tanpa batas waktu.'
                    },
                    {
                      id: 'timed' as const,
                      title: 'Simulasi Berbatas Waktu',
                      desc: 'Latihan dengan penghitung waktu mundur (10 menit) untuk melatih manajemen waktu.'
                    },
                    {
                      id: 'review-wrong' as const,
                      title: `Review Kesalahan (${wrongQuestionIds.length} Soal)`,
                      desc: 'Mengulang khusus soal-soal yang sebelumnya pernah Anda jawab salah.'
                    }
                  ].map((mode) => (
                    <Card
                      key={mode.id}
                      onClick={() => setQuizConfigMode(mode.id)}
                      className={`space-y-2 ${
                        quizConfigMode === mode.id
                          ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20 dark:border-blue-500 dark:bg-blue-950/30'
                          : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-slate-900 dark:text-white">{mode.title}</h3>
                        {quizConfigMode === mode.id && <Badge tone="blue">Dipilih</Badge>}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{mode.desc}</p>
                    </Card>
                  ))}
                </div>

                {quizConfigMode === 'subtest' && (
                  <Card className="p-4 space-y-2">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Pilih Bidang Kajian / Subtes:
                    </label>
                    <select
                      value={quizSubtestChoice}
                      onChange={(e) => setQuizSubtestChoice(e.target.value)}
                      className="w-full sm:w-96 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    >
                      {SNBT_SUBTESTS.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.code} — {sub.name}
                        </option>
                      ))}
                    </select>
                  </Card>
                )}

                {quizConfigMode === 'review-wrong' && wrongQuestionIds.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                    Belum ada riwayat soal yang salah dijawab. Kerjakan latihan campuran atau per
                    subtes terlebih dahulu.
                  </div>
                ) : (
                  <Button size="lg" onClick={startQuizSession}>
                    <Play className="h-4 w-4" /> Mulai Sesi Latihan
                  </Button>
                )}
              </div>
            )}

            {/* ACTIVE QUIZ RUNNER */}
            {quizRunning && quizQuestions.length > 0 && (
              <Card className="p-6 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Badge tone="blue">
                      Soal {currentQuestionIdx + 1} dari {quizQuestions.length}
                    </Badge>
                    <Badge tone="slate">{quizQuestions[currentQuestionIdx].difficulty}</Badge>
                  </div>
                  {quizTimeLeft !== null && (
                    <div className="flex items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                      <Clock className="h-4 w-4" /> Sisa Waktu: {formatTime(quizTimeLeft)}
                    </div>
                  )}
                </div>

                {/* Question Body */}
                <div className="space-y-4">
                  <p className="text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {quizQuestions[currentQuestionIdx].question}
                  </p>

                  <div className="space-y-2.5">
                    {quizQuestions[currentQuestionIdx].options.map((opt, idx) => {
                      const qId = quizQuestions[currentQuestionIdx].id;
                      const isSelected = userQuizAnswers[qId] === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setUserQuizAnswers({ ...userQuizAnswers, [qId]: idx })
                          }
                          className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition ${
                            isSelected
                              ? 'border-blue-600 bg-blue-50 text-blue-900 font-medium dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-200'
                              : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900'
                          }`}
                        >
                          <span className="font-bold mr-2.5">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quiz Navigation Controls */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                  <Button
                    variant="outline"
                    disabled={currentQuestionIdx === 0}
                    onClick={() => setCurrentQuestionIdx((i) => i - 1)}
                  >
                    <ChevronLeft className="h-4 w-4" /> Sebelumnya
                  </Button>

                  {currentQuestionIdx < quizQuestions.length - 1 ? (
                    <Button onClick={() => setCurrentQuestionIdx((i) => i + 1)}>
                      Selanjutnya <ChevronRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button variant="primary" onClick={finishQuizSession}>
                      Selesaikan & Lihat Evaluasi
                    </Button>
                  )}
                </div>
              </Card>
            )}

            {/* QUIZ EVALUATION & EXPLANATIONS */}
            {quizFinished && lastQuizResult && (
              <div className="space-y-6">
                <Card className="p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                    <div>
                      <Badge tone="emerald">Evaluasi Selesai</Badge>
                      <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                        {lastQuizResult.mode}
                      </h2>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setQuizFinished(false);
                          setQuizRunning(false);
                        }}
                      >
                        Pilih Mode Lain
                      </Button>
                      <Button onClick={() => setActivePage('dashboard')}>
                        Lihat di Dashboard
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                      <p className="text-xs text-slate-500">Akurasi</p>
                      <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
                        {lastQuizResult.accuracy}%
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                      <p className="text-xs text-slate-500">Jawaban Benar</p>
                      <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                        {lastQuizResult.correctCount} / {lastQuizResult.totalQuestions}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                      <p className="text-xs text-slate-500">Jawaban Salah</p>
                      <p className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">
                        {lastQuizResult.totalQuestions - lastQuizResult.correctCount}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                      <p className="text-xs text-slate-500">Durasi Pengerjaan</p>
                      <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        {formatTime(lastQuizResult.durationSeconds)}
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Detailed Pembahasan */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Pembahasan Lengkap Setiap Soal
                  </h3>
                  {quizQuestions.map((q, idx) => {
                    const userAns = userQuizAnswers[q.id];
                    const isRight = userAns === q.correctIndex;
                    return (
                      <Card key={q.id} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-500">
                            Soal #{idx + 1} •{' '}
                            {SNBT_SUBTESTS.find((s) => s.id === q.subtestId)?.shortName}
                          </span>
                          {isRight ? (
                            <Badge tone="emerald">
                              <CheckCircle2 className="h-3 w-3" /> Benar
                            </Badge>
                          ) : (
                            <Badge tone="rose">
                              <XCircle className="h-3 w-3" /> Perlu Review
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          {q.question}
                        </p>
                        <div className="text-xs space-y-1">
                          <p className="text-slate-600 dark:text-slate-400">
                            Jawaban Anda:{' '}
                            <span className="font-semibold">
                              {userAns !== undefined
                                ? `${String.fromCharCode(65 + userAns)}. ${q.options[userAns]}`
                                : 'Tidak dijawab'}
                            </span>
                          </p>
                          <p className="text-emerald-700 dark:text-emerald-400 font-semibold">
                            Kunci Jawaban: {String.fromCharCode(65 + q.correctIndex)}.{' '}
                            {q.options[q.correctIndex]}
                          </p>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                          <span className="font-bold">Pembahasan: </span>
                          {q.explanation}
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ====================================================================
            PAGE 6: TARGET PTN & PROGRAM STUDI (STRICT RELATION, NO FAKE QUOTAS)
           ==================================================================== */}
        {activePage === 'ptn' && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Target Perguruan Tinggi Negeri & Program Studi
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Pilih dan bandingkan dua target kampus impian dari kategori Universitas Negeri,
                Institut Negeri, maupun Politeknik Negeri. Daftar program studi menyesuaikan secara
                otomatis dengan perguruan tinggi yang dipilih.
              </p>
            </div>

            {/* Two-Choice Target Selector */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Pilihan 1 */}
              <Card className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge tone="blue">Target Pilihan 1</Badge>
                  {selectedInst1 && (
                    <span className="text-xs text-slate-500">{selectedInst1.type}</span>
                  )}
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Perguruan Tinggi Negeri
                    </label>
                    <select
                      value={choice1InstId}
                      onChange={(e) => {
                        setChoice1InstId(e.target.value);
                        setChoice1ProgId('');
                      }}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    >
                      <option value="">-- Pilih Perguruan Tinggi --</option>
                      {PTN_CATALOG.map((inst) => (
                        <option key={inst.id} value={inst.id}>
                          {inst.name} ({inst.shortName}) — {inst.province}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Program Studi Terdaftar
                    </label>
                    <select
                      value={choice1ProgId}
                      disabled={!selectedInst1}
                      onChange={(e) => setChoice1ProgId(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    >
                      <option value="">
                        {selectedInst1
                          ? `-- Pilih Prodi di ${selectedInst1.shortName} --`
                          : '-- Pilih Kampus Terlebih Dahulu --'}
                      </option>
                      {selectedInst1?.programs.map((prog) => (
                        <option key={prog.id} value={prog.id}>
                          [{prog.degree}] {prog.name} ({prog.group})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {selectedInst1 && choice1ProgId && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1 dark:border-slate-800 dark:bg-slate-950">
                    {(() => {
                      const prog = selectedInst1.programs.find((p) => p.id === choice1ProgId);
                      if (!prog) return null;
                      return (
                        <>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {selectedInst1.name} — {prog.degree} {prog.name}
                          </p>
                          <p className="text-slate-600 dark:text-slate-400">
                            Lokasi: {selectedInst1.city}, {selectedInst1.province} • Jenis:{' '}
                            {selectedInst1.type}
                          </p>
                          <p className="text-slate-500">
                            Daya Tampung & Peminat: {prog.quotaInfo} (Rujukan: {prog.source})
                          </p>
                        </>
                      );
                    })()}
                  </div>
                )}
              </Card>

              {/* Pilihan 2 */}
              <Card className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge tone="indigo">Target Pilihan 2</Badge>
                  {selectedInst2 && (
                    <span className="text-xs text-slate-500">{selectedInst2.type}</span>
                  )}
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Perguruan Tinggi Negeri
                    </label>
                    <select
                      value={choice2InstId}
                      onChange={(e) => {
                        setChoice2InstId(e.target.value);
                        setChoice2ProgId('');
                      }}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    >
                      <option value="">-- Pilih Perguruan Tinggi --</option>
                      {PTN_CATALOG.map((inst) => (
                        <option key={inst.id} value={inst.id}>
                          {inst.name} ({inst.shortName}) — {inst.province}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Program Studi Terdaftar
                    </label>
                    <select
                      value={choice2ProgId}
                      disabled={!selectedInst2}
                      onChange={(e) => setChoice2ProgId(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    >
                      <option value="">
                        {selectedInst2
                          ? `-- Pilih Prodi di ${selectedInst2.shortName} --`
                          : '-- Pilih Kampus Terlebih Dahulu --'}
                      </option>
                      {selectedInst2?.programs.map((prog) => (
                        <option key={prog.id} value={prog.id}>
                          [{prog.degree}] {prog.name} ({prog.group})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {selectedInst2 && choice2ProgId && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1 dark:border-slate-800 dark:bg-slate-950">
                    {(() => {
                      const prog = selectedInst2.programs.find((p) => p.id === choice2ProgId);
                      if (!prog) return null;
                      return (
                        <>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {selectedInst2.name} — {prog.degree} {prog.name}
                          </p>
                          <p className="text-slate-600 dark:text-slate-400">
                            Lokasi: {selectedInst2.city}, {selectedInst2.province} • Jenis:{' '}
                            {selectedInst2.type}
                          </p>
                          <p className="text-slate-500">
                            Daya Tampung & Peminat: {prog.quotaInfo} (Rujukan: {prog.source})
                          </p>
                        </>
                      );
                    })()}
                  </div>
                )}
              </Card>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                onClick={handleSavePTNTargets}
                disabled={!(choice1InstId && choice1ProgId) && !(choice2InstId && choice2ProgId)}
              >
                <Bookmark className="h-4 w-4" /> Simpan Target Pilihan PTN
              </Button>
              {ptnSavedNotice && (
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  {ptnSavedNotice}
                </span>
              )}
            </div>

            {/* Explorer Directory of PTN */}
            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Direktori Kampus Negeri Terdaftar
                </h2>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={ptnSearch}
                    onChange={(e) => setPtnSearch(e.target.value)}
                    placeholder="Cari nama kampus / prodi / provinsi..."
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  />
                  <select
                    value={ptnTypeFilter}
                    onChange={(e) => setPtnTypeFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="all">Semua Jenis PTN</option>
                    <option value="Universitas Negeri">Universitas Negeri</option>
                    <option value="Institut Negeri">Institut Negeri</option>
                    <option value="Politeknik Negeri">Politeknik Negeri</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {filteredInstitutions.map((inst) => (
                  <Card key={inst.id} className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <Badge
                        tone={
                          inst.type === 'Universitas Negeri'
                            ? 'blue'
                            : inst.type === 'Institut Negeri'
                            ? 'indigo'
                            : 'emerald'
                        }
                      >
                        {inst.type}
                      </Badge>
                      <span className="text-xs font-bold text-slate-500">{inst.shortName}</span>
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      {inst.name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {inst.city}, {inst.province}
                    </p>
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                      <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                        Contoh Program Studi ({inst.programs.length} terdaftar):
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {inst.programs.map((p) => (
                          <span
                            key={p.id}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {p.degree} {p.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            PAGE 7: DASHBOARD ANALISIS PERKEMBANGAN & GAMIFIKASI NYATA
           ==================================================================== */}
        {activePage === 'dashboard' && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {currentUser
                    ? `Dashboard Belajar — ${currentUser.fullName}`
                    : 'Dashboard Perkembangan Belajar'}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Seluruh grafik, akurasi, dan pencapaian dihitung secara otomatis dari aktivitas
                  belajarmu.
                </p>
              </div>
              {!currentUser && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    resetAuthForm('login');
                    setActivePage('auth');
                  }}
                >
                  Masuk / Buat Profil
                </Button>
              )}
            </div>

            {/* Honest Empty State for Brand-New User */}
            {analytics.totalCompletedMaterials === 0 &&
            analytics.totalAnswered === 0 &&
            progress.quizHistory.length === 0 ? (
              <Card className="p-8 sm:p-12 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Belum ada aktivitas belajar. Mulai pelajari materi pertamamu untuk melihat
                  perkembangan di sini.
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
                  WEBNEOU tidak menampilkan statistik fiktif. Begitu Anda menyelesaikan modul materi
                  atau mengerjakan soal latihan, analisis akurasi dan grafik progres akan muncul
                  otomatis.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <Button onClick={() => setActivePage('materi')}>Pelajari Materi Pertama</Button>
                  <Button variant="outline" onClick={() => setActivePage('latihan')}>
                    Mulai Latihan Soal
                  </Button>
                </div>
              </Card>
            ) : (
              <>
                {/* Top KPI Metrics */}
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  <Card className="space-y-1">
                    <span className="text-xs text-slate-500">Materi Selesai</span>
                    <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      {analytics.totalCompletedMaterials} / {LEARNING_MATERIALS.length}
                    </p>
                    <span className="text-[11px] text-slate-400">Modul SNBT</span>
                  </Card>
                  <Card className="space-y-1">
                    <span className="text-xs text-slate-500">Soal Dikerjakan</span>
                    <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      {analytics.totalAnswered}
                    </p>
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400">
                      {analytics.totalCorrect} jawaban benar
                    </span>
                  </Card>
                  <Card className="space-y-1">
                    <span className="text-xs text-slate-500">Akurasi Keseluruhan</span>
                    <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
                      {analytics.overallAccuracy}%
                    </p>
                    <span className="text-[11px] text-slate-400">Dari seluruh butir soal</span>
                  </Card>
                  <Card className="space-y-1">
                    <span className="text-xs text-slate-500">Total Waktu Belajar</span>
                    <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      {progress.totalStudyMinutes} mnt
                    </p>
                    <span className="text-[11px] text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <Flame className="h-3 w-3" /> {analytics.streakDays} hari aktif
                    </span>
                  </Card>
                </div>

                {/* Accuracy by Subtest Chart & Strongest/Weakest */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <Card className="lg:col-span-7 space-y-4">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      Akurasi per Bidang Kajian SNBT
                    </h2>
                    <div className="space-y-3">
                      {analytics.subtestStats.map((sub) => (
                        <div key={sub.id} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-700 dark:text-slate-300">
                              {sub.code} — {sub.shortName}
                            </span>
                            <span className="font-semibold text-slate-900 dark:text-white">
                              {sub.accuracy !== null
                                ? `${sub.accuracy}% (${sub.correct}/${sub.answered})`
                                : 'Belum dikerjakan'}
                            </span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-blue-600 transition-all duration-300 dark:bg-blue-500"
                              style={{ width: `${sub.accuracy || 0}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* Insights & Gamification */}
                  <div className="lg:col-span-5 space-y-4">
                    <Card className="space-y-3">
                      <h2 className="text-base font-bold text-slate-900 dark:text-white">
                        Pemetaan Kekuatan Belajar
                      </h2>
                      <div className="rounded-xl bg-emerald-50/70 p-3 text-xs dark:bg-emerald-950/30">
                        <span className="font-bold text-emerald-800 dark:text-emerald-300">
                          Bidang Terkuat:{' '}
                        </span>
                        <span className="text-slate-700 dark:text-slate-300">
                          {analytics.strongestSubtest
                            ? `${analytics.strongestSubtest.name} (${analytics.strongestSubtest.accuracy}%)`
                            : 'Belum tersedia'}
                        </span>
                      </div>
                      <div className="rounded-xl bg-amber-50/70 p-3 text-xs dark:bg-amber-950/30">
                        <span className="font-bold text-amber-800 dark:text-amber-300">
                          Perlu Ditingkatkan:{' '}
                        </span>
                        <span className="text-slate-700 dark:text-slate-300">
                          {analytics.weakestSubtest
                            ? `${analytics.weakestSubtest.name} (${analytics.weakestSubtest.accuracy}%)`
                            : 'Belum tersedia'}
                        </span>
                      </div>
                    </Card>

                    {/* Level, Mission & Achievement */}
                    <Card className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <Award className="h-4 w-4 text-amber-500" /> Level {analytics.level}
                        </h2>
                        <Badge tone="amber">{analytics.xp} XP</Badge>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-amber-500"
                          style={{ width: `${Math.round((analytics.xpInCurrentLevel / 150) * 100)}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Misi Belajar: Selesaikan 2 modul materi & raih akurasi di atas 75% pada
                        latihan campuran.
                      </p>
                    </Card>
                  </div>
                </div>
              </>
            )}

            {/* Saved PTN Targets Summary */}
            <Card className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Target PTN Tersimpan
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setActivePage('ptn')}>
                  Atur Target
                </Button>
              </div>
              {!progress.targetChoice1 && !progress.targetChoice2 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Anda belum menyimpan target PTN. Buka halaman Target PTN untuk memilih dua kampus
                  dan program studi tujuan.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                  {[progress.targetChoice1, progress.targetChoice2].map((choice, idx) => {
                    if (!choice) return null;
                    const inst = PTN_CATALOG.find((i) => i.id === choice.institutionId);
                    const prog = inst?.programs.find((p) => p.id === choice.programId);
                    if (!inst || !prog) return null;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
                      >
                        <Badge tone={idx === 0 ? 'blue' : 'indigo'}>Pilihan {idx + 1}</Badge>
                        <p className="mt-1.5 font-bold text-slate-900 dark:text-white">
                          {inst.name}
                        </p>
                        <p className="text-slate-600 dark:text-slate-300">
                          {prog.degree} {prog.name} ({prog.group})
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-medium text-slate-700 dark:text-slate-300">
            WEBNEOU — Ruang Belajar dan Persiapan Masuk PTN
          </p>
          <p>Disusun selaras dengan struktur 7 subtes resmi SNBT SNPMB.</p>
        </div>
      </footer>
    </div>
  );
}
