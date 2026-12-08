const lessons = [
  {id:'mandarin', subject:'Mandarin', level:'Pemula', title:'Pinyin dan empat nada', goal:'Membedakan empat nada Mandarin pada satu suku kata.', material:['Pinyin menuliskan bunyi Mandarin dengan huruf Latin. Tanda di atas vokal menunjukkan perubahan tinggi suara.', 'Nada pertama datar tinggi (mā), kedua naik (má), ketiga rendah atau turun-naik saat diucapkan sendiri (mǎ), dan keempat turun tegas (mà).'], example:'妈 mā berarti ibu, 麻 má berarti rami, 马 mǎ berarti kuda, dan 骂 mà berarti memarahi. Bunyi awalnya sama, tetapi nadanya membedakan makna.', audio:[['mā','妈'],['má','麻'],['mǎ','马'],['mà','骂']], lang:'zh-CN', quiz:[['Mana yang memakai nada kedua?',['mà','má','mā'],1,'Tanda aksen naik pada má menunjukkan nada kedua.'],['Kata mana yang berarti kuda?',['mǎ','mā','mà'],0,'马 dibaca mǎ, dengan nada ketiga.']]},
  {id:'inggris', subject:'Inggris', level:'Pemula', title:'Sapaan dan perkenalan diri', goal:'Menyapa, menyebut nama, dan merespons perkenalan.', material:['Gunakan “Hi” atau “Hello” untuk menyapa. Untuk memperkenalkan diri, ucapkan “I’m …” atau “My name is …”.','“Nice to meet you” dipakai saat pertama berkenalan. Balas dengan “Nice to meet you, too.”'], example:'A: “Hi, I’m Rani. What’s your name?” B: “I’m Dito. Nice to meet you!” A: “Nice to meet you, too!”', audio:[['Sapaan','Hi, I’m Rani. What’s your name?'],['Jawaban','I’m Dito. Nice to meet you!'],['Balasan','Nice to meet you, too!']], lang:'en-US', quiz:[['Bagaimana cara menyebut nama sendiri?',['I’m Rani.','How are you?','See you.'],0,'“I’m Rani” berarti “Saya Rani”.'],['Apa balasan yang cocok untuk “Nice to meet you”?',['Good night.','Nice to meet you, too.','My name is where.'],1,'“Too” berarti “juga”.']]},
  {id:'prancis', subject:'Prancis', level:'Pemula', title:'Sapaan dan perkenalan', goal:'Memilih sapaan yang sesuai dan menyebut nama dalam bahasa Prancis.', material:['“Bonjour” dipakai untuk menyapa dengan sopan dari pagi hingga sore; pada malam hari gunakan “Bonsoir”. “Salut” cocok untuk situasi santai, misalnya dengan teman.','Gunakan “Je m’appelle …” untuk menyebut nama. Huruf terakhir pada banyak kata tidak terdengar, jadi dengarkan contoh satu frasa utuh.'], example:'A: « Bonjour, je m’appelle Lina. » B: « Bonjour, je m’appelle Sami. Enchanté ! »', audio:[['Sapaan','Bonjour, je m’appelle Lina.'],['Jawaban','Bonjour, je m’appelle Sami. Enchanté !']], lang:'fr-FR', quiz:[['Sapaan yang aman saat bertemu guru pada siang hari?',['Salut','Bonjour','Au revoir'],1,'Bonjour cocok sebagai sapaan sopan.'],['Frasa mana yang memperkenalkan nama?',['Je m’appelle Lina.','Merci beaucoup.','Au revoir.'],0,'Je m’appelle berarti nama saya.']]},
  {id:'informatika', subject:'Informatika', level:'Kelas 10', title:'Berpikir komputasional', goal:'Memecah masalah dan menyusun langkah yang bisa diikuti.', material:['Dekomposisi berarti membagi masalah menjadi bagian kecil. Pengenalan pola mencari hal yang berulang, sedangkan abstraksi memilih informasi yang diperlukan.','Algoritma adalah urutan langkah yang jelas untuk mencapai hasil. Uji langkahnya dengan contoh lain untuk menemukan bagian yang belum lengkap.'], example:'Membuat jadwal piket: catat siswa dan hari, bagi siswa menjadi kelompok, pasangkan kelompok dengan hari, lalu periksa apakah setiap hari terisi.', quiz:[['Membagi tugas piket menjadi beberapa langkah termasuk apa?',['Dekomposisi','Enkripsi','Duplikasi'],0,'Dekomposisi memecah satu masalah menjadi bagian yang lebih kecil.'],['Apa gunanya menguji jadwal pada minggu dengan hari libur?',['Menghapus semua data','Memeriksa apakah langkah masih berfungsi','Mengubah nama kelompok'],1,'Kasus berbeda membantu menemukan langkah yang perlu disesuaikan.']]},
  {id:'ekonomi', subject:'Ekonomi', level:'Kelas 10', title:'Kelangkaan dan biaya peluang', goal:'Menentukan biaya peluang dari suatu pilihan.', material:['Kelangkaan muncul karena sumber daya seperti waktu dan uang terbatas, sementara ada banyak kebutuhan yang ingin dipenuhi.','Biaya peluang adalah nilai dari alternatif terbaik yang dilepas ketika kita memilih sesuatu.'], example:'Anda punya satu jam. Pilihan teratas setelah belajar untuk ujian adalah bekerja sambilan. Jika Anda memilih belajar, biaya peluangnya adalah manfaat dari satu jam bekerja yang Anda lepaskan.', quiz:[['Anda memilih membeli buku. Pilihan terbaik berikutnya adalah membeli alat tulis. Apa biaya peluangnya?',['Harga semua barang di toko','Manfaat alat tulis yang tidak jadi dibeli','Manfaat buku yang dibeli'],1,'Biaya peluang berasal dari alternatif terbaik yang dilepas.'],['Mana contoh sumber daya terbatas?',['Waktu untuk belajar','Daftar semua keinginan','Semua rencana yang mungkin'],0,'Waktu yang tersedia dalam satu hari terbatas.']]},
  {id:'matematika', subject:'Matematika Wajib', level:'Kelas 10', title:'Eksponen dan pola pertumbuhan', goal:'Menggunakan pangkat untuk menyatakan perkalian berulang.', material:['Untuk bilangan bulat positif n, aⁿ berarti a dikalikan dengan dirinya sendiri sebanyak n faktor. Contohnya 2³ = 2 × 2 × 2 = 8.','Saat mengalikan dua pangkat dengan basis sama, jumlahkan pangkatnya. Contohnya 2² × 2³ = 2⁵.'], example:'Jumlah kartu mulai dari 3 dan berlipat dua setiap putaran. Setelah empat putaran, jumlahnya 3 × 2⁴ = 48 kartu.', quiz:[['Berapa hasil 3³?',['9','27','81'],1,'3 × 3 × 3 = 27.'],['Bentuk sederhana dari 5² × 5³?',['5⁶','25⁵','5⁵'],2,'Basisnya sama, jadi jumlahkan pangkat 2 dan 3.']]},
  {id:'biologi', subject:'Biologi', level:'Kelas 10', title:'Keanekaragaman hayati', goal:'Membedakan keanekaragaman gen, spesies, dan ekosistem.', material:['Keanekaragaman gen terlihat dari perbedaan sifat di dalam satu spesies. Keanekaragaman spesies terlihat dari keragaman jenis makhluk hidup di suatu tempat.','Keanekaragaman ekosistem terlihat dari perbedaan komunitas makhluk hidup dan kondisi lingkungannya, misalnya antara hutan bakau dan padang rumput.'], example:'Padi dengan varietas berbeda menunjukkan keragaman gen. Padi, belalang, dan katak di sawah menunjukkan keragaman spesies.', quiz:[['Dua varietas padi merupakan contoh keragaman apa?',['Gen','Spesies','Ekosistem'],0,'Varietas dalam satu spesies memperlihatkan variasi genetik.'],['Hutan bakau dan padang rumput menggambarkan keragaman apa?',['Individu','Gen','Ekosistem'],2,'Keduanya memiliki komunitas dan kondisi lingkungan yang berbeda.']]},
  {id:'fisika', subject:'Fisika', level:'Kelas 10', title:'Pengukuran, satuan, dan ketelitian', goal:'Membaca skala dan menghitung panjang dari dua posisi.', material:['Hasil pengukuran memerlukan angka dan satuan. Pada penggaris dengan sepuluh pembagian per sentimeter, jarak antar garis kecil adalah 1 mm.','Jika benda tidak bermula di angka nol, hitung panjang dengan mengurangi posisi akhir dengan posisi awal.'], example:'Sebuah benda dimulai di 2,0 cm dan berakhir di 5,4 cm. Panjangnya 5,4 − 2,0 = 3,4 cm.', quiz:[['Benda terbentang dari 1,2 cm sampai 4,8 cm. Berapa panjangnya?',['4,8 cm','6,0 cm','3,6 cm'],2,'Panjang = posisi akhir − posisi awal = 3,6 cm.'],['Satu sentimeter dibagi menjadi sepuluh bagian. Berapa jarak tiap garis kecil?',['1 mm','10 mm','0,1 mm'],0,'Satu sentimeter sama dengan sepuluh milimeter.']]},
  {id:'kimia', subject:'Kimia', level:'Kelas 10', title:'Pengayaan: zat murni dan campuran', goal:'Membedakan zat murni dari campuran dan memilih cara pemisahan sederhana.', material:['Zat murni memiliki komposisi tetap, contohnya air murni. Campuran tersusun dari lebih dari satu zat dan komposisinya dapat berubah.','Penyaringan menahan partikel padat yang tidak larut. Penguapan pelarut dapat membantu memperoleh kembali zat terlarut yang tertinggal.'], example:'Campuran pasir dan air bisa disaring. Untuk mengambil garam dari larutan garam, air dapat diuapkan sehingga garam tertinggal.', quiz:[['Bagaimana memisahkan pasir dari air?',['Penyaringan','Pembekuan garam','Penambahan gula'],0,'Pasir tidak larut dan tertahan oleh penyaring.'],['Mengapa air garam termasuk campuran?',['Karena selalu berwarna','Karena kadar garamnya bisa berbeda','Karena hanya berisi satu zat'],1,'Perbandingan garam dan air dapat berubah.']]}
];

