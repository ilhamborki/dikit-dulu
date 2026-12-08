'use strict';

const plannedModules = [];

addTopic('Mandarin','Pemula','mandarin-tanggal','Menyebut tanggal',
  'Membaca tanggal dengan urutan bulan lalu hari.',
  'Dalam tanggal Mandarin, 月 (yuè) mengikuti nomor bulan dan 日 (rì) mengikuti nomor hari. Dalam percakapan, 号 (hào) lazim menggantikan 日.',
  '五月十二日 (wǔ yuè shí’èr rì) berarti 12 Mei. Bentuk percakapannya 五月十二号.',
  ['Mei adalah bulan kelima, jadi mulai dengan 五月.','Dua belas adalah 十二.','Gabungkan 五月 dan 十二日 untuk menulis 12 Mei.'],
  '五月十二日 menyebut bulan terlebih dahulu. Jangan membaca 五月 sebagai tanggal lima.',
  ['Bagaimana menulis 3 April?',['四月三日','三月四日'],['Tepat. 四月 adalah April dan 三日 adalah tanggal tiga.','Urutan itu berarti 4 Maret.'],0],
  [['Apa arti 六月?',['Juni','Tanggal enam'],0,'月 menandai bulan.'],['Apa bentuk lisan yang lazim untuk tanggal 12?',['十二号','十二点'],0,'号 menandai tanggal, sedangkan 点 menandai jam.']],
  'zh-CN',[['12 Mei','五月十二号'],['3 April','四月三号']]);

addTopic('Inggris','Pemula','inggris-jadwal','Waktu dan jadwal',
  'Menanyakan jam mulai dan memilih at atau on untuk jadwal.',
  'Gunakan at sebelum jam dan on sebelum hari. Tanyakan jam mulai dengan “What time does … start?”',
  'The class starts at nine on Monday. Kelas mulai pukul sembilan pada hari Senin.',
  ['Tanyakan jam mulai dengan “What time does the class start?”','Jawab “It starts at nine.”','Tambahkan “on Monday” jika harinya perlu disebutkan.'],
  'At dipakai untuk jam tertentu dan on untuk hari. Contoh: at nine on Monday.',
  ['Mana yang tepat?',['At nine on Monday','On nine at Monday'],['Tepat. At untuk jam, on untuk hari.','Tukar posisi at dan on.'],0],
  [['Cara menanyakan jam mulai kelas?',['What time does the class start?','Where is the class?'],0,'What time menanyakan jam.'],['Mana yang tepat untuk hari Jumat?',['At Friday','On Friday'],1,'On digunakan sebelum nama hari.']],
  'en-US',[['Pertanyaan','What time does the class start?'],['Jawaban','The class starts at nine on Monday.']]);

addTopic('Prancis','Pemula','prancis-etre-avoir','Être dan avoir',
  'Memakai être untuk identitas dan avoir untuk kepemilikan serta umur.',
  'Être berarti “adalah” atau “berada” sesuai konteks, sedangkan avoir berarti “memiliki”. Dalam bahasa Prancis, umur dinyatakan dengan avoir.',
  'Je suis élève. J’ai seize ans. (Saya seorang siswa. Umur saya 16 tahun.)',
  ['Untuk identitas, pakai je suis.','Untuk kepemilikan, pakai j’ai, misalnya j’ai un livre.','Untuk umur, pakai j’ai, angka, lalu ans.'],
  'Untuk umur, ucapkan j’ai seize ans. Bentuk je suis seize ans mengikuti pola yang tidak dipakai dalam bahasa Prancis.',
  ['Bagaimana mengatakan “Saya berumur 16 tahun”?',['Je suis seize ans.','J’ai seize ans.'],['Dalam bahasa Prancis, umur dinyatakan dengan avoir.','Tepat. J’ai diikuti angka dan ans.'],1],
  [['Mana yang memperkenalkan identitas?',['Je suis élève.','J’ai un livre.'],0,'Je suis menyatakan identitas di sini.'],['Apa arti “J’ai un livre”?',['Saya punya buku','Saya adalah buku'],0,'J’ai berarti saya punya.']],
  'fr-FR',[['Identitas','Je suis élève.'],['Umur','J’ai seize ans.'],['Kepemilikan','J’ai un livre.']]);

addTopic('Fisika','Kelas 11','fisika-newton','Hukum Newton',
  'Menghitung percepatan dari resultan gaya dan massa.',
  'Untuk massa tetap, hukum II Newton menyatakan bahwa resultan gaya searah dengan percepatan, dengan ΣF = ma. Jumlahkan gaya dengan memperhatikan arah.',
  'Kotak bermassa 2 kg ditarik 10 N ke kanan dan mengalami gaya gesek 4 N ke kiri. Percepatannya 3 m/s² ke kanan.',
  ['Tetapkan arah kanan sebagai positif.','Hitung resultan: 10 − 4 = 6 N.','Bagi resultan dengan massa: 6/2 = 3 m/s² ke kanan.'],
  'Percepatan ditentukan oleh resultan gaya. Pada contoh ini gunakan 6 N, bukan gaya tarik 10 N saja.',
  ['Gaya 8 N ke kanan dan 8 N ke kiri. Berapa percepatan?',['0 m/s²','16 m/s²'],['Tepat. Resultan gaya nol.','Kedua gaya bekerja berlawanan arah.'],0],
  [['Resultan 12 N pada massa 3 kg. Berapa percepatan?',['4 m/s²','36 m/s²'],0,'a = 12/3 = 4 m/s².'],['Jika resultan ke kiri, ke mana arah percepatan?',['Kiri','Selalu kanan'],0,'Arah percepatan mengikuti resultan.']]);

addTopic('Kimia','Kelas 11','kimia-ikatan','Ikatan dan bentuk molekul',
  'Memprediksi bentuk dasar dari kelompok elektron di sekitar atom pusat.',
  'Ikatan kovalen melibatkan pasangan elektron yang dibagi. Model VSEPR memperkirakan bentuk dengan melihat kelompok elektron di sekitar atom pusat. Ikatan rangkap dihitung sebagai satu kelompok.',
  'CO₂ memiliki dua kelompok ikatan di sekitar C tanpa pasangan bebas pada C. Bentuk molekulnya linear.',
  ['Pilih C sebagai atom pusat.','Hitung dua kelompok ikatan, satu untuk setiap O.','Tempatkan kedua kelompok saling berlawanan sehingga sudutnya 180°.'],
  'Pasangan elektron bebas memengaruhi bentuk. H₂O memiliki dua ikatan dan dua pasangan bebas pada O, sehingga bentuk molekulnya bengkok.',
  ['Apa bentuk CO₂?',['Linear','Bengkok'],['Tepat. Dua kelompok ikatan pada C saling berlawanan.','Pada C di CO₂ tidak ada pasangan bebas yang membuat bentuknya bengkok.'],0],
  [['Satu ikatan rangkap dihitung sebagai berapa kelompok?',['Satu','Dua'],0,'Dalam VSEPR, ikatan rangkap menempati satu arah.'],['Bentuk H₂O?',['Linear','Bengkok'],1,'Dua pasangan bebas ikut menentukan susunannya.']]);

addTopic('Kimia','Kelas 10','kimia-stoikiometri','Mol dan stoikiometri',
  'Mengubah massa menjadi mol dan memakai rasio koefisien.',
  'Jumlah mol n = massa dibagi massa molar. Koefisien persamaan setara memberikan rasio mol zat yang bereaksi atau terbentuk.',
  'Dalam CaCO₃ → CaO + CO₂, satu mol CaCO₃ menghasilkan satu mol CO₂ jika terurai sempurna. Dengan massa molar CaCO₃ sekitar 100 g/mol, 50 g menghasilkan sekitar 0,50 mol CO₂.',
  ['Periksa koefisien CaCO₃ dan CO₂, keduanya 1.','Ubah 50 g CaCO₃ menjadi 50/100 = 0,50 mol.','Pakai rasio 1:1 sehingga jumlah CO₂ adalah 0,50 mol.'],
  'Rasio koefisien berlaku untuk mol. Untuk berpindah dari gram ke gram, ubah ke mol terlebih dahulu.',
  ['Berapa mol CaCO₃ dalam 25 g jika massa molarnya 100 g/mol?',['0,25 mol','4 mol'],['Tepat. 25/100 = 0,25 mol.','Bagi massa dengan massa molar, bukan sebaliknya.'],0],
  [['Jika 0,20 mol CaCO₃ terurai sempurna, berapa mol CO₂ terbentuk?',['0,20 mol','0,40 mol'],0,'Rasionya 1:1.'],['Berapa massa 0,50 mol CO₂ jika massa molarnya 44 g/mol?',['22 g','44 g'],0,'Kalikan 0,50 × 44.']]);

