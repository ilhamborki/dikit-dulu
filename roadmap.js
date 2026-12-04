'use strict';
const pendingTopics = {
  Mandarin: {
    Pemula: 'Keluarga dan kata penggolong|Memesan makanan|Menanyakan arah',
    Menengah: 'Membandingkan dengan 比|Membaca dialog dan pesan|Menjelaskan rencana|Menulis pesan singkat|Merangkum audio pendek',
    Lanjutan: 'Membaca artikel dan mengenali sudut pandang|Menyimak wawancara|Menulis tanggapan argumentatif|Presentasi dan tanya jawab'
  },
  Inggris: {
    Pemula: 'Meminta dan memberi arah|Belanja dan memesan makanan',
    Menengah: 'Pengalaman dengan present perfect|Menjelaskan rencana|Gagasan utama bacaan dan audio|Menulis surel|Menyampaikan dan mendukung pendapat',
    Lanjutan: 'Merangkum beberapa sumber|Menulis esai argumentatif|Menyesuaikan ragam bahasa|Presentasi dan diskusi'
  },
  Prancis: {
    Pemula: 'Rutinitas|Memesan makanan|Menanyakan arah',
    Menengah: 'Menyampaikan rencana|Memberi saran|Menyimak percakapan|Menulis surel|Menjelaskan alasan dan akibat',
    Lanjutan: 'Mengenali makna tersirat|Ragam formal dan informal|Merangkum beberapa sumber|Menulis argumen|Presentasi dan debat'
  },
  Informatika: {
    'Kelas 10': 'Pencarian dan cek fakta|Privasi akun dan keamanan digital|Pengolahan data sederhana',
    'Kelas 11': 'Pencarian dan pengurutan|Fungsi dan program modular|Jaringan dan pertukaran data|Visualisasi data',
    'Kelas 12': 'Membandingkan solusi algoritmik|Dampak sosial teknologi|Proyek komputasi|Pengayaan: basis data sederhana'
  },
  Ekonomi: {
    'Kelas 10': 'Risiko produk keuangan|Anggaran dan laporan keuangan pribadi',
    'Kelas 11': 'Pendapatan nasional|Pertumbuhan dan pembangunan|Ketenagakerjaan|Uang dan inflasi',
    'Kelas 12': 'APBN, APBD, dan pajak|Perdagangan internasional|Persamaan dasar akuntansi|Siklus akuntansi sederhana'
  },
  'Matematika Wajib': {
    'Kelas 10': 'Persamaan dan pertidaksamaan|Fungsi kuadrat dan eksponensial|Statistika dan peluang dasar',
    'Kelas 11': 'Matriks untuk penyajian data|Komposisi dan invers fungsi|Transformasi fungsi|Lingkaran',
    'Kelas 12': 'Asosiasi dan regresi linear|Aturan pencacahan|Peluang bersyarat|Kejadian independen'
  },
  'Matematika Tingkat Lanjut': {
    'Kelas 11': 'Fungsi rasional|Fungsi akar|Fungsi logaritma|Fungsi potongan'
  },
  Biologi: {
    'Kelas 10': 'Perubahan lingkungan|Konservasi',
    'Kelas 11': 'Transport membran|Pembelahan sel|Sistem organ manusia|Pertumbuhan dan perkembangan',
    'Kelas 12': 'DNA dan ekspresi gen|Pewarisan sifat|Evolusi|Prinsip dan aplikasi bioteknologi'
  },
  Fisika: {
    'Kelas 10': 'Membaca grafik hasil pengukuran',
    'Kelas 11': 'Usaha dan energi|Momentum dan impuls|Rotasi|Fluida|Suhu dan kalor',
    'Kelas 12': 'Bunyi dan optik|Listrik dan magnet|Induksi elektromagnetik|Fisika modern'
  },
  Kimia: {
    'Kelas 10': 'Hukum dasar kimia|Kimia hijau',
    'Kelas 11': 'Sistem periodik unsur|Termokimia|Laju reaksi|Kesetimbangan',
    'Kelas 12': 'Larutan penyangga|Kelarutan|Redoks dan elektrokimia|Senyawa karbon|Polimer'
  }
};
const roadmapTopics = Object.entries(pendingTopics).flatMap(([subject, levels]) =>
  Object.entries(levels).flatMap(([level, titles]) =>
    titles.split('|').map(title => ({subject, level, title, pending:true}))
  )
);