lessons.push(
  {
    id:'mandarin-sapaan', subject:'Mandarin', level:'Pemula', title:'Sapaan dan perkenalan',
    goal:'Menyapa dan bertanya nama dalam percakapan singkat.',
    material:['你好 (nǐ hǎo) berarti halo. Saat diucapkan bersama, nada ketiga pada nǐ berubah menjadi nada naik, meski pinyin bakunya tetap ditulis nǐ hǎo.', '我叫 (wǒ jiào) berarti nama saya. Untuk bertanya nama, gunakan 你叫什么名字？(Nǐ jiào shénme míngzi?)'],
    example:'A: 你好！我叫丽娜。Halo! Nama saya Lina. B: 你好！我叫安迪。Halo! Nama saya Andi.',
    steps:['Sapa lawan bicara dengan nǐ hǎo.', 'Sebut nama dengan wǒ jiào diikuti nama Anda.', 'Tanya balik dengan nǐ jiào shénme míngzi?'],
    pitfall:'Untuk menyebut nama, gunakan wǒ jiào, bukan nǐ jiào. Wǒ merujuk pada diri sendiri, sedangkan nǐ merujuk pada lawan bicara.',
    audio:[['nǐ hǎo · halo','你好！'],['wǒ jiào Lìnà · nama saya Lina','我叫丽娜。'],['nǐ jiào shénme míngzi · siapa namamu?','你叫什么名字？']], lang:'zh-CN',
    practice:['Bagaimana mengatakan “Nama saya Lina”?',['我叫丽娜。','你叫什么名字？'],['Tepat. Wǒ jiào diikuti nama.','Itu pertanyaan tentang nama lawan bicara.'],0],
    quiz:[['Apa arti 你好?',['Halo','Nama saya','Terima kasih'],0,'Nǐ hǎo digunakan untuk menyapa.'],['Frasa mana yang menanyakan nama?',['你好！','我叫丽娜。','你叫什么名字？'],2,'Frasa ini berarti “Siapa namamu?”']]
  },
  {
    id:'inggris-keluarga', subject:'Inggris', level:'Pemula', title:'Keluarga dan deskripsi orang',
    goal:'Memperkenalkan anggota keluarga dan mendeskripsikannya dalam dua kalimat.',
    material:['Gunakan “This is my …” untuk memperkenalkan seseorang. Contoh: “This is my sister” berarti “Ini saudara perempuan saya”.', 'Gunakan “She is” atau “He is” sebelum kata sifat. Contoh: “She is kind” berarti “Dia baik hati”.'],
    example:'This is my sister, Maya. She is kind. (Ini saudara perempuan saya, Maya. Dia baik hati.)',
    steps:['Pilih kata keluarga, misalnya sister atau brother.', 'Sebutkan orangnya dengan “This is my sister, Maya.”', 'Tambahkan satu sifat. Misalnya, “She is kind.”'],
    pitfall:'Dalam deskripsi ini, is tetap diperlukan. Tulis “She is kind”, bukan “She kind”.',
    audio:[['Perkenalan','This is my sister, Maya.'],['Deskripsi','She is kind.'],['Contoh lain','This is my brother, Leo. He is friendly.']], lang:'en-US',
    practice:['Bagaimana mengatakan “Dia ramah” tentang Leo?',['He friendly.','He is friendly.'],['Tambahkan is di antara he dan friendly.','Tepat. He is diikuti kata sifat friendly.'],1],
    quiz:[['Apa arti “my brother”?',['Saudara laki-laki saya','Teman saya','Saudara perempuan saya'],0,'Brother berarti saudara laki-laki.'],['Mana kalimat yang lengkap?',['She kind.','She is kind.','Is she kind.'],1,'Pernyataan ini memakai urutan she + is + kind.']]
  },
  {
    id:'prancis-angka', subject:'Prancis', level:'Pemula', title:'Angka, waktu, dan tanggal',
    goal:'Menyebut satu jam sederhana dan satu tanggal dalam bahasa Prancis.',
    material:['Mulai dari angka 1–5: un, deux, trois, quatre, cinq. Saat menyebut satu jam, bentuknya une heure. Untuk jam dua atau lebih, gunakan heures sesuai jumlahnya.', 'Untuk tanggal, sebut angka lalu bulan, misalnya le trois mai (3 Mei). Khusus tanggal satu, gunakan le premier, misalnya le premier mai.'],
    example:'Il est trois heures. (Sekarang pukul tiga.) Aujourd’hui, c’est le trois mai. (Hari ini tanggal 3 Mei.)',
    steps:['Untuk jam, mulai dengan “Il est”.', 'Tambahkan “trois heures” untuk pukul tiga.', 'Untuk tanggal 3 Mei, ucapkan “le trois mai”. Ganti trois dengan premier jika tanggalnya 1 Mei.'],
    pitfall:'Gunakan une heure untuk pukul satu. Untuk tanggal satu, gunakan premier, misalnya le premier mai.',
    audio:[['Pukul satu','Il est une heure.'],['Pukul tiga','Il est trois heures.'],['Tanggal 1 Mei','Le premier mai.'],['Tanggal 3 Mei','Le trois mai.']], lang:'fr-FR',
    practice:['Bagaimana menyebut tanggal 1 Mei?',['Le un mai.','Le premier mai.'],['Gunakan premier khusus untuk tanggal satu.','Tepat. Le premier mai berarti tanggal 1 Mei.'],1],
    quiz:[['Apa arti “Il est trois heures”?',['Pukul satu','Pukul tiga','Tanggal tiga'],1,'Trois heures menyebut jam tiga.'],['Mana bentuk yang tepat untuk pukul satu?',['Il est une heure.','Il est un heure.','Il est le premier.'],0,'Une dipakai karena heure bergender feminin.']]
  }
);