addTopic('Mandarin','Pemula','mandarin-hanzi','Hanzi dasar dan urutan goresan',
  'Mengenali dan menulis contoh hanzi sederhana dalam urutan goresan yang tepat.',
  'Hanzi tersusun dari goresan. Dua pola umum ialah atas sebelum bawah seperti 三, dan horizontal sebelum vertikal pada 十. Aturan ini membantu, tetapi periksa urutan tiap karakter saat belajar.',
  '三 (sān, tiga) memiliki tiga goresan mendatar, ditulis dari atas ke bawah.',
  ['Tulis garis mendatar bagian atas dari kiri ke kanan.','Tulis garis mendatar bagian tengah.','Tulis garis mendatar bagian bawah dan bandingkan jarak antargaris.'],
  'Satu goresan adalah satu gerakan pena. Pada 三, pena diangkat di antara tiga garis.',
  ['Pada 十, goresan mana yang dibuat dulu?',['Garis mendatar','Garis tegak'],['Tepat. Goresan mendatar dibuat sebelum garis tegak.','Untuk 十, mulai dengan garis mendatar.'],0],
  [['Apa arti 三?',['Dua','Tiga'],1,'三 dibaca sān dan berarti tiga.'],['Berapa goresan pada 十?',['Dua','Empat'],0,'Satu garis mendatar dan satu garis tegak.']],
  'zh-CN',[['yī · satu','一'],['sān · tiga','三'],['shí · sepuluh','十']]);

addTopic('Inggris','Pemula','inggris-rutinitas','Rutinitas dan simple present',
  'Menceritakan rutinitas sendiri dan rutinitas orang lain.',
  'Simple present dipakai untuk kebiasaan. Gunakan kata kerja dasar setelah I, you, we, atau they. Dalam pernyataan, he, she, atau it biasanya memakai akhiran -s atau -es.',
  'I study every morning. Maya studies every evening.',
  ['Tentukan subjeknya: I atau Maya.','Pilih study untuk I dan studies untuk Maya.','Tambahkan penanda kebiasaan seperti every morning.'],
  'Setelah does dalam pertanyaan atau doesn’t dalam kalimat negatif, gunakan bentuk dasar: Does Maya study?',
  ['Mana yang benar untuk rutinitas Maya?',['Maya study every day.','Maya studies every day.'],['Untuk subjek Maya, ubah study menjadi studies.','Tepat. Maya bisa diganti dengan she.'],1],
  [['Mana pertanyaan yang benar?',['Does Maya studies?','Does Maya study?'],1,'Setelah does, gunakan study.'],['Apa arti every evening?',['Setiap sore','Kemarin sore'],0,'Every menyatakan kegiatan berulang.']],
  'en-US',[['Rutinitas saya','I study every morning.'],['Rutinitas Maya','Maya studies every evening.']]);

addTopic('Prancis','Pemula','prancis-artikel','Artikel dan gender kata benda',
  'Memilih un, une, dan des pada kata benda yang baru diperkenalkan.',
  'Gunakan un untuk kata benda tunggal maskulin, une untuk kata benda tunggal feminin, dan des untuk bentuk jamak dalam contoh pengenalan benda.',
  'Un livre berarti sebuah buku. Une table berarti sebuah meja. Des livres berarti beberapa buku.',
  ['Pelajari kata benda bersama artikelnya, misalnya une table.','Periksa apakah benda tunggal atau jamak.','Untuk beberapa buku, ganti un dengan des dan tulis livres.'],
  'Gender gramatikal tidak selalu bisa ditebak dari arti atau akhiran kata. Hafalkan artikel bersama kata bendanya.',
  ['Mana frasa yang tepat untuk “sebuah meja”?',['Un table','Une table'],['Table feminin dalam bahasa Prancis.','Tepat. Pakai une untuk table.'],1],
  [['Mana bentuk untuk beberapa buku?',['Un livres','Des livres'],1,'Des menyertai bentuk jamak.'],['Mana artikel tak tentu tunggal untuk livre?',['Un','Une'],0,'Livre dalam arti buku bergender maskulin.']],
  'fr-FR',[['Sebuah buku','Un livre'],['Sebuah meja','Une table'],['Beberapa buku','Des livres']]);

addTopic('Informatika','Kelas 10','informatika-variabel','Variabel, kondisi, dan perulangan',
  'Menelusuri perubahan nilai variabel dalam perulangan sederhana.',
  'Variabel menyimpan nilai. Kondisi menentukan apakah sebuah langkah dilakukan. Perulangan menjalankan kembali langkah selama aturan yang ditentukan masih berlaku.',
  'Mulai total = 0. Untuk setiap angka 2, 4, dan 6, tambahkan angka itu ke total. Nilai akhir total adalah 12.',
  ['Inisialisasi total menjadi 0 satu kali sebelum perulangan.','Perbarui total berturut-turut menjadi 2, 6, dan 12.','Setelah semua angka diproses, tampilkan total.'],
  'Jika total dikembalikan ke nol di setiap putaran, hasil dari putaran sebelumnya akan hilang.',
  ['Mulai total = 0. Apa nilai setelah menambahkan 3 lalu 5?',['5','8'],['5 adalah nilai terakhir yang ditambahkan, bukan totalnya.','Tepat. Total berubah dari 0 ke 3 lalu 8.'],1],
  [['Kapan total diatur ke nol untuk contoh penjumlahan?',['Sebelum perulangan','Setiap putaran'],0,'Total perlu menyimpan akumulasi antarputaran.'],['Apa fungsi kondisi jika hanya ingin menjumlahkan angka genap?',['Memilih angka yang ditambah','Menentukan banyaknya huruf pada nama variabel'],0,'Uji apakah sisa pembagian angka dengan 2 adalah nol.']]);

addTopic('Ekonomi','Kelas 10','ekonomi-bank','Produk keuangan bank dan nonbank',
  'Membedakan fungsi tabungan bank dari fungsi perlindungan asuransi.',
  'Tabungan membantu menyimpan dana dan menjaga akses ke uang. Asuransi mengalihkan risiko tertentu berdasarkan kontrak dan ketentuannya. Bandingkan tujuan, biaya, akses, dan risiko sebelum memilih jenis produk.',
  'Seseorang ingin menyimpan dana untuk biaya transportasi bulan depan dan ingin perlindungan dari risiko kecelakaan. Dua tujuan itu membutuhkan fungsi keuangan yang berbeda.',
  ['Pisahkan tujuan menyimpan uang dari tujuan perlindungan.','Cocokkan kebutuhan dana yang mudah diakses dengan tabungan.','Untuk risiko kecelakaan, periksa manfaat, premi, dan pengecualian polis.'],
  'Premi asuransi adalah biaya untuk perlindungan sesuai polis. Jangan menganggap semua premi bisa ditarik seperti saldo tabungan.',
  ['Apa fungsi utama polis kecelakaan?',['Menyimpan uang bulanan','Melindungi dari risiko yang ditanggung polis'],['Fungsi itu lebih sesuai dengan tabungan.','Tepat. Perlindungan mengikuti syarat kontrak.'],1],
  [['Apa yang perlu diperiksa pada polis?',['Pengecualian dan manfaat','Warna logo saja'],0,'Pengecualian menjelaskan risiko yang tidak ditanggung.'],['Produk mana yang lebih sesuai untuk menyimpan ongkos bulan depan?',['Tabungan','Polis kecelakaan'],0,'Tujuannya akses dana dalam waktu dekat.']]);

addTopic('Matematika Wajib','Kelas 10','matematika-trigonometri','Trigonometri dasar',
  'Memilih perbandingan sinus, cosinus, atau tangen dalam segitiga siku-siku.',
  'Terhadap sudut lancip θ, sin θ = depan/miring, cos θ = samping/miring, dan tan θ = depan/samping.',
  'Tangga 5 m membentuk sudut terhadap tanah. Jika kaki tangga berjarak 3 m dari dinding dan ujungnya setinggi 4 m, sin sudut terhadap tanah adalah 4/5.',
  ['Tentukan sudut acuannya di kaki tangga.','Kenali 4 m sebagai sisi depan dan 5 m sebagai sisi miring.','Gunakan sin θ = 4/5.'],
  'Sisi depan dan samping bergantung pada sudut yang dipilih. Sisi miring selalu berhadapan dengan sudut siku-siku.',
  ['Dekat θ, sisi depan 3 dan samping 4. Berapa tan θ?',['3/4','4/3'],['Tepat. Tangen adalah depan dibagi samping.','4/3 membalik urutan pembaginya.'],0],
  [['Apa cos θ jika sisi samping 4 dan miring 5?',['4/5','3/5'],0,'Cosinus memakai sisi samping dan sisi miring.'],['Sisi mana yang selalu berada di depan sudut 90°?',['Sisi miring','Sisi samping θ'],0,'Hipotenusa berhadapan dengan sudut siku-siku.']]);

addTopic('Matematika Tingkat Lanjut','Kelas 12','mtl-elips','Lingkaran, elips, dan garis singgung',
  'Membaca pusat dan ukuran dari persamaan baku, lalu menentukan garis singgung dasar.',
  'Lingkaran berjari-jari r berpusat di (h,k) memenuhi (x−h)² + (y−k)² = r². Pada elips, kedua suku kuadrat dibagi oleh kuadrat setengah sumbu masing-masing.',
  'Elips x²/9 + y²/4 = 1 memiliki pusat (0,0) dan ekstrem horizontal x = ±3. Garis singgung pada titik (3,0) adalah x = 3.',
  ['Identifikasi pusat (0,0) dari bentuk kuadratnya.','Ambil akar penyebut 9 dan 4 untuk mendapat setengah sumbu 3 dan 2.','Pada titik paling kanan, semua titik elips memenuhi x ≤ 3, sehingga garis singgungnya vertikal di x = 3.'],
  'Penyebut 9 menyatakan kuadrat setengah sumbu. Panjang setengah sumbunya adalah 3.',
  ['Berapa jari-jari lingkaran x² + y² = 16?',['4','16'],['Tepat. Jari-jari adalah √16.','16 adalah kuadrat jari-jari.'],0],
  [['Pusat (x−2)² + (y+1)² = 9?',['(2, −1)','(−2, 1)'],0,'Bandingkan dengan bentuk (x−h)² + (y−k)².'],['Garis singgung di titik teratas (0,2) elips contoh?',['y = 2','x = 2'],0,'Titik teratas memiliki garis singgung horizontal.']]);

