addDepth({
  'matematika': {
    explain: [
      'Ada tiga sifat yang paling sering dipakai untuk basis yang sama. Perkalian: aᵐ × aⁿ = aᵐ⁺ⁿ. Pembagian: aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0). Pangkat dari pangkat: (aᵐ)ⁿ = aᵐˣⁿ, jadi pangkatnya dikalikan.',
      'Dari sifat pembagian, a⁰ = 1 untuk a ≠ 0 karena aⁿ ÷ aⁿ = 1. Pangkat negatif berarti kebalikan: a⁻ⁿ = 1/aⁿ, misalnya 2⁻³ = 1/8.',
      'Pola yang berlipat tetap ditulis sebagai nilai awal × faktorⁿ. Faktor 2 berarti berlipat dua setiap langkah, faktor 3 berlipat tiga, dan n adalah banyak langkah yang sudah terjadi.'
    ],
    examples: [
      ['Sederhanakan (3² × 3⁵) ÷ 3⁴.', ['Kalikan dulu: 3² × 3⁵ = 3²⁺⁵ = 3⁷.', 'Bagi: 3⁷ ÷ 3⁴ = 3⁷⁻⁴ = 3³.', 'Hitung: 3³ = 27.']],
      ['Bakteri berjumlah 100 dan berlipat tiga setiap jam. Berapa jumlahnya setelah 4 jam?', ['Nilai awal 100, faktor 3, banyak langkah 4.', 'Jumlah = 100 × 3⁴.', '3⁴ = 81, jadi jumlahnya 100 × 81 = 8.100 bakteri.']]
    ],
    summary: ['aⁿ berarti a dikalikan sebanyak n faktor.', 'Basis sama: kali berarti pangkat dijumlah, bagi berarti pangkat dikurangi, pangkat dari pangkat berarti dikali.', 'a⁰ = 1 dan a⁻ⁿ = 1/aⁿ untuk a ≠ 0.', 'Pertumbuhan berlipat: nilai awal × faktorⁿ.'],
    quiz: [
      ['Bentuk sederhana dari 2⁷ ÷ 2³ adalah …', ['2⁴', '2¹⁰', '2²¹'], 0, 'Pembagian basis sama: kurangi pangkatnya, 7 − 3 = 4.'],
      ['Nilai (2³)² adalah …', ['32', '64', '12'], 1, 'Pangkat dari pangkat dikalikan: (2³)² = 2⁶ = 64.'],
      ['Nilai 5⁰ adalah …', ['0', '5', '1'], 2, 'Setiap bilangan bukan nol berpangkat 0 bernilai 1.']
    ]
  },
  'matematika-trigonometri': {
    explain: [
      'Sebelum memilih rumus, beri nama sisi segitiga dari sudut θ yang dibicarakan. Sisi miring selalu berhadapan dengan sudut siku-siku dan paling panjang. Sisi depan berhadapan dengan θ. Sisi samping menempel pada θ, tetapi bukan sisi miring.',
      'Singkatan SinDeMi, CosSaMi, TanDeSa membantu mengingat: sin = depan/miring, cos = samping/miring, tan = depan/samping. Jika satu sisi belum diketahui, cari dulu dengan teorema Pythagoras: miring² = depan² + samping².',
      'Beberapa sudut istimewa sering dipakai: sin 30° = 1/2, cos 60° = 1/2, dan tan 45° = 1. Dengan nilai ini, panjang sisi dapat dihitung tanpa kalkulator.'
    ],
    examples: [
      ['Segitiga siku-siku memiliki sisi depan 5 dan sisi samping 12 terhadap sudut θ. Tentukan sin θ.', ['Sisi miring belum diketahui. Pythagoras: miring² = 5² + 12² = 25 + 144 = 169, jadi miring = 13.', 'sin θ = depan/miring = 5/13.']],
      ['Tangga sepanjang 6 m bersandar ke dinding dan membentuk sudut 30° dengan tanah. Berapa tinggi ujung tangga di dinding?', ['Tinggi adalah sisi depan sudut 30°, dan panjang tangga adalah sisi miring.', 'Gunakan sin: sin 30° = tinggi/6.', '1/2 = tinggi/6, jadi tinggi = 3 m.']]
    ],
    summary: ['Beri nama sisi dari sudut θ: depan, samping, dan miring.', 'sin = depan/miring, cos = samping/miring, tan = depan/samping.', 'Cari sisi yang belum diketahui dengan Pythagoras.', 'Sudut istimewa: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.'],
    quiz: [
      ['Terhadap θ, sisi depan 8 dan sisi miring 10. Berapa sin θ?', ['8/10', '6/10', '8/6'], 0, 'sin = depan/miring = 8/10 = 4/5.'],
      ['Sisi depan 6 dan sisi samping 8. Berapa panjang sisi miring?', ['14', '10', '12'], 1, '√(6² + 8²) = √100 = 10.'],
      ['Benang layang-layang sepanjang 20 m lurus dan membentuk sudut 30° dengan tanah. Berapa ketinggian layang-layang dari tangan?', ['20 m', '17 m', '10 m'], 2, 'Tinggi = 20 × sin 30° = 20 × 1/2 = 10 m.']
    ]
  },
  'matematika-wajib-kelas-11-matriks-untuk-penyajian-data': {
    explain: [
      'Ukuran atau ordo matriks ditulis banyak baris × banyak kolom. Matriks dengan 2 baris dan 3 kolom berordo 2 × 3. Entri pada baris i dan kolom j ditulis aᵢⱼ, jadi a₂₁ berarti baris 2 kolom 1.',
      'Matriks merapikan data tabel. Jika baris mewakili kelas dan kolom mewakili hari, setiap angka langsung terbaca sebagai milik kelas tertentu pada hari tertentu. Jumlah satu baris memberi total satu kelas, dan jumlah satu kolom memberi total satu hari.',
      'Dua matriks berordo sama dapat dijumlahkan dengan menjumlahkan entri yang posisinya sama. Cara ini cocok untuk menggabungkan data dua minggu yang susunannya sama.'
    ],
    examples: [
      ['A = [[4, 0, 6], [1, 3, 5]]. Tentukan ordo A dan entri a₂₃.', ['Hitung baris: ada 2. Hitung kolom: ada 3. Ordo A adalah 2 × 3.', 'a₂₃ berarti baris 2 kolom 3. Baris 2 berisi 1, 3, 5, dan entri ketiganya 5.']],
      ['Penjualan minggu 1 adalah [[2, 5], [4, 1]] dan minggu 2 adalah [[3, 1], [0, 6]], dengan baris = toko dan kolom = produk. Berapa total penjualan toko 2 untuk produk 2 selama dua minggu?', ['Ambil entri baris 2 kolom 2 dari kedua matriks: 1 dan 6.', 'Jumlahkan: 1 + 6 = 7.', 'Cara lain: jumlahkan kedua matriks menjadi [[5, 6], [4, 7]], lalu baca baris 2 kolom 2, yaitu 7.']]
    ],
    summary: ['Ordo = banyak baris × banyak kolom.', 'Pada aᵢⱼ, indeks pertama menunjukkan baris dan indeks kedua kolom.', 'Jumlah satu baris atau satu kolom memberi total satu kategori.', 'Penjumlahan matriks: entri seposisi dijumlahkan, dan ordonya harus sama.'],
    quiz: [
      ['Matriks dengan 3 baris dan 2 kolom berordo …', ['2 × 3', '3 × 2', '6'], 1, 'Ordo ditulis baris × kolom, jadi 3 × 2.'],
      ['B = [[1, 8], [6, 2], [9, 4]]. Berapa b₃₁?', ['9', '8', '4'], 0, 'Baris 3 berisi 9, 4. Kolom 1 dari baris itu adalah 9.'],
      ['[[1, 2], [3, 4]] + [[5, 0], [1, 2]] = …', ['[[6, 2], [4, 6]]', '[[5, 0], [3, 8]]', '[[6, 4], [2, 6]]'], 0, 'Jumlahkan entri seposisi: 1 + 5, 2 + 0, 3 + 1, dan 4 + 2.']
    ]
  },
  'matematika-wajib-kelas-10-persamaan-dan-pertidaksamaan': {
    explain: [
      'Untuk menyelesaikan persamaan linear, lakukan operasi yang sama pada kedua ruas sampai x tinggal sendiri. Misalnya 2x + 5 = 13: kurangi 5 di kedua ruas sehingga 2x = 8, lalu bagi 2 sehingga x = 4. Periksa dengan memasukkan kembali: 2(4) + 5 = 13.',
      'Pertidaksamaan diselesaikan dengan cara yang sama, ditambah satu aturan: jika kedua ruas dikali atau dibagi bilangan negatif, tandanya dibalik (< menjadi >, ≤ menjadi ≥). Alasannya, 2 < 5 tetapi −2 > −5.',
      'Jawaban pertidaksamaan berupa rentang, bukan satu angka. x < 2 berarti semua bilangan yang lebih kecil dari 2, dan 2 sendiri tidak termasuk. Pada garis bilangan, < dan > digambar dengan bulatan kosong, sedangkan ≤ dan ≥ dengan bulatan penuh.'
    ],
    examples: [
      ['Selesaikan 3x − 7 = 11.', ['Tambahkan 7 di kedua ruas: 3x = 18.', 'Bagi kedua ruas dengan 3: x = 6.', 'Periksa: 3(6) − 7 = 11. Benar.']],
      ['Selesaikan 5 − 3x ≤ 14.', ['Kurangi 5 di kedua ruas: −3x ≤ 9.', 'Bagi dengan −3 dan balik tandanya: x ≥ −3.', 'Periksa dengan x = 0: 5 − 0 = 5 ≤ 14. Benar, dan 0 memang ≥ −3.']]
    ],
    summary: ['Lakukan operasi yang sama pada kedua ruas.', 'Kali atau bagi dengan bilangan negatif berarti tanda pertidaksamaan dibalik.', 'Jawaban pertidaksamaan berupa rentang nilai.', 'Selalu periksa jawaban dengan memasukkannya kembali.'],
    quiz: [
      ['Solusi 2x + 5 = 17 adalah …', ['x = 11', 'x = 6', 'x = 8'], 1, '2x = 12, jadi x = 6.'],
      ['Solusi −4x < 20 adalah …', ['x < −5', 'x > −5', 'x > 5'], 1, 'Bagi dengan −4 dan balik tandanya: x > −5.'],
      ['Untuk x ≥ 3, mana yang benar tentang angka 3?', ['3 termasuk jawaban', '3 tidak termasuk jawaban', 'Hanya 3 yang termasuk jawaban'], 0, 'Tanda ≥ berarti lebih dari atau sama dengan, jadi 3 termasuk.']
    ]
  },
  'matematika-wajib-kelas-10-sistem-pertidaksamaan-linear-dua-variabel': {
    explain: [
      'Untuk menggambar daerah satu pertidaksamaan, gambar dulu garis batasnya dengan mengganti tanda menjadi =. Contoh x + y ≤ 4: garis x + y = 4 melalui (4, 0) dan (0, 4). Garis digambar penuh untuk ≤ atau ≥, dan putus-putus untuk < atau >.',
      'Lalu uji satu titik yang tidak berada di garis, biasanya (0, 0). Jika titik uji memenuhi, daerah penyelesaian adalah sisi yang memuat titik itu. Jika tidak, daerahnya adalah sisi seberang.',
      'Untuk sistem, ulangi langkah itu pada setiap pertidaksamaan. Daerah penyelesaian adalah bagian yang memenuhi semua pertidaksamaan sekaligus. Titik-titik sudut daerah ini nanti dipakai dalam program linear untuk mencari nilai maksimum atau minimum.'
    ],
    examples: [
      ['Tentukan daerah penyelesaian 2x + 3y ≥ 12.', ['Garis batas 2x + 3y = 12. Jika x = 0 maka y = 4, dan jika y = 0 maka x = 6. Hubungkan (0, 4) dan (6, 0) dengan garis penuh.', 'Uji (0, 0): 0 ≥ 12 salah.', 'Jadi daerahnya adalah sisi yang tidak memuat (0, 0), yaitu di atas garis.']],
      ['Apakah titik (2, 3) memenuhi sistem x + 2y ≤ 10, 3x + y ≤ 9, x ≥ 0, y ≥ 0?', ['x + 2y = 2 + 6 = 8 ≤ 10. Memenuhi.', '3x + y = 6 + 3 = 9 ≤ 9. Memenuhi, karena titik pada garis ikut dihitung untuk tanda ≤.', 'x dan y tidak negatif. Semua terpenuhi, jadi (2, 3) berada di daerah penyelesaian.']]
    ],
    summary: ['Gambar garis batas dengan mengganti tanda menjadi =.', 'Garis penuh untuk ≤ atau ≥, putus-putus untuk < atau >.', 'Uji titik (0, 0) untuk memilih sisi yang benar.', 'Daerah penyelesaian sistem memenuhi semua pertidaksamaan sekaligus.'],
    quiz: [
      ['Garis batas x + y < 5 digambar …', ['Putus-putus', 'Penuh', 'Tidak perlu digambar'], 0, 'Tanda < tidak memuat titik pada garis, jadi garisnya putus-putus.'],
      ['Garis 3x + 2y = 12 memotong sumbu x di titik …', ['(0, 6)', '(4, 0)', '(6, 0)'], 1, 'Saat y = 0, 3x = 12 sehingga x = 4.'],
      ['Uji (0, 0) pada x + y ≤ 4 menghasilkan 0 ≤ 4, yang benar. Daerah penyelesaiannya adalah …', ['Sisi yang memuat (0, 0)', 'Sisi yang tidak memuat (0, 0)', 'Hanya garisnya'], 0, 'Titik uji memenuhi, jadi sisi yang memuatnya adalah daerah penyelesaian.']
    ]
  },
  'matematika-wajib-kelas-10-fungsi-kuadrat-dan-eksponensial': {
    explain: [
      'Fungsi kuadrat berbentuk f(x) = ax² + bx + c dengan a ≠ 0. Grafiknya parabola: terbuka ke atas jika a > 0 dan ke bawah jika a < 0. Titik puncaknya berada di x = −b/(2a), dan c adalah titik potong dengan sumbu y.',
      'Fungsi eksponensial berbentuk f(x) = k · aˣ dengan a > 0 dan a ≠ 1. Setiap x naik 1, nilainya dikali a. Jika a > 1, grafiknya naik makin curam (pertumbuhan). Jika 0 < a < 1, grafiknya turun mendekati nol (peluruhan).',
      'Cara cepat membedakan dari tabel: hitung rasio dan selisih nilai berurutan. Jika rasionya tetap, polanya eksponensial. Jika selisih dari selisihnya (selisih kedua) tetap, polanya kuadrat.'
    ],
    examples: [
      ['Tentukan titik puncak f(x) = x² − 6x + 5.', ['a = 1 dan b = −6, jadi x puncak = −(−6)/(2 · 1) = 3.', 'f(3) = 9 − 18 + 5 = −4.', 'Puncaknya (3, −4). Karena a > 0, parabola terbuka ke atas dan −4 adalah nilai minimum.']],
      ['Untuk x = 0, 1, 2, 3, nilai y adalah 5, 10, 20, 40. Kuadrat atau eksponensial?', ['Rasio berurutan: 10/5 = 2, 20/10 = 2, 40/20 = 2. Rasionya tetap.', 'Jadi polanya eksponensial, yaitu y = 5 · 2ˣ.']]
    ],
    summary: ['Fungsi kuadrat: ax² + bx + c, grafiknya parabola.', 'Tanda a menentukan parabola terbuka ke atas atau ke bawah, dan puncaknya di x = −b/(2a).', 'Fungsi eksponensial: x berada di pangkat, dan nilainya dikali faktor tetap setiap langkah.', 'Rasio tetap berarti eksponensial, selisih kedua tetap berarti kuadrat.'],
    quiz: [
      ['Parabola y = −2x² + 3 terbuka ke …', ['Atas', 'Bawah', 'Kanan'], 1, 'a = −2 negatif, jadi parabola terbuka ke bawah.'],
      ['Sumbu simetri y = x² + 4x + 1 adalah …', ['x = −2', 'x = 2', 'x = 4'], 0, 'x = −b/(2a) = −4/2 = −2.'],
      ['Nilai y berurutan 3, 6, 12, 24. Polanya …', ['Kuadrat', 'Linear', 'Eksponensial'], 2, 'Rasio berurutan selalu 2, ciri pola eksponensial.']
    ]
  },
  'matematika-wajib-kelas-10-statistika-dan-peluang-dasar': {
    explain: [
      'Langkah pertama hampir selalu mengurutkan data. Jika banyak data n ganjil, median adalah data ke-(n + 1)/2. Jika n genap, median adalah rata-rata dua data di tengah.',
      'Rata-rata memakai semua nilai, sehingga mudah tertarik oleh nilai ekstrem (pencilan). Median hanya melihat posisi tengah, sehingga lebih stabil. Contohnya gaji 3, 3, 4, 4, dan 50 juta: rata-ratanya 12,8 juta, tetapi mediannya 4 juta, yang lebih menggambarkan kebanyakan orang.',
      'Modus bisa lebih dari satu, atau tidak ada jika semua nilai muncul sama sering. Modus juga satu-satunya ukuran yang bisa dipakai untuk data kategori, misalnya warna favorit.'
    ],
    examples: [
      ['Nilai ulangan: 7, 9, 6, 8, 9, 5, 9. Tentukan rata-rata, median, dan modus.', ['Urutkan: 5, 6, 7, 8, 9, 9, 9. Banyak data n = 7.', 'Rata-rata = (5 + 6 + 7 + 8 + 9 + 9 + 9) ÷ 7 = 53 ÷ 7 ≈ 7,57.', 'Median = data ke-(7 + 1)/2 = data ke-4, yaitu 8.', 'Modus = 9, karena muncul tiga kali.']],
      ['Rata-rata nilai 4 siswa adalah 70. Satu siswa lagi bergabung dengan nilai 80. Berapa rata-rata baru?', ['Jumlah nilai awal = 4 × 70 = 280.', 'Jumlah baru = 280 + 80 = 360, dengan banyak data 5.', 'Rata-rata baru = 360 ÷ 5 = 72.']]
    ],
    summary: ['Urutkan data sebelum mencari median.', 'Rata-rata = jumlah data ÷ banyak data.', 'Median lebih tahan terhadap pencilan daripada rata-rata.', 'Modus adalah nilai yang paling sering muncul, dan bisa lebih dari satu.'],
    quiz: [
      ['Modus data 4, 7, 7, 2, 4, 7 adalah …', ['4', '7', '2'], 1, '7 muncul tiga kali, paling sering.'],
      ['Rata-rata 3 bilangan adalah 10. Berapa jumlah ketiganya?', ['30', '13', '10'], 0, 'Jumlah = rata-rata × banyak data = 10 × 3 = 30.'],
      ['Data penghasilan memiliki satu nilai yang sangat besar. Ukuran pemusatan yang lebih mewakili adalah …', ['Rata-rata', 'Median', 'Jumlah data'], 1, 'Median tidak terpengaruh besarnya pencilan.']
    ]
  },
  'matematika-wajib-kelas-10-kuartil-dan-box-plot': {
    explain: [
      'Cara yang dipakai di modul ini: urutkan data, cari median, lalu bagi data menjadi separuh bawah dan separuh atas. Jika n ganjil, median tidak dimasukkan ke kedua separuh. Q1 adalah median separuh bawah, dan Q3 adalah median separuh atas.',
      'JAK = Q3 − Q1 mengukur sebaran 50% data di tengah. Suatu nilai biasanya dicurigai sebagai pencilan jika lebih kecil dari Q1 − 1,5 × JAK atau lebih besar dari Q3 + 1,5 × JAK.',
      'Cara membaca box plot: garis di dalam kotak adalah median, tepi kotak adalah Q1 dan Q3, dan garis kumis menjulur ke minimum dan maksimum. Kotak yang panjang berarti data tengah menyebar lebar. Jika median lebih dekat ke Q1, data cenderung menumpuk di nilai kecil.'
    ],
    examples: [
      ['Tentukan Q1, Q2, dan Q3 dari data 3, 5, 6, 8, 9, 11, 14.', ['Data sudah urut dan n = 7. Median (Q2) = data ke-4 = 8.', 'Separuh bawah tanpa median: 3, 5, 6, jadi Q1 = 5.', 'Separuh atas: 9, 11, 14, jadi Q3 = 11. JAK = 11 − 5 = 6.']],
      ['Dengan Q1 = 5 dan Q3 = 11, apakah nilai 25 termasuk pencilan?', ['JAK = 6, dan 1,5 × JAK = 9.', 'Batas atas = Q3 + 9 = 20.', '25 > 20, jadi 25 termasuk pencilan.']]
    ],
    summary: ['Q1, Q2, dan Q3 membagi data terurut menjadi empat bagian.', 'JAK = Q3 − Q1 mengukur sebaran data tengah.', 'Pencilan: di bawah Q1 − 1,5 × JAK atau di atas Q3 + 1,5 × JAK.', 'Box plot: kotak dari Q1 sampai Q3, garis tengah median, kumis ke minimum dan maksimum.'],
    quiz: [
      ['Data 1, 2, 4, 6, 7, 9, 10. Berapa Q1?', ['2', '4', '1,5'], 0, 'Median adalah data ke-4, yaitu 6. Separuh bawah 1, 2, 4 memiliki median 2.'],
      ['Garis di dalam kotak box plot menunjukkan …', ['Rata-rata', 'Median', 'Modus'], 1, 'Garis tengah kotak adalah median (Q2).'],
      ['Q1 = 10 dan Q3 = 16. Batas atas pencilan adalah …', ['25', '22', '19'], 0, 'JAK = 6 dan 1,5 × 6 = 9, jadi batas atasnya 16 + 9 = 25.']
    ]
  },
  'matematika-barisan': {
    explain: [
      'Suku ke-n barisan aritmetika adalah Uₙ = a + (n − 1)b, dengan a suku pertama dan b beda. Jumlah n suku pertama adalah Sₙ = n/2 × (a + Uₙ), atau Sₙ = n/2 × (2a + (n − 1)b).',
      'Suku ke-n barisan geometri adalah Uₙ = a · rⁿ⁻¹, dengan r rasio. Jumlah n suku pertama adalah Sₙ = a(rⁿ − 1)/(r − 1) untuk r ≠ 1.',
      'Cara mengenali: kurangkan suku-suku berurutan. Jika selisihnya tetap, barisannya aritmetika. Jika tidak, bagi suku-suku berurutan. Jika hasil baginya tetap, barisannya geometri.'
    ],
    examples: [
      ['Barisan 5, 9, 13, … Tentukan U₂₀ dan S₂₀.', ['a = 5 dan b = 9 − 5 = 4.', 'U₂₀ = 5 + 19 × 4 = 81.', 'S₂₀ = 20/2 × (5 + 81) = 10 × 86 = 860.']],
      ['Barisan 3, 6, 12, … Tentukan U₆ dan jumlah 6 suku pertama.', ['a = 3 dan r = 6/3 = 2.', 'U₆ = 3 × 2⁵ = 96.', 'S₆ = 3(2⁶ − 1)/(2 − 1) = 3 × 63 = 189.']]
    ],
    summary: ['Aritmetika: beda tetap, Uₙ = a + (n − 1)b.', 'Geometri: rasio tetap, Uₙ = a · rⁿ⁻¹.', 'Barisan adalah daftar suku, sedangkan deret adalah jumlah suku-sukunya.', 'Aritmetika: Sₙ = n/2 × (a + Uₙ). Geometri: Sₙ = a(rⁿ − 1)/(r − 1).'],
    quiz: [
      ['Suku ke-10 dari barisan 2, 5, 8, … adalah …', ['29', '32', '30'], 0, 'U₁₀ = 2 + 9 × 3 = 29.'],
      ['Rasio barisan 81, 27, 9, … adalah …', ['3', '1/3', '−54'], 1, '27/81 = 1/3.'],
      ['Jumlah 10 suku pertama barisan 1, 2, 3, … adalah …', ['55', '45', '100'], 0, 'S₁₀ = 10/2 × (1 + 10) = 55.']
    ]
  },
  'matematika-bunga': {
    explain: [
      'Rumus bunga majemuk adalah Mₙ = M₀(1 + i)ⁿ, dengan M₀ modal awal, i suku bunga per periode dalam bentuk desimal, dan n banyak periode. Bandingkan dengan bunga tunggal, yang bunganya selalu dihitung dari modal awal: Mₙ = M₀(1 + n · i).',
      'Perhatikan satuan periode. Bunga 12% per tahun yang dihitung bulanan berarti i = 1% per bulan, dan 2 tahun berarti n = 24 periode.',
      'Anuitas adalah pembayaran tetap setiap periode, misalnya cicilan bulanan. Setiap angsuran terdiri dari bunga dan pokok. Di awal, bagian bunganya besar karena sisa pinjaman masih besar. Makin lama, bagian bunga mengecil dan bagian pokok membesar, walaupun total angsurannya tetap.'
    ],
    examples: [
      ['Modal Rp2.000.000 dengan bunga majemuk 5% per tahun. Berapa saldo setelah 3 tahun?', ['M₀ = 2.000.000, i = 0,05, dan n = 3.', '(1,05)³ = 1,157625.', 'M₃ = 2.000.000 × 1,157625 = Rp2.315.250.']],
      ['Pinjaman Rp10.000.000 dengan bunga 1% per bulan dicicil secara anuitas Rp1.000.000 per bulan. Berapa bagian pokok pada angsuran pertama?', ['Bunga bulan pertama = 1% × 10.000.000 = Rp100.000.', 'Pokok = angsuran − bunga = 1.000.000 − 100.000 = Rp900.000.', 'Sisa pinjaman menjadi Rp9.100.000, sehingga bunga bulan berikutnya lebih kecil.']]
    ],
    summary: ['Bunga majemuk: Mₙ = M₀(1 + i)ⁿ, bunga dihitung dari saldo terbaru.', 'Bunga tunggal: Mₙ = M₀(1 + n · i), bunga selalu dari modal awal.', 'Samakan satuan periode untuk i dan n.', 'Anuitas = bunga + pokok. Bagian bunga mengecil dari waktu ke waktu.'],
    quiz: [
      ['Rp1.000.000 dengan bunga tunggal 10% per tahun. Berapa saldo setelah 2 tahun?', ['Rp1.200.000', 'Rp1.210.000', 'Rp1.100.000'], 0, 'Bunga tunggal: 1.000.000 × (1 + 2 × 0,1) = 1.200.000.'],
      ['Bunga 6% per tahun dihitung bulanan. Berapa suku bunga per bulan?', ['6%', '0,5%', '2%'], 1, '6% ÷ 12 bulan = 0,5% per bulan.'],
      ['Dalam anuitas, seiring waktu bagian bunga dari angsuran …', ['Makin besar', 'Tetap', 'Makin kecil'], 2, 'Bunga dihitung dari sisa pinjaman yang terus berkurang.']
    ]
  },
  'matematika-wajib-kelas-11-komposisi-dan-invers-fungsi': {
    explain: [
      'Baca (f ∘ g)(x) sebagai f(g(x)): kerjakan g dulu, lalu hasilnya dimasukkan ke f. Urutannya penting, karena umumnya f(g(x)) ≠ g(f(x)).',
      'Untuk mencari rumus komposisi, ganti setiap x pada fungsi luar dengan seluruh rumus fungsi dalam. Contoh f(x) = 2x + 3 dan g(x) = x²: f(g(x)) = 2x² + 3, sedangkan g(f(x)) = (2x + 3)².',
      'Untuk mencari invers f⁻¹: tulis y = f(x), selesaikan untuk x, lalu tukar nama variabelnya. Untuk memeriksa, f(f⁻¹(x)) harus kembali ke x. Fungsi punya invers hanya jika setiap keluaran berasal dari tepat satu masukan.'
    ],
    examples: [
      ['f(x) = x + 4 dan g(x) = 3x. Tentukan (f ∘ g)(x) dan (g ∘ f)(x).', ['(f ∘ g)(x) = f(3x) = 3x + 4.', '(g ∘ f)(x) = g(x + 4) = 3(x + 4) = 3x + 12.', 'Hasilnya berbeda, jadi urutan komposisi penting.']],
      ['Tentukan invers f(x) = (x − 1)/2.', ['Tulis y = (x − 1)/2.', 'Kalikan 2: 2y = x − 1, lalu tambah 1: x = 2y + 1.', 'Tukar variabel: f⁻¹(x) = 2x + 1. Cek: f⁻¹(3) = 7 dan f(7) = 3.']]
    ],
    summary: ['(f ∘ g)(x) = f(g(x)): fungsi dalam dikerjakan lebih dulu.', 'Urutan komposisi umumnya tidak bisa ditukar.', 'Invers: tulis y = f(x), selesaikan untuk x, lalu tukar variabel.', 'Periksa invers dengan f(f⁻¹(x)) = x.'],
    quiz: [
      ['f(x) = x − 2 dan g(x) = 5x. (f ∘ g)(x) = …', ['5x − 2', '5x − 10', 'x + 3'], 0, 'Masukkan g ke f: 5x − 2.'],
      ['Invers f(x) = 3x − 6 adalah …', ['(x + 6)/3', '3x + 6', '(x − 6)/3'], 0, 'y = 3x − 6 menjadi x = (y + 6)/3, lalu tukar variabel.'],
      ['f(x) = x + 1 dan g(x) = x². Nilai g(f(2)) adalah …', ['5', '9', '4'], 1, 'f(2) = 3, lalu g(3) = 9.']
    ]
  },
  'matematika-wajib-kelas-11-transformasi-fungsi': {
    explain: [
      'Translasi vertikal: y = f(x) + k menggeser grafik k satuan ke atas, atau ke bawah jika k negatif. Translasi horizontal: y = f(x − h) menggeser grafik h satuan ke kanan, sehingga f(x + 2) justru bergeser 2 satuan ke kiri.',
      'Refleksi: y = −f(x) mencerminkan grafik terhadap sumbu x, dan y = f(−x) terhadap sumbu y. Dilatasi: y = a · f(x) dengan a > 1 meregangkan grafik secara vertikal, dan 0 < a < 1 memampatkannya.',
      'Untuk parabola y = a(x − h)² + k, puncaknya langsung terbaca di (h, k). Jika a negatif, parabola terbuka ke bawah.'
    ],
    examples: [
      ['Grafik y = x² digeser 4 satuan ke kiri dan 3 satuan ke bawah. Tentukan persamaan dan puncaknya.', ['Geser 4 ke kiri: ganti x dengan x + 4, menjadi (x + 4)².', 'Geser 3 ke bawah: kurangi 3, menjadi y = (x + 4)² − 3.', 'Puncak (h, k) = (−4, −3).']],
      ['Apa yang terjadi pada y = x² jika diubah menjadi y = −2x²?', ['Faktor 2 meregangkan grafik secara vertikal, sehingga parabola tampak lebih ramping.', 'Tanda negatif mencerminkan grafik terhadap sumbu x, sehingga parabola terbuka ke bawah.', 'Puncaknya tetap di (0, 0).']]
    ],
    summary: ['f(x) + k: geser vertikal sebesar k.', 'f(x − h): geser h satuan ke kanan. f(x + h): geser ke kiri.', '−f(x): cermin terhadap sumbu x. f(−x): cermin terhadap sumbu y.', 'Puncak y = a(x − h)² + k adalah (h, k).'],
    quiz: [
      ['y = f(x − 5) adalah grafik f yang digeser …', ['5 satuan ke kiri', '5 satuan ke kanan', '5 satuan ke atas'], 1, 'f(x − h) bergeser h satuan ke kanan.'],
      ['Puncak y = (x − 1)² − 4 adalah …', ['(1, −4)', '(−1, −4)', '(1, 4)'], 0, 'Bentuk a(x − h)² + k memberi puncak (h, k) = (1, −4).'],
      ['y = −f(x) adalah pencerminan grafik f terhadap …', ['Sumbu y', 'Sumbu x', 'Garis y = x'], 1, 'Semua nilai y berganti tanda, jadi grafik dicerminkan terhadap sumbu x.']
    ]
  },
  'matematika-wajib-kelas-11-lingkaran': {
    explain: [
      'Sudut pusat adalah sudut yang titik sudutnya di pusat lingkaran. Sudut keliling titik sudutnya berada pada lingkaran. Jika keduanya menghadap busur yang sama, sudut keliling = 1/2 × sudut pusat.',
      'Akibatnya, semua sudut keliling yang menghadap busur yang sama besarnya sama. Pada segiempat tali busur, yaitu segiempat yang keempat titik sudutnya berada pada lingkaran, sudut-sudut yang berhadapan berjumlah 180°.',
      'Panjang busur dan luas juring sebanding dengan sudut pusat α: panjang busur = (α/360°) × 2πr dan luas juring = (α/360°) × πr².'
    ],
    examples: [
      ['Sudut keliling ACB = 35°. Berapa sudut pusat AOB yang menghadap busur yang sama?', ['Sudut pusat = 2 × sudut keliling.', 'AOB = 2 × 35° = 70°.']],
      ['Lingkaran berjari-jari 14 cm memiliki sudut pusat 90°. Hitung panjang busurnya dengan π = 22/7.', ['Keliling = 2 × 22/7 × 14 = 88 cm.', 'Bagian lingkaran = 90°/360° = 1/4.', 'Panjang busur = 1/4 × 88 = 22 cm.']]
    ],
    summary: ['Sudut keliling = 1/2 × sudut pusat yang menghadap busur sama.', 'Sudut keliling yang menghadap diameter selalu 90°.', 'Sudut berhadapan pada segiempat tali busur berjumlah 180°.', 'Panjang busur = (α/360°) × 2πr dan luas juring = (α/360°) × πr².'],
    quiz: [
      ['Pada segiempat tali busur ABCD, sudut A = 75°. Besar sudut C adalah …', ['105°', '75°', '150°'], 0, 'Sudut berhadapan berjumlah 180°, jadi 180° − 75° = 105°.'],
      ['Dua sudut keliling menghadap busur yang sama. Salah satunya 48°. Besar sudut yang lain adalah …', ['24°', '48°', '96°'], 1, 'Sudut keliling yang menghadap busur sama selalu sama besar.'],
      ['Jari-jari 7 cm dan sudut pusat 180°. Panjang busurnya dengan π = 22/7 adalah …', ['44 cm', '22 cm', '14 cm'], 1, 'Setengah keliling: 1/2 × 2 × 22/7 × 7 = 22 cm.']
    ]
  },
  'matematika-diagram-pencar': {
    explain: [
      'Untuk membuat diagram pencar, tentukan variabel x (sumbu mendatar) dan y (sumbu tegak), lalu gambar setiap pasangan data sebagai satu titik. Titik-titiknya tidak dihubungkan dengan garis.',
      'Selain arah (positif, negatif, atau tidak ada), perhatikan kekuatan asosiasi. Jika titik-titik rapat mengikuti pola garis, asosiasinya kuat. Jika menyebar lebar, asosiasinya lemah. Titik yang jauh dari pola titik lain disebut pencilan.',
      'Asosiasi bukan bukti sebab-akibat. Penjualan es krim dan kasus tenggelam sama-sama naik saat musim panas, tetapi es krim tidak menyebabkan orang tenggelam. Keduanya dipengaruhi variabel ketiga, yaitu cuaca panas.'
    ],
    examples: [
      ['Data jam belajar dan nilai: (1, 55), (2, 62), (3, 70), (4, 74), (5, 85). Jelaskan asosiasinya.', ['Saat x naik dari 1 ke 5, y naik dari 55 ke 85.', 'Titik-titiknya hampir membentuk garis lurus yang naik.', 'Asosiasinya positif dan kuat.']],
      ['Titik-titik (1, 7), (2, 3), (3, 8), (4, 2), (5, 6) tersebar. Apa kesimpulannya?', ['Ketika x naik, y kadang naik dan kadang turun.', 'Tidak terlihat pola naik atau turun.', 'Kesimpulannya, tidak ada asosiasi linear yang jelas.']]
    ],
    summary: ['Setiap pasangan data digambar sebagai satu titik.', 'Arah: positif (naik), negatif (turun), atau tidak ada pola.', 'Kekuatan: titik rapat berarti kuat, titik menyebar berarti lemah.', 'Asosiasi tidak sama dengan sebab-akibat.'],
    quiz: [
      ['Titik-titik rapat membentuk garis menurun menunjukkan asosiasi …', ['Positif kuat', 'Negatif kuat', 'Negatif lemah'], 1, 'Menurun berarti negatif, dan rapat berarti kuat.'],
      ['Titik yang letaknya jauh dari pola titik lain disebut …', ['Pencilan', 'Median', 'Gradien'], 0, 'Pencilan adalah data yang menyimpang jauh dari pola umum.'],
      ['Penjualan payung dan jumlah orang flu sama-sama naik saat musim hujan. Kesimpulan yang tepat adalah …', ['Payung menyebabkan flu', 'Ada variabel ketiga, yaitu musim hujan', 'Flu menyebabkan orang membeli payung'], 1, 'Asosiasi bisa muncul karena variabel ketiga, bukan sebab-akibat langsung.']
    ]
  },
  'matematika-wajib-kelas-12-asosiasi-dan-regresi-linear': {
    explain: [
      'Model regresi linear ditulis ŷ = a + bx. Topi pada ŷ menandakan nilai prediksi, bukan nilai sebenarnya. b adalah gradien: setiap x naik 1, prediksi y berubah sebesar b. a adalah nilai prediksi saat x = 0.',
      'Residual = nilai aktual − nilai prediksi. Residual positif berarti titik berada di atas garis, dan residual negatif berarti titik di bawah garis. Garis regresi kuadrat terkecil dipilih agar jumlah kuadrat residualnya sekecil mungkin.',
      'Hati-hati memprediksi di luar rentang data (ekstrapolasi). Jika data tinggi badan hanya untuk umur 6 sampai 12 tahun, model itu tidak bisa dipercaya untuk umur 40 tahun.'
    ],
    examples: [
      ['Model ŷ = 50 + 4x memprediksi nilai ujian dari jam belajar x. Seorang siswa belajar 6 jam dan mendapat 78. Hitung prediksi dan residualnya.', ['Prediksi: ŷ = 50 + 4 × 6 = 74.', 'Residual = aktual − prediksi = 78 − 74 = 4.', 'Residual positif, jadi nilai siswa itu 4 poin di atas prediksi model.']],
      ['Pada model ŷ = 120 − 8x, x adalah harga dalam ribu rupiah dan ŷ banyak barang terjual. Apa arti gradien −8?', ['Gradien menunjukkan perubahan ŷ untuk setiap kenaikan x sebesar 1.', 'Setiap harga naik Rp1.000, penjualan diprediksi turun 8 barang.']]
    ],
    summary: ['ŷ = a + bx: ŷ adalah prediksi, b gradien, dan a nilai saat x = 0.', 'Residual = aktual − prediksi.', 'Residual positif berarti titik di atas garis, negatif berarti di bawah garis.', 'Hindari memprediksi jauh di luar rentang data.'],
    quiz: [
      ['Model ŷ = 10 + 3x. Prediksi untuk x = 5 adalah …', ['25', '18', '13'], 0, '10 + 3 × 5 = 25.'],
      ['Sebuah titik berada di bawah garis regresi. Residualnya …', ['Positif', 'Nol', 'Negatif'], 2, 'Di bawah garis berarti nilai aktual lebih kecil dari prediksi, jadi residualnya negatif.'],
      ['Data umur 6–12 tahun dipakai untuk memprediksi tinggi orang berumur 40 tahun. Apa masalahnya?', ['Ekstrapolasi di luar rentang data', 'Gradiennya negatif', 'Residualnya nol'], 0, 'Model tidak teruji di luar rentang data yang dipakai untuk membuatnya.']
    ]
  },
  'matematika-wajib-kelas-12-aturan-pencacahan': {
    explain: [
      'Aturan perkalian: jika tahap pertama dapat dilakukan dengan m cara dan tahap kedua dengan n cara, keduanya bersama dapat dilakukan dengan m × n cara. Aturan ini berlaku untuk berapa pun banyak tahapnya.',
      'Aturan penjumlahan: jika harus memilih salah satu dari dua kelompok yang tidak tumpang tindih, banyak pilihannya m + n. Kata “dan” biasanya berarti kali, sedangkan “atau” berarti tambah.',
      'Faktorial n! = n × (n − 1) × … × 1 menghitung banyak cara menyusun n benda berbeda dalam satu baris, misalnya 4! = 24. Jika ada syarat seperti angka tidak boleh berulang, kurangi banyak pilihan pada tahap berikutnya.'
    ],
    examples: [
      ['Berapa banyak bilangan tiga angka berbeda yang dapat dibentuk dari angka 1, 2, 3, 4, dan 5?', ['Ratusan: 5 pilihan.', 'Puluhan: 4 pilihan, karena satu angka sudah dipakai.', 'Satuan: 3 pilihan. Totalnya 5 × 4 × 3 = 60 bilangan.']],
      ['Sebuah kode terdiri dari 1 huruf vokal (a, i, u, e, o) diikuti 2 angka dari 0–9 yang boleh berulang. Ada berapa kode?', ['Huruf: 5 pilihan.', 'Angka pertama: 10 pilihan, angka kedua: 10 pilihan.', 'Totalnya 5 × 10 × 10 = 500 kode.']]
    ],
    summary: ['Tahap yang semuanya dilakukan: kalikan banyak pilihannya.', 'Pilih salah satu dari kelompok terpisah: jumlahkan banyak pilihannya.', 'n! adalah banyak susunan n benda berbeda dalam satu baris.', 'Jika tidak boleh berulang, pilihan berkurang di setiap tahap.'],
    quiz: [
      ['Nilai 5! adalah …', ['120', '25', '60'], 0, '5 × 4 × 3 × 2 × 1 = 120.'],
      ['Dari 6 siswa akan dipilih ketua lalu wakil, dan keduanya orang berbeda. Banyak caranya …', ['30', '36', '12'], 0, 'Ketua 6 pilihan dan wakil 5 pilihan: 6 × 5 = 30.'],
      ['Ada 3 rute dari A ke B dan 4 rute dari B ke C. Banyak rute dari A ke C lewat B adalah …', ['7', '12', '34'], 1, 'Dua tahap berurutan: 3 × 4 = 12.']
    ]
  },
  'matematika-wajib-kelas-12-peluang-dasar': {
    explain: [
      'Ruang sampel S adalah himpunan semua hasil yang mungkin, dan kejadian A adalah bagian dari S. Jika semua hasil sama mungkin, P(A) = n(A)/n(S), dengan n(A) banyak hasil di A dan n(S) banyak seluruh hasil.',
      'P(A) = 0 berarti mustahil, dan P(A) = 1 berarti pasti. Komplemen A memuat semua hasil yang tidak ada di A, dan P(A) + P(bukan A) = 1. Komplemen berguna ketika menghitung “bukan A” lebih mudah.',
      'Frekuensi harapan adalah banyak kemunculan yang diharapkan jika percobaan diulang n kali: Fh = n × P(A). Ini perkiraan rata-rata, bukan jaminan hasil yang pasti.'
    ],
    examples: [
      ['Dua dadu adil dilempar. Berapa peluang jumlah mata dadunya 7?', ['Ruang sampel: 6 × 6 = 36 pasangan.', 'Pasangan berjumlah 7: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1). Ada 6 pasangan.', 'P = 6/36 = 1/6.']],
      ['Koin adil dilempar 3 kali. Berapa peluang muncul paling sedikit satu gambar?', ['Lebih mudah lewat komplemen: tidak ada gambar berarti ketiganya angka.', 'Ada 2 × 2 × 2 = 8 hasil yang sama mungkin, dan hanya satu yang ketiganya angka. Peluangnya 1/8.', 'P(paling sedikit satu gambar) = 1 − 1/8 = 7/8.']]
    ],
    summary: ['P(A) = n(A)/n(S) jika semua hasil sama mungkin.', 'Nilai peluang selalu dari 0 sampai 1.', 'P(bukan A) = 1 − P(A).', 'Frekuensi harapan = banyak percobaan × peluang.'],
    quiz: [
      ['Satu kartu diambil dari 52 kartu remi. Peluang mendapat kartu As adalah …', ['1/13', '1/52', '4/13'], 0, 'Ada 4 kartu As dari 52 kartu: 4/52 = 1/13.'],
      ['Peluang seorang siswa lulus 0,8. Dari 50 siswa, frekuensi harapan siswa yang lulus adalah …', ['40', '8', '42'], 0, '50 × 0,8 = 40.'],
      ['Kantong berisi 3 bola merah dan 5 bola biru. Peluang terambil bola yang bukan merah adalah …', ['3/8', '5/8', '5/3'], 1, 'Bukan merah berarti biru: 5/8.']
    ]
  },
  'matematika-wajib-kelas-12-peluang-bersyarat': {
    explain: [
      'P(A | B) dibaca “peluang A jika B diketahui terjadi”. Informasi B mempersempit ruang sampel: kita hanya melihat hasil-hasil di dalam B, lalu menghitung berapa di antaranya yang juga termasuk A.',
      'Rumusnya P(A | B) = P(A ∩ B)/P(B) dengan P(B) > 0. Jika dibalik, P(A ∩ B) = P(B) × P(A | B). Bentuk ini berguna untuk pengambilan berurutan tanpa pengembalian.',
      'Data dalam tabel dua arah sangat cocok untuk peluang bersyarat, karena syarat menentukan baris atau kolom mana yang dipakai sebagai penyebut. Perhatikan bahwa P(A | B) umumnya tidak sama dengan P(B | A).'
    ],
    examples: [
      ['Dari 40 siswa, 25 suka matematika. Dari yang suka matematika, 15 juga suka fisika. Dipilih satu siswa yang suka matematika. Berapa peluang ia juga suka fisika?', ['Syaratnya suka matematika, jadi ruang sampelnya menjadi 25 siswa.', 'Yang juga suka fisika ada 15.', 'P = 15/25 = 3/5.']],
      ['Kotak berisi 4 bola merah dan 6 bola putih. Dua bola diambil satu per satu tanpa pengembalian. Berapa peluang keduanya merah?', ['P(merah pertama) = 4/10.', 'Setelah satu merah diambil, tersisa 3 merah dari 9 bola, jadi P(merah kedua | merah pertama) = 3/9.', 'P(keduanya merah) = 4/10 × 3/9 = 12/90 = 2/15.']]
    ],
    summary: ['Syarat B mempersempit ruang sampel menjadi hasil-hasil di dalam B.', 'P(A | B) = P(A ∩ B)/P(B), dengan P(B) > 0.', 'P(A ∩ B) = P(B) × P(A | B) untuk kejadian berurutan.', 'P(A | B) umumnya berbeda dengan P(B | A).'],
    quiz: [
      ['P(A ∩ B) = 0,2 dan P(B) = 0,5. Nilai P(A | B) adalah …', ['0,1', '0,4', '0,7'], 1, '0,2 ÷ 0,5 = 0,4.'],
      ['Kartu bernomor 1–10. Diketahui kartu yang terambil bernomor ganjil. Peluang nomornya lebih dari 5 adalah …', ['2/5', '1/2', '3/10'], 0, 'Nomor ganjil: 1, 3, 5, 7, 9. Yang lebih dari 5 adalah 7 dan 9, jadi 2/5.'],
      ['Kantong berisi 2 bola merah dan 3 bola biru. Dua bola diambil tanpa pengembalian. Peluang keduanya biru adalah …', ['3/10', '9/25', '1/5'], 0, '3/5 × 2/4 = 6/20 = 3/10.']
    ]
  },
  'matematika-wajib-kelas-12-kejadian-independen': {
    explain: [
      'Dua kejadian independen (saling bebas) jika terjadinya satu kejadian tidak mengubah peluang kejadian lain: P(A | B) = P(A). Akibatnya P(A ∩ B) = P(A) × P(B).',
      'Pengambilan dengan pengembalian, lemparan koin berulang, dan putaran spinner yang terpisah biasanya independen. Pengambilan tanpa pengembalian tidak independen, karena isi kotak berubah setelah pengambilan pertama.',
      'Independen berbeda dengan saling lepas. Saling lepas berarti tidak bisa terjadi bersamaan, sehingga P(A ∩ B) = 0. Dua kejadian yang peluangnya positif dan saling lepas justru tidak independen, karena terjadinya A membuat B mustahil.'
    ],
    examples: [
      ['Sebuah dadu dan sebuah koin dilempar bersamaan. Berapa peluang muncul mata 6 dan gambar?', ['Hasil dadu tidak memengaruhi koin, jadi kedua kejadian independen.', 'P(6) = 1/6 dan P(gambar) = 1/2.', 'P(6 dan gambar) = 1/6 × 1/2 = 1/12.']],
      ['P(A) = 0,4, P(B) = 0,3, dan P(A ∩ B) = 0,12. Apakah A dan B independen?', ['Hitung P(A) × P(B) = 0,4 × 0,3 = 0,12.', 'Nilai ini sama dengan P(A ∩ B).', 'Jadi A dan B independen.']]
    ],
    summary: ['Independen: satu kejadian tidak mengubah peluang kejadian lain.', 'Uji independen: P(A ∩ B) = P(A) × P(B).', 'Dengan pengembalian biasanya independen, tanpa pengembalian tidak.', 'Saling lepas tidak sama dengan independen.'],
    quiz: [
      ['Pengambilan mana yang independen?', ['Dua kartu diambil dengan pengembalian', 'Dua kartu diambil tanpa pengembalian', 'Memilih ketua lalu wakil dari kelompok yang sama'], 0, 'Dengan pengembalian, isi tumpukan kembali seperti semula.'],
      ['P(A) = 0,5, P(B) = 0,4, dan P(A ∩ B) = 0,3. Kejadian A dan B …', ['Independen', 'Tidak independen', 'Saling lepas'], 1, '0,5 × 0,4 = 0,2, tidak sama dengan 0,3.'],
      ['Peluang tiga lemparan koin adil semuanya gambar adalah …', ['1/8', '1/6', '3/2'], 0, '1/2 × 1/2 × 1/2 = 1/8.']
    ]
  }
});