lessons.push(
  {
    id:'matematika-barisan', subject:'Matematika Wajib', level:'Kelas 11', title:'Barisan dan deret',
    goal:'Membedakan suku barisan dari jumlah suku dan mengenali dua pola dasar.',
    material:['Barisan adalah urutan bilangan. Barisan aritmetika memiliki beda tetap, seperti 4, 7, 10. Barisan geometri memiliki rasio tetap, seperti 4, 8, 16.', 'Deret adalah penjumlahan suku-suku barisan. Misalnya, jumlah tiga suku pertama barisan 4, 7, 10 adalah 4 + 7 + 10 = 21.'],
    example:'Tabungan mingguan berturut-turut Rp4.000, Rp7.000, dan Rp10.000. Jika polanya berlanjut, setoran minggu keempat Rp13.000 dan total empat minggu Rp34.000.',
    steps:['Bandingkan dua setoran berturutan. Selisihnya selalu Rp3.000.', 'Tambahkan Rp3.000 ke setoran ketiga untuk menemukan setoran minggu keempat.', 'Jumlahkan keempat setoran: 4.000 + 7.000 + 10.000 + 13.000 = 34.000.'],
    pitfall:'Setoran minggu keempat dan total sampai minggu keempat menjawab dua pertanyaan berbeda. Perhatikan apakah soal meminta “suku” atau “jumlah”.',
    practice:['Pada barisan 3, 6, 12, berapa suku berikutnya?',['15','24'],['Coba periksa rasio dua suku berturut-turut. Selisihnya tidak tetap.','Tepat. Setiap suku dikalikan 2.'],1],
    quiz:[['Apa beda pada barisan 8, 13, 18?',['3','5','8'],1,'13 − 8 dan 18 − 13 sama-sama 5.'],['Berapa jumlah tiga suku pertama barisan 2, 4, 8?',['8','12','14'],2,'Jumlah ketiganya adalah 2 + 4 + 8 = 14.']]
  },
  {
    id:'fisika-energi', subject:'Fisika', level:'Kelas 10', title:'Energi dan perubahannya',
    goal:'Menelusuri perubahan energi dalam contoh sehari-hari.',
    material:['Benda yang bergerak memiliki energi kinetik. Benda yang berada lebih tinggi memiliki energi potensial gravitasi relatif terhadap acuan yang dipilih.', 'Energi dapat berpindah atau berubah bentuk. Gesekan dapat mengalihkan sebagian energi mekanik menjadi energi termal.'],
    example:'Sebuah bola menggelinding menuruni bidang miring. Saat turun, sebagian energi potensial gravitasinya berubah menjadi energi kinetik.',
    steps:['Bandingkan posisi awal bola di atas dengan posisi akhirnya di bawah.', 'Saat bola turun, energi potensial gravitasi berkurang. Jika lajunya meningkat, energi kinetiknya bertambah.', 'Pada permukaan kasar, sebagian energi juga berpindah menjadi energi termal karena gesekan.'],
    pitfall:'Ketika bola melambat karena gesekan, energi kinetiknya berkurang. Perubahan itu bisa dijelaskan dengan menelusuri perpindahan energi ke lingkungan.',
    practice:['Apa perubahan utama pada bola yang jatuh, jika hambatan udara diabaikan?',['Potensial gravitasi menjadi kinetik','Kinetik menjadi potensial gravitasi'],['Tepat. Posisi makin rendah dan laju bertambah.','Perhatikan arah geraknya: ketinggian turun, sedangkan lajunya bertambah.'],0],
    quiz:[['Apa bentuk energi yang berkaitan langsung dengan gerak?',['Kinetik','Kimia','Potensial gravitasi'],0,'Energi kinetik berkaitan dengan gerak.'],['Saat benda bergesekan dengan lantai, energi mekanik bisa berubah menjadi apa?',['Energi termal','Massa benda','Jarak tempuh'],0,'Gesekan dapat membuat benda dan lantai sedikit menghangat.']]
  },
  {
    id:'kimia-perubahan', subject:'Kimia', level:'Kelas 10', title:'Pengayaan: perubahan fisika dan kimia',
    goal:'Membedakan perubahan wujud dari perubahan yang menghasilkan zat baru.',
    material:['Perubahan fisika mengubah bentuk, ukuran, atau wujud tanpa mengubah identitas zat. Es mencair menjadi air cair, tetapi keduanya tetap H₂O.', 'Pada perubahan kimia, satu atau lebih zat baru terbentuk. Contohnya, besi dapat bereaksi dengan oksigen dan air sehingga terbentuk karat.'],
    example:'Es mencair di gelas dan besi berkarat di pagar. Es mengalami perubahan wujud, sementara pada besi terbentuk zat baru.',
    steps:['Kenali zat sebelum berubah. Untuk contoh pertama, zatnya adalah air dalam wujud padat.', 'Bandingkan dengan hasilnya. Air cair masih memiliki identitas kimia yang sama.', 'Pada besi berkarat, hasilnya mengandung senyawa besi yang berbeda dari besi awal. Ini menunjukkan perubahan kimia.'],
    pitfall:'Gelembung saja belum cukup untuk menyimpulkan terjadi reaksi. Gelembung pada air mendidih terutama berasal dari air yang berubah wujud menjadi uap.',
    practice:['Air mendidih dan berubah menjadi uap. Apa jenis perubahannya?',['Fisika','Kimia'],['Tepat. Wujud berubah, tetapi zatnya tetap air.','Periksa apakah terbentuk zat baru. Uapnya masih air.'],0],
    quiz:[['Mana contoh perubahan kimia?',['Es mencair','Kertas dipotong','Besi berkarat'],2,'Karat mengandung senyawa yang berbeda dari besi awal.'],['Apa dasar utama membedakan kedua perubahan?',['Ukuran benda','Terbentuk atau tidaknya zat baru','Cepat atau lambatnya proses'],1,'Pembentukan zat baru adalah pembeda utama dalam contoh ini.']]
  }
);