addTopic('Biologi','Kelas 10','biologi-jaring','Jaring-jaring makanan',
  'Membaca beberapa jalur perpindahan energi dalam satu ekosistem.',
  'Jaring-jaring makanan menghubungkan beberapa rantai makanan. Satu organisme dapat punya lebih dari satu sumber makanan atau lebih dari satu pemangsa.',
  'Padi → belalang → katak dan padi → tikus → ular. Jika ular juga memangsa katak, tambahkan katak → ular.',
  ['Mulai dari padi sebagai produsen.','Gambar dua jalur yang berawal dari padi.','Hubungkan katak ke ular untuk menunjukkan jalur tambahan.'],
  'Jika satu mangsa berkurang, pemangsa mungkin punya alternatif. Jaring membantu melihat kemungkinan ini sebelum menarik kesimpulan.',
  ['Ular memakan katak dan tikus. Panah baru untuk hubungan dengan katak?',['Ular → katak','Katak → ular'],['Panah berawal dari makanan.','Tepat. Katak menjadi sumber energi bagi ular.'],1],
  [['Mana produsen pada contoh?',['Padi','Tikus'],0,'Padi menghasilkan bahan organik lewat fotosintesis.'],['Apa bedanya jaring dengan satu rantai?',['Jaring menghubungkan beberapa jalur','Jaring hanya menunjukkan satu pemangsa'],0,'Jaring menunjukkan hubungan makan yang bercabang.']]);

addTopic('Fisika','Kelas 10','fisika-terbarukan','Energi terbarukan',
  'Menelusuri konversi energi pada panel surya dan turbin angin.',
  'Sumber energi terbarukan dapat dipulihkan melalui proses alam pada skala penggunaan manusia. Panel fotovoltaik mengubah energi cahaya menjadi listrik. Turbin angin mengambil energi gerak udara untuk menggerakkan generator.',
  'Pada turbin angin, udara bergerak memutar bilah. Putaran menggerakkan generator yang menghasilkan energi listrik.',
  ['Identifikasi sumbernya: udara yang bergerak.','Telusuri perubahan menjadi gerak putar bilah.','Kenali generator sebagai bagian yang mengubah energi gerak menjadi listrik.'],
  'Terbarukan tidak berarti keluaran listrik selalu tetap. Cahaya dan kecepatan angin berubah sepanjang waktu.',
  ['Apa masukan utama panel fotovoltaik?',['Cahaya','Gerak bilah turbin'],['Tepat. Sel fotovoltaik memanfaatkan cahaya.','Gerak bilah berkaitan dengan turbin angin.'],0],
  [['Apa yang memutar bilah pada turbin angin?',['Udara bergerak','Baterai sebagai sumber utama'],0,'Gerak udara memindahkan energi ke bilah.'],['Mengapa keluaran panel bisa turun saat mendung?',['Cahaya yang sampai ke panel berkurang','Panel menghabiskan bahan bakar matahari di dalamnya'],0,'Keluaran bergantung antara lain pada intensitas cahaya yang diterima.']]);

addTopic('Kimia','Kelas 10','kimia-persamaan','Persamaan reaksi dasar',
  'Menyetarakan persamaan sederhana dengan mengubah koefisien.',
  'Reaktan ditulis di kiri dan produk di kanan. Persamaan setara mempunyai jumlah atom setiap unsur yang sama di kedua sisi. Ubah koefisien di depan rumus untuk menyetarakan.',
  'Persamaan pembentukan air yang setara adalah 2H₂ + O₂ → 2H₂O.',
  ['Mulai dari H₂ + O₂ → H₂O. Hitung oksigen: kiri dua, kanan satu.','Letakkan 2 di depan H₂O sehingga kanan memiliki dua O dan empat H.','Letakkan 2 di depan H₂. Hitung ulang: kedua sisi memiliki empat H dan dua O.'],
  'Mengganti H₂O dengan H₂O₂ mengubah zatnya. Pertahankan rumus kimia dan ubah angka di depannya.',
  ['Berapa atom H yang ditunjukkan oleh 2H₂O?',['2','4'],['Koefisien 2 mengalikan seluruh rumus.','Tepat. Dua unit, masing-masing dua atom H.'],1],
  [['Pada persamaan reaksi, produk ditulis di mana?',['Kanan','Kiri'],0,'Produk berada di kanan panah.'],['Apakah O₂ → 2O sudah setara untuk atom oksigen?',['Ya','Tidak'],0,'Keduanya memuat dua atom O, meski bentuk spesiesnya berbeda.']]);

function addModules(subject, level, prefix, entries) {
  for (const [slug, title, goal, concept, example, steps, pitfall, practice, quiz] of entries) {
    plannedModules.push({
      id: prefix + '-' + slug, subject, level, title, goal, material: [concept],
      example, steps, pitfall, practice, quiz
    });
  }
}

function addTopic(subject, level, id, title, goal, concept, example, steps, pitfall, practice, quiz, lang, audio) {
  addModules(subject, level, id.split('-')[0], [[id.slice(id.indexOf('-') + 1), title, goal, concept, example, steps, pitfall, practice, quiz]]);
  if (lang) Object.assign(plannedModules.at(-1), {lang, audio});
}

addTopic('Matematika Tingkat Lanjut','Kelas 11','mtl-trigonometri','Fungsi dan identitas trigonometri',
  'Menentukan amplitudo, periode, dan garis tengah fungsi sinus serta menggunakan identitas dasarnya.',
  'Pada y = A sin(Bx) + D, amplitudo adalah |A|, periode adalah 2π/|B| untuk sudut dalam radian dan B ≠ 0, serta garis tengah adalah y = D. Pada lingkaran satuan, titik (cos x, sin x) memenuhi cos² x + sin² x = 1.',
  'Fungsi y = 3 sin(2x) + 1 punya amplitudo 3, periode π, garis tengah y = 1, dan jangkauan dari −2 sampai 4.',
  ['Baca A = 3, B = 2, dan D = 1 dari persamaan.','Hitung periode: 2π/2 = π. Garis tengahnya y = 1.','Tambahkan dan kurangkan amplitudo dari 1. Nilai minimum 1 − 3 = −2 dan maksimum 1 + 3 = 4.'],
  'Periode ditentukan oleh koefisien di dalam sinus. Koefisien di depan sinus mengubah amplitudo.',
  ['Berapa periode y = 2 sin(4x) jika x dalam radian?',['π/2','4π'],['Tepat. Periode = 2π/4 = π/2.','Bagi 2π dengan 4 untuk mengetahui panjang satu siklus.'],0],
  [['Berapa nilai maksimum y = −2 sin(x) + 5?',['3','7','9'],1,'Garis tengah 5 ditambah amplitudo |−2| = 2 menghasilkan 7.'],['Jika sin x = 3/5, berapa cos² x?',['4/5','9/25','16/25'],2,'cos² x = 1 − (3/5)² = 16/25.']]);

addTopic('Matematika Tingkat Lanjut','Kelas 12','mtl-distribusi-peluang','Distribusi peluang diskret',
  'Menyusun distribusi peluang dan menghitung nilai harapan peubah acak diskret.',
  'Distribusi peluang diskret memasangkan setiap nilai peubah acak dengan peluangnya. Peluang-peluang itu harus berjumlah 1. Nilai harapan E(X) adalah jumlah dari setiap nilai dikalikan peluangnya, yaitu Σ xP(X = x).',
  'Lempar dua koin adil dan independen. Jika X menghitung sisi gambar, X = 0, 1, atau 2 dengan peluang 1/4, 1/2, dan 1/4.',
  ['Daftar hasil yang sama mungkin: AA, AG, GA, GG, dengan A = angka dan G = gambar.','Kelompokkan menurut jumlah G. Ada satu hasil untuk X = 0, dua untuk X = 1, dan satu untuk X = 2.','Hitung nilai harapan: 0 × 1/4 + 1 × 1/2 + 2 × 1/4 = 1.'],
  'Nilai-nilai X tidak harus sama peluangnya. X = 1 mencakup dua hasil berbeda, sehingga peluangnya lebih besar.',
  ['Berapa peluang tepat satu gambar dalam dua lemparan koin adil independen?',['1/4','1/2'],['AG dan GA sama-sama menghasilkan tepat satu gambar. Peluangnya 2/4.','Benar. Ada dua hasil yang sesuai dari empat hasil sama mungkin.'],1],
  [['Berapa jumlah peluang semua nilai X?',['0','1','2'],1,'Daftar nilai mencakup semua hasil yang mungkin.'],['Jika X bernilai 0 dengan peluang 3/4 dan 4 dengan peluang 1/4, berapa E(X)?',['1','2','4'],0,'0 × 3/4 + 4 × 1/4 = 1.']]);