lessons.push(
  {
    id:'informatika-algoritma', subject:'Informatika', level:'Kelas 10', title:'Algoritma dan diagram alir',
    goal:'Menyusun dan menguji algoritma dengan satu percabangan.',
    material:['Algoritma menjabarkan langkah untuk mencapai hasil. Diagram alir menggambarkan langkah dan arah perpindahannya.', 'Gunakan belah ketupat untuk pertanyaan yang menentukan cabang. Beri setiap keluaran label seperti “Ya” atau “Tidak”.'],
    example:'Periksa suhu. Jika suhu ≥ 30 °C, tampilkan “Panas”. Jika tidak, tampilkan “Di bawah 30 °C”.',
    steps:['Tentukan masukan: suhu dalam derajat Celsius.', 'Tulis kondisi suhu ≥ 30 °C, lalu tentukan keluaran bagi tiap cabang.', 'Uji suhu 29, 30, dan 31 °C. Nilai tepat di batas membantu mengecek tanda perbandingan.'],
    pitfall:'Jika batas 30 harus termasuk cabang “Ya”, tanda > akan memberi hasil yang keliru saat nilainya tepat 30. Gunakan ≥.',
    practice:['Jika kondisi suhu ≥ 30 °C dan masukan 30 °C, cabang mana yang dipilih?',['Ya','Tidak'],['Tepat. Tanda ≥ mencakup nilai sama dengan batas.','Periksa bagian “sama dengan” pada tanda ≥.'],0],
    quiz:[['Simbol apa yang biasa digunakan untuk keputusan?',['Belah ketupat','Garis tanpa panah','Lingkaran kosong'],0,'Belah ketupat menunjukkan percabangan.'],['Nilai uji mana yang membedakan > 30 dari ≥ 30?',['29','30','31'],1,'Kedua kondisi berbeda tepat di batas, yaitu 30.']]
  },
  {
    id:'ekonomi-prioritas', subject:'Ekonomi', level:'Kelas 10', title:'Kebutuhan dan skala prioritas',
    goal:'Menyusun prioritas belanja dengan anggaran terbatas.',
    material:['Skala prioritas adalah urutan pilihan berdasarkan kebutuhan dan situasi. Pertimbangkan tenggat, akibat jika ditunda, dan biaya.', 'Urutan dapat berubah jika keadaan berubah. Ongkos pulang hari ini bisa lebih mendesak daripada barang yang baru diperlukan bulan depan.'],
    example:'Anggaran Rp30.000. Ongkos pulang Rp15.000, biaya cetak tugas untuk besok Rp10.000, dan camilan Rp12.000.',
    steps:['Catat harga dan tenggat setiap kebutuhan.', 'Dahulukan ongkos pulang dan cetak tugas karena perlu segera. Totalnya Rp25.000.', 'Sisa Rp5.000. Tunda camilan atau pilih opsi yang sesuai dengan sisa anggaran.'],
    pitfall:'Harga murah saja tidak menentukan prioritas. Pertimbangkan akibat bila pilihan itu ditunda.',
    practice:['Dengan anggaran Rp30.000, pilihan mana yang memenuhi dua kebutuhan mendesak?',['Ongkos dan cetak tugas','Ongkos dan camilan'],['Tepat. Total Rp25.000 dan ongkos serta tugas terpenuhi.','Totalnya memang masih cukup, tetapi tugas besok belum tercetak.'],0],
    quiz:[['Berapa sisa setelah membayar ongkos dan cetak?',['Rp5.000','Rp10.000','Rp15.000'],0,'Rp30.000 − Rp15.000 − Rp10.000 = Rp5.000.'],['Kapan urutan prioritas bisa berubah?',['Jika tenggat berubah','Tidak pernah','Hanya jika harga semua barang sama'],0,'Perubahan tenggat dapat mengubah mana yang mendesak.']]
  },
  {
    id:'biologi-ekosistem', subject:'Biologi', level:'Kelas 10', title:'Ekosistem dan rantai makanan',
    goal:'Mengidentifikasi produsen dan konsumen, lalu membaca arah perpindahan energi.',
    material:['Ekosistem mencakup makhluk hidup dan lingkungan fisiknya. Cahaya dan air termasuk unsur tak hidup yang memengaruhi organisme.', 'Produsen seperti tumbuhan menggunakan cahaya untuk membuat bahan organik. Dalam rantai makanan, panah berjalan dari sumber makanan ke organisme yang memakannya.'],
    example:'Padi → belalang → katak. Padi adalah produsen, belalang konsumen pertama, dan katak konsumen berikutnya.',
    steps:['Mulai dari padi sebagai produsen.', 'Tarik panah dari padi ke belalang karena belalang memakan padi.', 'Tarik panah dari belalang ke katak karena katak memakan belalang.'],
    pitfall:'Pada rantai makanan, arah panah menunjukkan perpindahan energi dari makanan ke pemakannya. Karena itu panah berjalan dari belalang ke katak.',
    practice:['Katak memakan belalang. Bagaimana arah panahnya?',['Katak → belalang','Belalang → katak'],['Mulailah dari organisme yang dimakan.','Tepat. Energi berpindah dari belalang ke katak.'],1],
    quiz:[['Mana produsen dalam contoh sawah?',['Padi','Belalang','Katak'],0,'Padi membuat bahan organik melalui fotosintesis.'],['Mana unsur tak hidup dalam ekosistem sawah?',['Katak','Padi','Cahaya matahari'],2,'Cahaya adalah faktor fisik dalam ekosistem.']]
  }
);