addTopic('Mandarin','Menengah','mandarin-pengalaman','Pengalaman dengan 过 dan 了',
  'Membedakan pengalaman lampau dari kejadian yang selesai dalam konteks tertentu.',
  '过 (guo) setelah verba dapat menandai pengalaman yang pernah dialami. 了 (le) setelah verba dapat menandai peristiwa selesai dalam konteks tertentu.',
  '我去过北京。Wǒ qùguo Běijīng. Saya pernah ke Beijing. 昨天我去了北京。Zuótiān wǒ qùle Běijīng. Kemarin saya pergi ke Beijing.',
  ['Temukan kata kerja 去, pergi.','Jika fokusnya pernah mengalami, pakai 去过.','Jika melaporkan perjalanan tertentu, sebut waktunya dan gunakan 去了.'],
  '了 tidak otomatis berarti waktu lampau. Perhatikan apakah konteksnya melaporkan peristiwa selesai atau menandai perubahan situasi.',
  ['Mana yang berarti “Saya pernah makan mi”?',['我吃过面条。','我正在吃面条。'],['Tepat. 吃过 menandai pengalaman.','正在 menandai kegiatan yang sedang berlangsung.'],0],
  [['Apa fungsi 过 dalam 我看过这部电影？',['Menandai pengalaman','Menanyakan harga'],0,'Kalimat ini menyatakan pernah menonton film itu.'],['Kata mana yang berarti kemarin?',['明天','昨天'],1,'昨天 adalah kemarin, 明天 adalah besok.']],
  'zh-CN',[['Pernah ke Beijing','我去过北京。'],['Perjalanan tertentu','昨天我去了北京。']]);

addTopic('Mandarin','Lanjutan','mandarin-ragam','Ragam formal dan informal',
  'Menyesuaikan pilihan kata dengan jarak sosial dan keperluan.',
  'Ragam formal sering menggunakan pembuka sopan dan permintaan tidak langsung, misalnya 请问 dan 是否. Dengan teman dekat, kalimat yang lebih pendek wajar dipakai.',
  'Ke petugas: 请问，您是否可以帮我确认一下？ Kepada teman: 你能帮我看一下吗？ Keduanya meminta bantuan mengecek.',
  ['Kenali lawan bicara dan tingkat keakraban.','Pilih 您 dan 请问 untuk permintaan sopan kepada petugas.','Pertahankan tujuan permintaan saat mengubah ragam.'],
  'Ragam formal tidak sekadar mengganti 你 dengan 您. Pembuka, kelengkapan konteks, dan bentuk pertanyaan juga berpengaruh.',
  ['Mana pembuka yang lebih sesuai untuk petugas yang belum dikenal?',['喂，你看一下。','请问，您能帮我确认一下吗？'],['Kalimat ini terlalu langsung untuk konteks tersebut.','Tepat. 请问 membuka permintaan dengan sopan.'],1],
  [['Apa fungsi 请问?',['Pembuka pertanyaan sopan','Penanda kejadian lampau'],0,'请问 memperkenalkan pertanyaan dengan sopan.'],['Mana sapaan yang biasanya lebih hormat?',['您','你'],0,'您 menandakan penghormatan dalam situasi yang sesuai.']],
  'zh-CN',[['Permintaan formal','请问，您是否可以帮我确认一下？'],['Permintaan santai','你能帮我看一下吗？']]);

addTopic('Inggris','Menengah','inggris-masa-lampau','Bercerita dengan bentuk lampau',
  'Menempatkan kejadian utama dan latar dalam cerita lampau.',
  'Simple past menyebut peristiwa selesai. Past continuous memberi latar kegiatan yang sedang berlangsung pada saat itu.',
  'I was waiting for the bus when it started to rain. Saya sedang menunggu bus ketika hujan mulai turun.',
  ['Tentukan kegiatan latar: menunggu bus.','Tulis latarnya dengan was waiting.','Sebut peristiwa yang menyela dengan started to rain.'],
  'Dalam pertanyaan dengan did, gunakan bentuk dasar: Did you wait?, bukan Did you waited?',
  ['Pilih kalimat dengan kejadian yang menyela.',['I was studying when the power went out.','I studied when the power was go out.'],['Tepat. Was studying adalah latar, went out adalah kejadian.','Was go bukan konstruksi yang tepat.'],0],
  [['Apa bentuk lampau dari go?',['goed','went'],1,'Go adalah verba tak beraturan.'],['Mana pertanyaan yang benar?',['Did you call?','Did you called?'],0,'Setelah did, gunakan call.']],
  'en-US',[['Latar dan kejadian','I was waiting for the bus when it started to rain.']]);

addTopic('Inggris','Lanjutan','inggris-makna-tersirat','Membaca kritis dan makna tersirat',
  'Membedakan informasi eksplisit dari inferensi yang didukung teks.',
  'Inferensi menghubungkan petunjuk teks dengan konteks. Gunakan rumusan seperti suggests untuk menyatakan simpulan yang belum pasti.',
  '“The library lights were off, and a sign said ‘Back at nine.’” Teks menyiratkan perpustakaan sedang tutup, tanpa menyebut penyebabnya.',
  ['Garisbawahi dua petunjuk: lights were off dan back at nine.','Tarik simpulan terbatas: akses tampaknya belum tersedia.','Hindari menambah dugaan, misalnya bahwa petugas sedang sakit.'],
  'Inferensi yang baik membutuhkan petunjuk. Informasi yang masuk akal saja belum cukup jika teks tidak mendukungnya.',
  ['Apa inferensi paling kuat dari contoh?',['The library is probably closed now.','The librarian is definitely ill.'],['Tepat. Kedua petunjuk mendukung status tutup.','Teks tidak menjelaskan alasan perpustakaan tutup.'],0],
  [['Mana pilihan yang menjaga ketidakpastian?',['This proves…','This suggests…'],1,'Suggests mengisyaratkan dukungan tanpa kepastian.'],['Apa yang tertulis secara eksplisit?',['The lights were off.','The staff were absent all day.'],0,'“The lights were off” disebut langsung dalam teks.']],
  'en-US',[['Bacaan contoh','The library lights were off, and a sign said: Back at nine.']]);

addTopic('Prancis','Menengah','prancis-cerita-lampau','Passé composé dan imparfait',
  'Membedakan latar cerita dari peristiwa yang selesai.',
  'Imparfait umum dipakai untuk latar, keadaan, atau kebiasaan. Passé composé sering menandai kejadian tertentu yang dipandang selesai.',
  'Il pleuvait quand le bus est arrivé. Saat itu sedang hujan ketika bus tiba.',
  ['Identifikasi latarnya: hujan sedang berlangsung.','Nyatakan dengan il pleuvait.','Pakai est arrivé untuk kedatangan bus sebagai kejadian tertentu.'],
  'Pilihan bentuk bergantung pada bagaimana penutur memandang kejadian, bukan hanya apakah kejadian itu lama atau singkat.',
  ['Mana kalimat dengan latar dan kejadian selesai?',['Il pleuvait quand le bus est arrivé.','Le bus est arrivé et il est reparti.'],['Tepat. Il pleuvait adalah latar.','Kedua verba di sini menceritakan kejadian selesai.'],0],
  [['Mana bentuk imparfait?',['pleuvait','est arrivé'],0,'Pleuvait adalah bentuk imparfait.'],['Manakah yang menandai kejadian bus tiba?',['Il pleuvait','Le bus est arrivé'],1,'Est arrivé menyatakan kedatangan yang selesai.']],
  'fr-FR',[['Latar dan kejadian','Il pleuvait quand le bus est arrivé.']]);

addTopic('Prancis','Lanjutan','prancis-artikel-opini','Membaca artikel opini',
  'Membedakan tesis, alasan, dan konsesi dalam opini pendek.',
  'Tesis adalah posisi penulis. Konsesi mengakui keberatan sebelum menguatkan kembali posisi, misalnya lewat certes … mais.',
  'Certes, le train coûte plus cher, mais il réduit souvent les émissions. Penulis mengakui biaya lalu menekankan manfaat emisi.',
  ['Cari posisi utama sesudah mais.','Tandai biaya yang lebih tinggi sebagai konsesi.','Ringkas alasan utama dengan menjaga batas kata souvent, yang berarti sering.'],
  'Konsesi dapat terdengar seperti pendapat utama jika dibaca sendirian. Baca juga klausa setelah mais.',
  ['Bagian mana yang menjadi konsesi?',['Le train coûte plus cher.','Il réduit souvent les émissions.'],['Tepat. Biaya diakui sebelum argumen utama.','Bagian ini adalah alasan yang ditekankan.'],0],
  [['Apa fungsi mais?',['Menandai pertentangan','Menandai urutan waktu'],0,'Mais berarti tetapi.'],['Mana ringkasan yang menjaga makna souvent?',['Kereta selalu menekan emisi','Kereta sering menekan emisi'],1,'Souvent berarti sering, bukan selalu.']],
  'fr-FR',[['Konsesi dan argumen','Certes, le train coûte plus cher, mais il réduit souvent les émissions.']]);

addModules('Matematika Tingkat Lanjut', 'Kelas 11', 'mtl', [
  ['polinomial','Polinomial','Menentukan nilai polinomial dan menguji faktor linear.',
    'Polinomial terdiri dari suku berpangkat bilangan bulat tak negatif. Jika P(a) = 0, x − a adalah faktor P(x).',
    'P(x) = x² − 5x + 6. Karena P(2) = 0, x − 2 adalah faktornya.',
    ['Substitusikan x = 2 ke setiap suku.', 'Hitung 4 − 10 + 6 = 0.', 'Gunakan teorema faktor dan tulis P(x) = (x − 2)(x − 3).'],
    'Jika akar adalah 2, faktornya x − 2. Uji dengan menyamakan faktor itu dengan nol.',
    ['P(3) = 0. Mana faktornya?',['x − 3','x + 3'],['Tepat. x − 3 bernilai nol saat x = 3.','x + 3 bernilai nol saat x = −3.'],0],
    [['Berapa P(0) untuk P(x) = 2x³ − x + 7?',['0','2','7'],2,'Suku yang memuat x hilang.'],['Apa derajat 2x³ − x + 7?',['1','2','3'],2,'Pangkat tertinggi dengan koefisien bukan nol adalah 3.']]],
  ['matriks-transformasi','Matriks dan transformasi geometri','Menggunakan matriks untuk mencerminkan titik terhadap sumbu x.',
    'Matriks 2 × 2 dapat mengubah koordinat titik. Pencerminan terhadap sumbu x mempertahankan x dan mengubah tanda y.',
    'Titik (3, 2) dicerminkan terhadap sumbu x menjadi (3, −2).',
    ['Susun koordinat sebagai vektor kolom (3, 2).','Kalikan dengan matriks diagonal dengan entri 1 dan −1.','Baca hasilnya: 1 × 3 = 3 dan −1 × 2 = −2.'],
    'Pencerminan terhadap sumbu x mengubah tanda koordinat y. Titik bergerak ke sisi lain dari sumbu x.',
    ['Bayangan (−4, 2) terhadap sumbu x?',['(−4, −2)','(4, 2)'],['Tepat. x tetap dan y berubah tanda.','Hasil itu adalah pencerminan terhadap sumbu y.'],0],
    [['Bayangan titik (5, 0) terhadap sumbu x?',['(−5, 0)','(5, 0)'],1,'Titik pada sumbu x tetap.'],['Apa yang terjadi jika pencerminan yang sama dilakukan dua kali?',['Kembali ke titik awal','x berubah tanda'],0,'Tanda y dibalik dua kali.']]],
  ['vektor','Vektor','Menjumlahkan dua perpindahan dari komponen horizontal dan vertikal.',
    'Vektor memiliki besar dan arah. Vektor bidang dapat ditulis sebagai pasangan komponen (x, y).',
    'Perpindahan (3, 1) diikuti (−1, 2) menghasilkan (2, 3).',
    ['Jumlahkan komponen x: 3 + (−1) = 2.','Jumlahkan komponen y: 1 + 2 = 3.','Tulis hasilnya sebagai (2, 3).'],
    'Jumlahkan komponen yang sejenis. Nilai x hanya dijumlahkan dengan x.',
    ['Berapa (2, −3) + (1, 4)?',['(3, 1)','(3, 7)'],['Tepat. −3 + 4 = 1.','Perhatikan tanda negatif pada komponen y pertama.'],0],
    [['Apa vektor kebalikan dari (2, −1)?',['(−2, 1)','(2, 1)'],0,'Kedua komponen berubah tanda.'],['Berapa panjang vektor (3, 4)?',['5','7','12'],0,'Gunakan √(3² + 4²) = 5.']]]
]);

addModules('Matematika Tingkat Lanjut', 'Kelas 12', 'mtl', [
  ['limit','Pengayaan: limit fungsi','Menentukan limit sederhana dengan menyederhanakan bentuk aljabar.',
    'Limit menggambarkan nilai yang didekati fungsi. Jika substitusi menghasilkan 0/0, coba sederhanakan bentuknya untuk nilai di sekitar titik.',
    'Untuk x ≠ 2, (x² − 4)/(x − 2) = x + 2. Limit saat x mendekati 2 adalah 4.',
    ['Faktorkan x² − 4 menjadi (x − 2)(x + 2).','Coret faktor x − 2 untuk x ≠ 2.','Evaluasi x + 2 saat x mendekati 2.'],
    '0/0 adalah bentuk tak tentu, sehingga perlu langkah tambahan untuk mengetahui limitnya.',
    ['Limit (x² − 9)/(x − 3) saat x mendekati 3?',['6','0'],['Tepat. Bentuk di sekitar 3 adalah x + 3.','Faktorkan pembilang sebelum menyimpulkan.'],0],
    [['Limit x² saat x mendekati 4?',['8','16'],1,'x² kontinu, jadi masukkan x = 4.'],['Apa arti limit kiri dan kanan berbeda?',['Limit dua sisi tidak ada','Selalu ambil rata-ratanya'],0,'Kedua sisi harus mendekati nilai yang sama.']]],
  ['turunan','Turunan dan optimasi','Menggunakan turunan untuk menentukan titik maksimum sederhana.',
    'Turunan menyatakan laju perubahan fungsi. Untuk mencari maksimum pada interval tertutup, bandingkan nilai di titik kritis dan kedua ujung interval.',
    'f(x) = −x² + 6x memiliki turunan f′(x) = −2x + 6. Titik puncaknya berada di x = 3.',
    ['Turunkan −x² menjadi −2x dan 6x menjadi 6.','Selesaikan −2x + 6 = 0, sehingga x = 3.','Turunan berubah dari positif ke negatif di x = 3, sehingga nilainya maksimum lokal.'],
    'Turunan nol hanya menandai kandidat ekstrem. Periksa tanda turunan di sekitarnya atau bandingkan nilai fungsi.',
    ['Di mana maksimum f(x) = −x² + 4x?',['x = 2','x = 4'],['Tepat. f′(x) = −2x + 4, sehingga f′(2) = 0.','Samakan −2x + 4 dengan nol.'],0],
    [['Apa turunan x³?',['x²','3x²','3x³'],1,'Kalikan dengan pangkat awal lalu kurangi pangkat satu.'],['Turunan berubah dari negatif ke positif. Apa maknanya?',['Minimum lokal','Maksimum lokal'],0,'Fungsi menurun sebelum titik itu, lalu meningkat.']]],
  ['integral','Integral dan luas daerah','Menghitung luas di bawah grafik positif dengan integral tentu.',
    'Jika f(x) ≥ 0 pada interval, integral tentu f menyatakan luas di bawah grafik. Gunakan antiturunan F dan evaluasi F(b) − F(a).',
    'Luas di bawah y = 2x dari x = 0 sampai x = 3 adalah 9 satuan persegi.',
    ['Cari antiturunan 2x, yaitu x².','Evaluasi F(3) = 9 dan F(0) = 0.','Kurangkan: 9 − 0 = 9.'],
    'Daerah di bawah sumbu x menyumbang nilai integral negatif. Untuk luas geometris, jumlahkan luas positif tiap bagian.',
    ['Berapa integral tentu 2x dari x = 0 sampai x = 2?',['4','2'],['Tepat. 2² − 0² = 4.','Gunakan antiturunan x², lalu evaluasi batasnya.'],0],
    [['Apa antiturunan 3x²?',['x³ + C','6x + C'],0,'Turunan x³ adalah 3x².'],['Berapa integral tentu 1 dari 2 sampai 5?',['3','7'],0,'Luas persegi panjang adalah lebar 3 kali tinggi 1.']]]
]);

addTopic('Informatika','Kelas 11','informatika-struktur-data','Struktur data dasar',
  'Memilih list, stack, atau queue sesuai urutan akses.',
  'List menyimpan urutan elemen. Stack mengeluarkan elemen paling akhir masuk, sedangkan queue mengeluarkan elemen paling awal masuk.',
  'Tiket bantuan A, B, C masuk berurutan. Dengan queue, tiket A dilayani dulu.',
  ['Catat urutan masuk: A, B, C.','Tentukan aturan pelayanan: yang datang dulu dilayani dulu.','Gunakan queue dan keluarkan A dari depan.'],
  'Queue dan stack bisa memiliki isi sama, tetapi aturan keluar keduanya berbeda.',
  ['Struktur mana cocok untuk tombol Undo?',['Stack','Queue'],['Tepat. Tindakan terakhir dibatalkan dulu.','Queue akan mengambil tindakan paling awal.'],0],
  [['Siapa yang keluar pertama dari queue A, B, C?',['A','C'],0,'Queue mengikuti urutan kedatangan.'],['Siapa keluar pertama dari stack yang menerima A, B, C?',['A','C'],1,'C dimasukkan terakhir.']]);

addTopic('Informatika','Kelas 12','informatika-uji-program','Merancang dan menguji program',
  'Menyusun kasus uji normal dan batas untuk satu aturan program.',
  'Kasus uji menghubungkan masukan dengan keluaran yang diharapkan. Uji nilai normal, nilai dekat batas, dan masukan yang tidak sah bila aturan menolaknya.',
  'Program memberi label Lulus jika nilai 0–100 dan minimal 75.',
  ['Uji 88 agar cabang normal Lulus diperiksa.','Uji 74 dan 75 karena hasilnya berbeda tepat di batas.','Uji 101 untuk memastikan input di luar rentang ditolak.'],
  'Tes yang selalu menggunakan nilai jauh dari batas bisa melewatkan kesalahan pada operator ≥.',
  ['Nilai apa paling tepat untuk membedakan > 75 dari ≥ 75?',['75','90'],['Tepat. Hasil kedua aturan berbeda tepat pada nilai 75.','90 lulus menurut kedua aturan.'],0],
  [['Keluaran untuk 74?',['Lulus','Belum lulus'],1,'74 masih di bawah ambang.'],['Keluaran yang tepat untuk 101?',['Tolak input','Lulus'],0,'Nilai 101 berada di luar domain.']]);