lessons.push({
  id:'mandarin-jam', subject:'Mandarin', level:'Pemula', title:'Angka dan jam',
  goal:'Menanyakan waktu dan menyebut jam bulat atau lewat 30 menit dalam Mandarin.',
  material:['Angka 1–5 adalah 一 yī, 二 èr, 三 sān, 四 sì, dan 五 wǔ. Gunakan 点 diǎn setelah angka untuk menyebut jam.', 'Untuk pukul dua, lazimnya ucapkan 两点 liǎng diǎn. Tambahkan 半 bàn untuk lewat 30 menit, misalnya 三点半 sān diǎn bàn (pukul 3.30).'],
  example:'A: 现在几点？Xiànzài jǐ diǎn? (Sekarang pukul berapa?) B: 现在两点半。Xiànzài liǎng diǎn bàn. (Sekarang pukul 2.30.)',
  steps:['Tanyakan waktu dengan 现在几点？ Xiànzài berarti sekarang, dan jǐ diǎn menanyakan jam.', 'Untuk menjawab pukul 2.00, mulai dengan 两点 liǎng diǎn.', 'Jika jam menunjukkan 2.30, tambahkan 半 setelah 点 sehingga menjadi 两点半.'],
  pitfall:'三点半 berarti pukul 3.30. 半 di sini berarti setengah jam setelah pukul tiga.',
  audio:[['Xiànzài jǐ diǎn? · Sekarang pukul berapa?','现在几点？'],['Liǎng diǎn · Pukul dua','两点。'],['Liǎng diǎn bàn · Pukul 2.30','两点半。'],['Sān diǎn bàn · Pukul 3.30','三点半。']], lang:'zh-CN',
  practice:['Jam menunjukkan 3.30. Apa yang Anda ucapkan?',['三点','三点半'],['三点 berarti pukul tiga tepat. Tambahkan 半 untuk lewat setengah jam.','Tepat. 三点半 berarti pukul tiga lewat 30 menit.'],1],
  quiz:[['Apa arti 现在几点？',['Siapa namamu?','Sekarang pukul berapa?','Sekarang tanggal berapa?'],1,'现在 berarti sekarang dan 几点 menanyakan jam.'],['Mana ungkapan yang lazim untuk pukul 2.00?',['两点','三点','两点半'],0,'两点 berarti pukul dua tepat.']]
});