addTopic('Ekonomi','Kelas 11','ekonomi-pasar','Permintaan, penawaran, dan pasar',
  'Menjelaskan perbedaan gerak sepanjang kurva dan pergeseran permintaan.',
  'Jika harga barang itu sendiri berubah dan faktor lain tetap, jumlah yang diminta berubah sepanjang kurva. Perubahan jumlah pembeli, pendapatan, atau selera dapat menggeser kurva.',
  'Jika harga mangga turun dengan selera tetap, pembeli bisa meminta lebih banyak mangga. Jika mangga menjadi populer pada harga yang sama, kurva permintaan bisa bergeser.',
  ['Tentukan faktor yang berubah.','Jika itu harga mangga sendiri, cari titik baru pada kurva lama.','Jika itu selera pembeli, bandingkan jumlah yang diminta pada harga yang sama.'],
  'Kenaikan jumlah yang diminta akibat perubahan harga barang itu sendiri tidak sama dengan pergeseran permintaan.',
  ['Mangga lebih populer dan harganya tetap. Apa yang dapat terjadi?',['Kurva permintaan bergeser','Hanya gerak sepanjang kurva'],['Tepat. Selera pembeli berubah.','Gerak sepanjang kurva dijelaskan oleh harga barang itu sendiri.'],0],
  [['Jika harga naik dan faktor lain tetap, apa yang biasanya terjadi pada jumlah yang diminta?',['Turun','Naik'],0,'Konsumen cenderung membeli lebih sedikit pada harga lebih tinggi.'],['Banyak produsen baru masuk. Kurva apa yang paling langsung terpengaruh?',['Penawaran','Permintaan'],0,'Jumlah penjual memengaruhi penawaran pasar.']]);

addTopic('Ekonomi','Kelas 12','ekonomi-fiskal','Kebijakan fiskal dan moneter',
  'Membedakan instrumen anggaran pemerintah dan instrumen bank sentral.',
  'Kebijakan fiskal menggunakan belanja dan penerimaan pemerintah, termasuk pajak. Kebijakan moneter menggunakan instrumen seperti suku bunga kebijakan untuk memengaruhi kondisi moneter.',
  'Pemerintah menambah belanja proyek publik. Bank sentral berupaya meredam tekanan harga lewat kenaikan suku bunga kebijakan.',
  ['Identifikasi pelakunya.','Cari instrumen yang dipakai: anggaran atau suku bunga.','Bedakan tujuan dari instrumen karena keduanya dapat memengaruhi permintaan agregat.'],
  'Kebijakan fiskal dan moneter dapat sama-sama merespons inflasi. Kelompokkan kebijakannya dari instrumen yang digunakan.',
  ['Kenaikan tarif pajak termasuk kebijakan apa?',['Fiskal','Moneter'],['Tepat. Pajak adalah instrumen fiskal.','Perhatikan bahwa instrumennya terkait penerimaan pemerintah.'],0],
  [['Apa contoh instrumen moneter?',['Suku bunga kebijakan','Anggaran pembangunan jalan'],0,'Suku bunga kebijakan ditetapkan bank sentral.'],['Apa contoh belanja pemerintah?',['Mendanai proyek sekolah','Menaikkan suku bunga kebijakan'],0,'Proyek tersebut dibiayai dari anggaran.']]);

addTopic('Matematika Wajib','Kelas 11','matematika-bunga','Bunga majemuk dan anuitas',
  'Menghitung saldo bunga majemuk dan mengenali pembayaran berkala tetap.',
  'Pada bunga majemuk, bunga tiap periode dihitung dari saldo terbaru. Anuitas menggunakan pembayaran berkala dengan jumlah tetap dalam rangkaian pembayaran.',
  'Tabungan Rp1.000.000 berbunga 10% per tahun. Setelah dua tahun tanpa setoran, saldonya Rp1.210.000.',
  ['Ubah 10% menjadi 0,10.','Kalikan saldo awal dengan 1,10 setiap tahun.','Hitung Rp1.000.000 × 1,10² = Rp1.210.000.'],
  'Bunga tahun kedua dihitung dari Rp1.100.000 pada contoh ini, sehingga bunganya Rp110.000.',
  ['Saldo Rp200.000 dengan bunga 5% selama satu periode?',['Rp210.000','Rp205.000'],['Tepat. Lima persen dari Rp200.000 adalah Rp10.000.','Kalikan saldo dengan 1,05.'],0],
  [['Pada contoh, berapa bunga tahun kedua?',['Rp100.000','Rp110.000'],1,'Saldo awal tahun kedua Rp1.100.000.'],['Ciri pembayaran anuitas?',['Dibayar berkala dengan jumlah tetap','Selalu dibayar sekali'],0,'Pembayaran berulang pada interval yang ditentukan.']]);

addTopic('Matematika Wajib','Kelas 12','matematika-diagram-pencar','Diagram pencar dan asosiasi',
  'Mengenali arah asosiasi dari pasangan data.',
  'Diagram pencar menggambar pasangan (x, y). Asosiasi positif berarti y cenderung naik ketika x naik. Asosiasi negatif berarti y cenderung turun.',
  'Data durasi membaca dan halaman selesai: (10, 4), (20, 8), (30, 11). Titik-titik cenderung naik.',
  ['Tempatkan durasi pada sumbu x.','Tempatkan jumlah halaman pada sumbu y.','Telusuri titik dari kiri ke kanan dan periksa arahnya.'],
  'Asosiasi menunjukkan pola bersama. Untuk menyimpulkan sebab-akibat, diperlukan bukti tambahan.',
  ['Data (1, 9), (2, 7), (3, 4) menunjukkan arah apa?',['Negatif','Positif'],['Tepat. y turun saat x naik.','Perhatikan bahwa 9, 7, 4 bergerak turun.'],0],
  [['Diagram pencar paling cocok untuk data apa?',['Pasangan dua variabel numerik','Satu paragraf teks'],0,'Satu titik mewakili satu pasangan nilai.'],['Apakah asosiasi saja membuktikan sebab-akibat?',['Ya','Tidak'],1,'Faktor lain dapat menjelaskan pola yang terlihat.']]);

addTopic('Biologi','Kelas 11','biologi-sel','Struktur dan fungsi sel',
  'Menghubungkan struktur sel dengan tugasnya.',
  'Membran sel membatasi sel dan mengatur pertukaran zat. Ribosom membentuk protein. Pada sel eukariotik, inti menyimpan sebagian besar materi genetik.',
  'Sel yang banyak menghasilkan protein membutuhkan ribosom untuk merangkai asam amino.',
  ['Kenali tugas yang dilakukan: membuat protein.','Cari struktur yang menjalankan tugas itu: ribosom.','Bedakan ribosom dari inti yang menyimpan instruksi genetik.'],
  'Sel tumbuhan juga memiliki membran sel. Dinding sel berada di luarnya dan memberikan penopang.',
  ['Struktur mana merangkai asam amino menjadi protein?',['Ribosom','Dinding sel'],['Tepat. Ribosom menerjemahkan instruksi menjadi rantai protein.','Dinding sel terutama berfungsi sebagai penopang.'],0],
  [['Apa peran membran sel?',['Mengatur pertukaran zat','Menjadi satu-satunya tempat DNA'],0,'Membran membantu mengatur zat yang masuk dan keluar.'],['Apa fungsi utama inti pada contoh sel eukariotik?',['Menyimpan sebagian besar DNA','Menggantikan ribosom'],0,'Inti menampung sebagian besar informasi genetik.']]);

addTopic('Biologi','Kelas 12','biologi-enzim','Enzim dan metabolisme',
  'Menjelaskan mengapa aktivitas enzim bergantung pada kondisi.',
  'Enzim mempercepat reaksi dengan menurunkan energi aktivasi. Suhu dan pH dapat memengaruhi bentuk serta aktivitas enzim.',
  'Jika aktivitas tertinggi terukur pada pH 7 dalam serangkaian percobaan, pH 7 adalah kondisi terbaik di antara nilai yang diuji.',
  ['Tentukan variabel yang diubah, yaitu pH.','Pertahankan suhu dan jumlah enzim agar perbandingan adil.','Bandingkan laju reaksi untuk menemukan kondisi dengan aktivitas tertinggi.'],
  'Suhu lebih tinggi tidak selalu mempercepat aktivitas enzim. Pada suhu tertentu struktur enzim dapat terganggu.',
  ['Apa yang harus dibuat sama saat menguji pengaruh pH?',['Suhu','Nilai pH'],['Tepat. Suhu harus dikendalikan.','pH sengaja diubah sebagai variabel perlakuan.'],0],
  [['Apa yang diturunkan oleh enzim?',['Energi aktivasi','Jumlah atom reaktan'],0,'Energi aktivasi yang lebih rendah mempercepat reaksi.'],['Suhu sangat tinggi bisa menyebabkan apa?',['Perubahan struktur enzim','Aktivitas selalu bertambah'],0,'Perubahan bentuk dapat menurunkan aktivitas.']]);