const workedExamples = {
  mandarin: {
    steps: ['Ucapkan mā dengan suara tinggi dan rata. Gunakan sebagai pembanding.', 'Coba má. Mulai lebih rendah, lalu naikkan suara. Bandingkan dengan mà, yang dimulai tinggi lalu jatuh cepat.', 'Ucapkan mǎ sendirian. Turunkan suara sampai rendah, lalu naikkan sedikit. Dengarkan ulang keempat contoh sambil melihat tanda nadanya.'],
    pitfall: 'Nada berkaitan dengan tinggi suara. Mengucapkan má lebih keras sambil menjaga suara tetap rata belum menghasilkan nada kedua.'
  },
  inggris: {
    steps: ['Mulai dengan “Hi” (Hai).', 'Sebut nama dengan “I’m Rani” (Saya Rani). Jika ingin menanyakan nama lawan bicara, tambahkan “What’s your name?” (Siapa namamu?).', 'Tutup dengan “Nice to meet you” (Senang berkenalan). Jika frasa itu diucapkan lebih dulu oleh lawan bicara, jawab “Nice to meet you, too.”'],
    pitfall: '“How are you?” menanyakan kabar. Untuk menanyakan nama, gunakan “What’s your name?”'
  },
  prancis: {
    steps: ['Saat menyapa guru pada siang hari, pilih “Bonjour”.', 'Tambahkan “je m’appelle” (nama saya) diikuti nama Anda. Dengarkan frasa itu sebagai satu kesatuan.', 'Jika orang lain menyebut namanya, balas dengan “Enchanté !” (Senang berkenalan). Penutur perempuan menulis “Enchantée”; pengucapannya sama.'],
    pitfall: '“Au revoir” dipakai saat berpisah. Untuk membuka percakapan dengan sopan, pakai “Bonjour”.'
  },
  informatika: {
    steps: ['Pecah tugas menjadi tiga bagian: membentuk kelompok, membagi hari, dan memeriksa jadwal.', 'Ambil data yang diperlukan, yaitu daftar siswa dan hari sekolah. Jika ada 15 siswa dan 5 hari, buat 5 kelompok berisi 3 siswa.', 'Pasangkan satu kelompok dengan satu hari. Periksa apakah semua siswa mendapat giliran dan setiap hari sekolah terisi. Uji lagi jika Jumat libur.'],
    pitfall: 'Langkah “bagi jadwal dengan adil” masih terlalu umum. Tentukan apa yang dihitung, misalnya jumlah anggota setiap kelompok dan jumlah giliran.'
  },
  ekonomi: {
    steps: ['Tentukan sumber daya yang terbatas. Dalam contoh ini, Anda hanya punya satu jam.', 'Urutkan pilihan berdasarkan manfaatnya bagi Anda: belajar untuk ujian, bekerja sambilan, lalu menonton.', 'Jika memilih belajar, identifikasi pilihan terbaik yang dilepas, yaitu bekerja sambilan. Manfaat dari satu jam kerja itulah biaya peluangnya.'],
    pitfall: 'Jangan menjumlahkan manfaat bekerja dan menonton. Biaya peluang dihitung dari satu alternatif terbaik yang dilepas.'
  },
  matematika: {
    steps: ['Catat jumlah awal: 3 kartu pada putaran ke-0.', 'Setiap putaran mengalikan jumlah kartu dengan 2. Urutannya menjadi 3 → 6 → 12 → 24 → 48.', 'Empat putaran berarti empat faktor 2. Tulis 3 × 2⁴ = 3 × 16 = 48.'],
    pitfall: '2⁴ berarti 2 × 2 × 2 × 2. Jika Anda menghitung 2 × 4, faktor 2 hanya digunakan sekali.'
  },
  biologi: {
    steps: ['Amati dua varietas padi dari spesies yang sama. Perbedaan sifat dalam satu spesies menunjukkan keanekaragaman gen.', 'Perhatikan padi, belalang, dan katak di satu sawah. Karena yang dibandingkan adalah beberapa spesies, ini contoh keanekaragaman spesies.', 'Bandingkan sawah dengan hutan bakau. Perhatikan jenis makhluk hidup serta kondisi seperti jenis air. Perbedaan komunitas dan lingkungan menunjukkan keanekaragaman ekosistem.'],
    pitfall: 'Dua nama varietas belum tentu berarti dua spesies. Periksa dulu apakah organisme yang dibandingkan berasal dari spesies yang sama.'
  },
  fisika: {
    steps: ['Baca ujung kiri pita pada gambar: 2,0 cm. Lihat skala dari arah tegak lurus agar posisi ujung lebih mudah dibaca.', 'Baca ujung kanan: 5,4 cm. Empat garis kecil setelah angka 5 berarti tambahan 4 mm atau 0,4 cm.', 'Kurangi posisi akhir dengan posisi awal: 5,4 cm − 2,0 cm = 3,4 cm.'],
    pitfall: 'Angka 5,4 cm menunjukkan posisi ujung kanan pada penggaris. Untuk mendapatkan panjang pita, kurangi dengan posisi ujung kiri.'
  },
  kimia: {
    steps: ['Periksa keadaan bahan. Pasir tampak sebagai partikel padat, sedangkan garam yang sudah larut tersebar dalam air.', 'Saring campuran pasir dan air. Pasir tertahan sebagai residu, sementara cairan yang lolos disebut filtrat.', 'Untuk larutan garam, penyaring biasa membiarkan air dan garam terlarut lolos. Jika tujuannya mengambil garam, uapkan air hingga garam tertinggal.'],
    pitfall: 'Larutan yang terlihat jernih masih bisa berupa campuran. Air garam tetap memuat air dan garam meski keduanya tidak terlihat terpisah.'
  }
};