addTopic('Fisika','Kelas 10','fisika-vektor-gerak','Vektor dan gerak',
  'Membedakan jarak tempuh dari perpindahan dalam satu dimensi.',
  'Jarak adalah total panjang lintasan. Perpindahan adalah posisi akhir dikurangi posisi awal dan memiliki arah.',
  'Berjalan 7 m ke timur, lalu 3 m ke barat menghasilkan jarak 10 m dan perpindahan 4 m ke timur.',
  ['Tetapkan timur sebagai arah positif.','Jumlahkan panjang lintasan: 7 + 3 = 10 m.','Jumlahkan perpindahan bertanda: +7 − 3 = +4 m.'],
  'Perpindahan bisa nol walaupun jarak tempuh lebih dari nol jika benda kembali ke posisi awal.',
  ['Jalan 5 m ke timur lalu 5 m ke barat. Berapa perpindahan?',['0 m','10 m'],['Tepat. Posisi akhir sama dengan posisi awal.','10 m adalah jarak tempuh.'],0],
  [['Posisi awal 2 m dan akhir 8 m. Perpindahan?',['6 m','10 m'],0,'8 − 2 = 6 m.'],['Manakah yang memiliki arah?',['Perpindahan','Jarak tempuh'],0,'Perpindahan adalah besaran vektor.']]);

addTopic('Fisika','Kelas 12','fisika-gelombang','Getaran dan gelombang',
  'Menghitung cepat rambat dari frekuensi dan panjang gelombang.',
  'Frekuensi adalah banyak getaran per sekon. Panjang gelombang adalah jarak antara dua titik sefase yang berurutan. Cepat rambat v = fλ.',
  'Gelombang dengan frekuensi 5 Hz dan panjang gelombang 0,4 m merambat dengan kecepatan 2 m/s.',
  ['Catat f = 5 Hz dan λ = 0,4 m.','Hitung 5 × 0,4 = 2.','Gunakan satuan m/s karena hertz berarti per sekon.'],
  'Jarak puncak ke lembah terdekat hanya setengah panjang gelombang pada gelombang sinus.',
  ['Jika f = 4 Hz dan λ = 0,5 m, berapa v?',['2 m/s','8 m/s'],['Tepat. 4 × 0,5 = 2.','Rumusnya perkalian f dan λ.'],0],
  [['Jarak antara dua puncak berurutan menunjukkan apa?',['Panjang gelombang','Periode'],0,'Kedua puncak adalah titik sefase yang berdekatan.'],['Berapa periode jika frekuensi 5 Hz?',['0,2 s','5 s'],0,'Periode = 1/5 s.']]);

addTopic('Kimia','Kelas 11','kimia-atom','Struktur atom dan sistem periodik',
  'Menentukan jumlah proton, neutron, dan elektron pada atom netral.',
  'Nomor atom Z adalah jumlah proton. Nomor massa A adalah jumlah proton dan neutron. Atom netral memiliki elektron sebanyak proton.',
  'Atom natrium dengan Z = 11 dan A = 23 memiliki 11 proton, 12 neutron, dan 11 elektron.',
  ['Baca Z untuk mendapatkan 11 proton.','Hitung A − Z, yaitu 23 − 11 = 12 neutron.','Karena atom netral, elektronnya 11.'],
  'Ion berbeda jumlah elektron dari atom netral. Nomor atomnya tetap karena jumlah protonnya sama.',
  ['Atom netral dengan Z = 8 dan A = 16 punya berapa neutron?',['8','16'],['Tepat. 16 − 8 = 8.','16 adalah jumlah proton dan neutron.'],0],
  [['Apa yang menentukan identitas unsur?',['Jumlah proton','Jumlah neutron'],0,'Jumlah proton menetapkan nomor atom.'],['Berapa elektron dalam atom netral dengan 6 proton?',['6','12'],0,'Untuk atom netral, jumlah keduanya sama.']]);

addTopic('Kimia','Kelas 12','kimia-asam-basa','Pengayaan: asam, basa, dan pH',
  'Mengurutkan keasaman larutan dari nilai pH.',
  'pH mengukur keasaman secara logaritmik. Pada 25 °C, pH di bawah 7 bersifat asam, sekitar 7 netral, dan di atas 7 basa.',
  'Larutan A memiliki pH 3 dan larutan B pH 5. A lebih asam daripada B.',
  ['Bandingkan nilai 3 dan 5.','Pilih pH yang lebih rendah sebagai larutan lebih asam.','Selisih dua unit berarti aktivitas ion hidrogen A sekitar 100 kali lebih besar daripada B.'],
  'Skala pH bersifat logaritmik. Selisih satu unit menggambarkan faktor sepuluh pada aktivitas ion hidrogen.',
  ['Mana yang lebih asam: pH 2 atau pH 6?',['pH 2','pH 6'],['Tepat. pH lebih rendah berarti lebih asam.','Periksa arah skala: pH lebih tinggi berarti kurang asam.'],0],
  [['Apakah pH 9 pada 25 °C asam atau basa?',['Asam','Basa'],1,'pH 9 berada di atas titik netral.'],['Selisih satu unit pH menunjukkan faktor berapa?',['2','10'],1,'Satu unit pada skala log basis 10 berarti faktor sepuluh.']]);

addTopic('Mandarin','Pemula','mandarin-keluarga','Keluarga dan kata penggolong',
  'Memperkenalkan anggota keluarga dan menyebut jumlah orang dalam rumah tangga.',
  '爸爸 bàba berarti ayah, 妈妈 māma berarti ibu, dan 哥哥 gēge berarti kakak laki-laki. Dalam 我家有三口人, 口 kǒu digunakan untuk menghitung anggota keluarga.',
  '我家有三口人：爸爸、妈妈和我。Wǒ jiā yǒu sān kǒu rén: bàba, māma hé wǒ. Keluarga saya terdiri dari tiga orang: ayah, ibu, dan saya.',
  ['Mulai dengan 我家有, yang berarti keluarga saya punya.','Tambahkan jumlah dan penggolong: 三口人.','Sebut anggota keluarga dan gunakan 和 sebelum unsur terakhir.'],
  'Saat menggunakan pola 三口人, 口 berfungsi sebagai penggolong. Arti harfiahnya “mulut”, tetapi di sini yang dihitung adalah orang.',
  ['Bagaimana menyebut empat anggota keluarga?',['四口人','四杯人'],['Tepat. 口 cocok untuk konteks anggota keluarga.','杯 dipakai antara lain untuk menghitung minuman dalam cangkir.'],0],
  [['Apa arti 爸爸?',['Ayah','Kakak'],0,'爸爸 dibaca bàba.'],['Apa arti 和 dalam 妈妈和我?',['Dan','Punya'],0,'和 menghubungkan ibu dan saya.']],
  'zh-CN',[['Tiga anggota keluarga','我家有三口人。'],['Ayah, ibu, dan saya','爸爸、妈妈和我。']]);

addTopic('Mandarin','Pemula','mandarin-makanan','Memesan makanan',
  'Memesan satu makanan dan satu minuman dengan sopan.',
  'Gunakan 我想要 wǒ xiǎng yào untuk menyatakan pesanan. 碗 wǎn berarti mangkuk dan 杯 bēi berarti gelas atau cangkir. 请 qǐng membuat permintaan lebih sopan.',
  '请给我一碗面和一杯水。Qǐng gěi wǒ yì wǎn miàn hé yì bēi shuǐ. Tolong beri saya semangkuk mi dan segelas air.',
  ['Mulai dengan 请给我, “tolong beri saya”.','Sebut makanan dengan 一碗面.','Tambahkan 和一杯水 untuk memesan air juga.'],
  'Gunakan kata penggolong yang cocok dengan wadah. 一杯水 adalah segelas air, sedangkan 一碗面 adalah semangkuk mi.',
  ['Bagaimana menyebut “segelas air”?',['一碗水','一杯水'],['碗 berarti mangkuk.','Tepat. 杯 menunjukkan gelas atau cangkir.'],1],
  [['Apa fungsi 请?',['Menyatakan permintaan sopan','Menanyakan jumlah'],0,'请 dapat berarti tolong.'],['Apa yang dipesan dalam 一碗面?',['Semangkuk mi','Segelas air'],0,'面 di sini berarti mi.']],
  'zh-CN',[['Pesanan lengkap','请给我一碗面和一杯水。'],['Saya ingin semangkuk mi','我想要一碗面。']]);

addTopic('Mandarin','Pemula','mandarin-arah','Menanyakan arah',
  'Menanyakan lokasi dan memahami instruksi lurus, kiri, atau kanan.',
  '请问，…在哪儿？(Qǐngwèn, … zài nǎr?) menanyakan lokasi dengan sopan. 一直走 berarti jalan terus, 左转 belok kiri, dan 右转 belok kanan.',
  '请问，车站在哪儿？ Di mana stasiun? 一直走，然后左转。 Jalan terus, lalu belok kiri.',
  ['Mulai pertanyaan dengan 请问.','Masukkan tujuan sebelum 在哪儿, misalnya 车站.','Ikuti dua petunjuk secara urut: 一直走 lalu 左转.'],
  '左 adalah kiri dan 右 adalah kanan. Kata 然后 (ránhòu) menghubungkan langkah berikutnya.',
  ['Anda mendengar 右转. Apa yang harus dilakukan?',['Belok kiri','Belok kanan'],['左转 berarti belok kiri.','Tepat. 右 berarti kanan.'],1],
  [['Apa arti 车站在哪儿？',['Di mana stasiun?','Kapan kereta berangkat?'],0,'在哪儿 menanyakan lokasi.'],['Apa langkah pertama pada 一直走，然后左转？',['Jalan terus','Belok kiri'],0,'然后 menandai langkah yang dilakukan sesudahnya.']],
  'zh-CN',[['Tanya lokasi stasiun','请问，车站在哪儿？'],['Jalan terus lalu belok kiri','一直走，然后左转。']]);