const practicePrompts = {
  mandarin: ['Bayangkan suara Anda sedang naik. Mana yang cocok?', ['má', 'mà'], ['Tepat. Nada kedua naik dari pertengahan ke atas. Coba tirukan má.', 'Mà terdengar menurun dengan cepat. Coba pilih tanda yang miring ke atas.'], 0],
  inggris: ['Teman baru berkata, “Nice to meet you!” Apa balasan Anda?', ['How are you?', 'Nice to meet you, too!'], ['Itu pertanyaan tentang kabar. Coba balas sapaan perkenalan dengan ungkapan yang sama.', 'Tepat. “Too” berarti “juga”, jadi Anda membalas bahwa Anda juga senang berkenalan.'], 1],
  prancis: ['Anda bertemu guru untuk pertama kali pada siang hari. Apa yang Anda ucapkan?', ['Bonjour, je m’appelle Lina.', 'Au revoir, je m’appelle Lina.'], ['Tepat. “Bonjour” menyapa dengan sopan. Setelahnya Anda bisa menyebut nama.', '“Au revoir” dipakai untuk berpamitan. Coba gunakan sapaan pembuka.'], 0],
  informatika: ['Ada 12 siswa dan 4 hari piket. Bagaimana membagi kelompok sama besar?', ['Buat 3 kelompok berisi 4 siswa', 'Buat 4 kelompok berisi 3 siswa'], ['Ada satu hari yang tidak kebagian kelompok. Mulailah dari jumlah hari.', 'Tepat. Satu kelompok per hari, masing-masing 12 ÷ 4 = 3 siswa.'], 1],
  ekonomi: ['Anda memilih belajar. Alternatif terbaiknya bekerja satu jam dengan upah Rp25.000, lalu menonton. Apa biaya peluangnya?', ['Upah Rp25.000 yang dilepas', 'Upah ditambah nilai waktu menonton'], ['Tepat. Bekerja adalah alternatif terbaik yang Anda lepaskan.', 'Waktu menonton juga dilepas, tetapi biaya peluang hanya menghitung alternatif terbaik.'], 0],
  matematika: ['Anda mulai dengan 5 kartu dan jumlahnya berlipat dua setiap putaran. Berapa setelah tiga putaran?', ['30 kartu', '40 kartu'], ['Coba kalikan 5 dengan 2 pada setiap putaran. Jumlahnya tidak bertambah dengan kelipatan tetap.', 'Tepat. Urutannya 5 → 10 → 20 → 40, atau 5 × 2³.'], 1],
  biologi: ['Dua varietas mangga berasal dari spesies yang sama. Apa yang sedang Anda bandingkan?', ['Keanekaragaman gen', 'Keanekaragaman spesies'], ['Tepat. Variasi sifat terjadi di dalam satu spesies.', 'Keanekaragaman spesies membandingkan spesies berbeda. Dalam contoh ini spesiesnya sama.'], 0],
  fisika: ['Ujung kiri benda ada di 3,0 cm dan ujung kanan di 7,5 cm. Berapa panjang benda?', ['7,5 cm', '4,5 cm'], ['7,5 cm adalah posisi ujung kanan. Kurangi dengan posisi awal benda.', 'Tepat. Panjang = 7,5 cm − 3,0 cm = 4,5 cm.'], 1],
  kimia: ['Anda ingin mengambil garam yang sudah larut dalam air. Mana yang dipilih?', ['Penguapan', 'Penyaringan'], ['Tepat. Air menguap dan garam tertinggal.', 'Garam terlarut ikut melewati penyaring biasa. Pilih cara yang menghilangkan airnya.'], 0]
};

for (const lesson of lessons) {
  if (workedExamples[lesson.id]) Object.assign(lesson, workedExamples[lesson.id]);
  if (practicePrompts[lesson.id]) lesson.practice = practicePrompts[lesson.id];
}