addTopic('Inggris','Pemula','inggris-arah','Meminta dan memberi arah',
  'Meminta petunjuk dengan sopan dan mengikuti rute dua langkah.',
  'Mulai dengan “Excuse me, how do I get to …?” untuk menanyakan rute. “Go straight” berarti jalan lurus. “Turn left at the traffic lights” berarti belok kiri di lampu lalu lintas.',
  'A: Excuse me, how do I get to the library? B: Go straight, then turn right at the traffic lights. It’s next to the bank.',
  ['Sebut tujuan setelah “get to”, misalnya “the library”.','Ikuti instruksi sesuai urutan: jalan lurus, lalu belok kanan di lampu lalu lintas.','Cari perpustakaan di sebelah bank. “Next to” berarti “di sebelah”.'],
  '“Turn right” menunjukkan tindakan untuk belok. “On your right” menunjukkan letak sesuatu di sisi kanan Anda.',
  ['Bagaimana meminta rute ke stasiun?',['How do I get to the station?','What time does the station open?'],['Tepat. Kalimat itu menanyakan cara menuju stasiun.','Kalimat itu menanyakan jam buka.'],0],
  [['Apa arti “Go straight”?',['Jalan lurus','Belok kiri','Berbalik arah'],0,'Straight menyatakan arah lurus.'],['Apa arti “The café is next to the bank”?',['Kafe ada di seberang bank','Kafe ada di sebelah bank'],1,'Next to berarti bersebelahan.']],
  'en-US',[['Tanya arah ke perpustakaan','Excuse me, how do I get to the library?'],['Ikuti arah','Go straight, then turn right at the traffic lights.'],['Patokan lokasi','It’s next to the bank.']]);

addTopic('Inggris','Pemula','inggris-belanja','Belanja dan memesan makanan',
  'Menanyakan harga dan memesan makanan atau minuman dengan sopan.',
  'Gunakan “How much is this?” untuk satu barang dan “How much are these?” untuk beberapa barang. Gunakan “I’d like …, please” untuk memesan.',
  'A: How much is the sandwich? B: It’s five dollars. A: I’d like a sandwich and a glass of water, please.',
  ['Tanyakan harga satu barang dengan “How much is the sandwich?”','Dengarkan harga. “Five dollars” berarti lima dolar.','Sebut pesanan setelah “I’d like” dan akhiri dengan “please”.'],
  'Gunakan is untuk satu barang dan are untuk beberapa barang. “How many?” menanyakan jumlah barang, sedangkan “How much is it?” menanyakan harga.',
  ['Apa yang Anda ucapkan untuk memesan segelas air?',['How many glasses are there?','I’d like a glass of water, please.'],['Kalimat itu menanyakan jumlah gelas.','Tepat. Anda menyebut minuman dan jumlahnya dengan sopan.'],1],
  [['Cara menanyakan harga dua barang yang dipegang?',['How much is these?','How much are these?'],1,'These merujuk pada beberapa barang, jadi gunakan are.'],['Apa arti “It’s five dollars”?',['Harganya lima dolar','Ada lima barang'],0,'Dollars adalah satuan harga.']],
  'en-US',[['Tanya harga','How much is the sandwich?'],['Harga','It’s five dollars.'],['Memesan','I’d like a sandwich and a glass of water, please.']]);

addTopic('Prancis','Pemula','prancis-rutinitas','Rutinitas sehari-hari',
  'Menceritakan tiga kegiatan rutin dan kapan kegiatan itu dilakukan.',
  'Untuk rutinitas, gunakan bentuk kini. “Je me lève” berarti saya bangun, “je prends le petit-déjeuner” berarti saya sarapan, dan “je pars” berarti saya berangkat.',
  'Le matin, je me lève à sept heures. Ensuite, je prends le petit-déjeuner. Je pars à huit heures.',
  ['Mulai dengan le matin untuk menjelaskan waktunya.','Tambahkan jam dengan à, misalnya à sept heures.','Gunakan ensuite untuk menghubungkan kegiatan berikutnya.'],
  'Pada je me lève, pertahankan me. Bentuk ini berasal dari kata kerja se lever.',
  ['Bagaimana mengatakan “Saya bangun pukul tujuh”?',['Je me lève à sept heures.','Je pars à sept heures.'],['Tepat. Me lève berarti bangun.','Je pars berarti saya berangkat.'],0],
  [['Apa arti ensuite?',['Kemudian','Kemarin'],0,'Ensuite mengurutkan kegiatan.'],['Mana yang berarti “Saya sarapan”?',['Je prends le petit-déjeuner.','Je pars à huit heures.'],0,'Petit-déjeuner berarti sarapan.']],
  'fr-FR',[['Bangun','Le matin, je me lève à sept heures.'],['Sarapan','Ensuite, je prends le petit-déjeuner.'],['Berangkat','Je pars à huit heures.']]);

addTopic('Prancis','Pemula','prancis-makanan','Memesan makanan',
  'Memesan makanan dan minuman dengan bentuk yang sopan.',
  '“Je voudrais …, s’il vous plaît” berarti “Saya ingin …, tolong”. Tambahkan un, une, atau jumlah sebelum benda, misalnya un sandwich dan une soupe.',
  'Bonjour, je voudrais une soupe et un verre d’eau, s’il vous plaît. Halo, saya ingin satu porsi sup dan segelas air.',
  ['Sapa petugas dengan bonjour.','Mulai pesanan dengan je voudrais, lalu sebut makanan.','Gunakan et untuk menambah minuman dan akhiri dengan s’il vous plaît.'],
  'Saat memesan segelas air, ucapkan un verre d’eau. Bunyi awal eau membuat de disingkat menjadi d’.',
  ['Bagaimana memesan satu porsi sup?',['Je voudrais une soupe, s’il vous plaît.','Je cherche la gare, s’il vous plaît.'],['Tepat. Je voudrais membuka pesanan dengan sopan.','Kalimat itu mengatakan bahwa Anda sedang mencari stasiun.'],0],
  [['Apa arti un verre d’eau?',['Segelas air','Semangkuk sup'],0,'Verre berarti gelas.'],['Kata apa yang berarti “dan” pada contoh?',['Et','À'],0,'Et menghubungkan makanan dan minuman.']],
  'fr-FR',[['Pesanan lengkap','Bonjour, je voudrais une soupe et un verre d’eau, s’il vous plaît.'],['Satu sandwich','Je voudrais un sandwich, s’il vous plaît.']]);

addTopic('Prancis','Pemula','prancis-arah','Menanyakan arah',
  'Menanyakan lokasi dan memahami instruksi lurus, kiri, dan kanan.',
  '“Excusez-moi, où est … ?” menanyakan lokasi dengan sopan. “Allez tout droit” berarti jalan lurus, “tournez à gauche” berarti belok kiri, dan “tournez à droite” berarti belok kanan.',
  'Excusez-moi, où est la gare ? Allez tout droit, puis tournez à gauche. Permisi, di mana stasiun? Jalan lurus, lalu belok kiri.',
  ['Gunakan excusez-moi untuk menarik perhatian dengan sopan.','Sebut tujuan setelah où est, misalnya la gare.','Ikuti instruksi sesuai urutan. Puis menandai langkah berikutnya.'],
  'Tout droit berarti lurus. À droite berarti ke kanan. Perhatikan seluruh frasa karena bunyinya mirip.',
  ['Anda mendengar “tournez à droite”. Apa yang dilakukan?',['Jalan lurus','Belok kanan'],['Jalan lurus adalah allez tout droit.','Tepat. À droite berarti ke kanan.'],1],
  [['Apa arti “Où est la gare ?”',['Di mana stasiun?','Kapan kereta berangkat?'],0,'Où menanyakan tempat.'],['Apa langkah pertama pada “Allez tout droit, puis tournez à gauche”?',['Jalan lurus','Belok kiri'],0,'Puis menunjukkan langkah setelah berjalan lurus.']],
  'fr-FR',[['Tanya lokasi','Excusez-moi, où est la gare ?'],['Petunjuk arah','Allez tout droit, puis tournez à gauche.'],['Belok kanan','Tournez à droite.']]);

const prerequisiteSequences = [
  ['mandarin','mandarin-sapaan','mandarin-jam','mandarin-tanggal','mandarin-hanzi','mandarin-keluarga','mandarin-makanan','mandarin-arah'],
  ['inggris','inggris-keluarga','inggris-rutinitas','inggris-jadwal','inggris-arah','inggris-belanja'],
  ['prancis','prancis-angka','prancis-artikel','prancis-etre-avoir','prancis-rutinitas','prancis-makanan','prancis-arah'],
  ['fisika-vektor-gerak','fisika-newton'],
  ['kimia-atom','kimia-ikatan'],
  ['matematika-barisan','matematika-bunga'],
  ['mtl-polinomial','mtl-matriks-transformasi','mtl-vektor','mtl-trigonometri'],
  ['mtl-elips','mtl-distribusi-peluang','mtl-limit','mtl-turunan','mtl-integral']
];
const curriculumOrder = new Map(prerequisiteSequences.flatMap(sequence => sequence.map((id, index) => [id, index])));
lessons.push(...plannedModules);
for (const lesson of lessons) {
  if (curriculumOrder.has(lesson.id)) lesson.order = curriculumOrder.get(lesson.id);
}
