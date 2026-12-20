const sources={
 arc:['TWSE · Pendaftaran bagi warga asing yang tinggal di Taiwan','https://wwwc.twse.com.tw/en/products/education/foreign/regulations/onshore.html'],
 trade:['TWSE · Mekanisme perdagangan','https://www.twse.com.tw/en/products/system/trading.html'],
 lot:['TWSE · Aturan transaksi satuan','https://twse-regulation.twse.com.tw/ENG/EN/law/DAT0201_print.aspx?FLCODE=FL007115'],
 pay:['TWSE · Penyelesaian transaksi','https://www.twse.com.tw/en/clearing/clearing/operations.html']
};
for(const code of ['0050','0056']){
 sources[code]=['Yuanta · '+code,'https://www.yuantaetfs.com/product/detail/'+code+'/Basic_information'];
 sources['h'+code]=['Portofolio '+code,'https://www.yuantaetfs.com/product/detail/'+code+'/ratio'];
 sources['d'+code]=['TWSE · Distribusi '+code,'https://www.twse.com.tw/zh/ETFortune/etfInfo/'+code];
}
const guides=[
{
 slug:'investasi-saham-taiwan',icon:'book',label:'Mulai di sini',
 title:'Cara investasi saham Taiwan untuk pemula',
 desc:'Setelah membayar sewa dan mengirim uang ke Indonesia, berapa yang masih bisa disisihkan? Mulai dari anggaran bulanan dalam dolar Taiwan.',
 sections:[
 ['Pisahkan uang yang akan segera dipakai','Misalnya, gaji bersih Anda NT$30.000. Biaya hidup bulan ini NT$16.000 dan kiriman ke keluarga NT$9.000. Dari sisa NT$5.000, Anda ingin menyimpan NT$3.000 untuk keperluan mendadak. Berarti ada NT$2.000 yang bisa dipertimbangkan untuk investasi. Semua angka ini hanya contoh.'],
 ['Pilih apa yang ingin Anda pelajari','Saat membeli saham, Anda memiliki bagian kecil dari satu perusahaan. ETF adalah reksa dana yang unitnya diperdagangkan di bursa. Contohnya, ETF 0050 mengikuti indeks berisi 50 perusahaan besar di Taiwan. Harga unitnya juga bisa turun.'],
 ['Baca tiga kolom di aplikasi','Cari kode di 代號, cocokkan nama di 名稱, lalu lihat harga transaksi terakhir di 成交價. Harga jual terendah yang tersedia saat Anda memesan (賣一) bisa berbeda. Perhatikan juga waktu pembaruan harga.']],
 note:'Jika nilai NT$2.000 turun 20%, sisanya NT$1.600 sebelum biaya. Kalau uang itu diperlukan untuk pulang kampung bulan depan, apakah Anda sanggup menunggu?',
 refs:['trade','0050','lot','pay'],
 faq:[
 ['Apa arti NT$?', 'NT$ adalah simbol dolar Taiwan. Kode mata uangnya TWD. Semua contoh di sini memakai dolar Taiwan.'],
 ['Apakah saya harus membeli 1.000 unit?', 'Untuk 0050, Anda dapat memilih 零股 dan memesan 1 sampai 999 unit.'],
 ['Apakah ETF bisa rugi?', 'Bisa. Nilai portofolio bisa turun meskipun dana memegang saham banyak perusahaan.'],
 ['Apa arti T+2?', 'T adalah hari transaksi terjadi. Penyelesaian transaksi reguler berlangsung dua hari kerja setelahnya.'],
 ['Apakah harga terakhir pasti harga beli saya?', 'Tidak. Harga yang Anda peroleh tergantung pada pesanan jual yang tersedia dan batas harga Anda.']]
},
{
 slug:'buka-rekening-saham-taiwan',icon:'safe',label:'Rekening efek',
 title:'Cara membuka rekening saham di Taiwan untuk WNI',
 desc:'Panduan untuk warga negara Indonesia yang tinggal di Taiwan. Siapkan paspor dan ARC, lalu gunakan tiga pertanyaan ini saat menghubungi perusahaan sekuritas.',
 sections:[
 ['Pastikan jalur pendaftaran Anda','Untuk investor asing perorangan yang tinggal di Taiwan, perusahaan sekuritas mengurus pendaftaran ke Bursa Efek Taiwan (TWSE) sebelum pembukaan rekening. Jika Anda tinggal di Indonesia atau hanya berkunjung, tanyakan prosedur khusus bagi nonresiden.'],
 ['Hubungi cabang sebelum datang','Siapkan paspor dan kartu izin tinggal yang masih berlaku (ARC atau 居留證). Tanyakan apakah cabang meminta identitas tambahan, bukti rekening bank, atau janji temu. Nama pada dokumen dan rekening bank sebaiknya Anda cocokkan lebih dulu.'],
 ['Tunjukkan kalimat ini kepada petugas','我是印尼人，有居留證，可以在這裡開證券戶嗎？<br>Saya warga Indonesia dan punya ARC. Bisakah saya membuka rekening efek di sini?<br><br>需要帶哪些證件？要先預約嗎？<br>Dokumen apa yang harus dibawa? Perlukah membuat janji?<br><br>交割戶可以用我現在的薪轉帳戶嗎？<br>Bisakah saya memakai rekening gaji untuk penyelesaian transaksi?'],
 ['Sebelum meninggalkan cabang','Minta petugas menunjukkan tempat melihat riwayat pesanan, biaya minimum untuk pembelian satuan, dan batas waktu penyediaan dana. Pastikan Anda dapat masuk ke aplikasi sendiri.']],
 note:'Gunakan kanal resmi perusahaan sekuritas. Jangan memberikan kata sandi atau kode OTP kepada orang yang menawarkan bantuan membuka rekening.',
 refs:['arc','pay'],
 faq:[
 ['Apakah punya ARC berarti pasti disetujui?', 'Tidak. Perusahaan sekuritas harus memeriksa identitas dan kelengkapan dokumen Anda.'],
 ['Apakah pekerja migran Indonesia bisa mengajukan permohonan?', 'Jika Anda tinggal di Taiwan dengan izin tinggal yang berlaku, tanyakan kepada perusahaan sekuritas apakah dokumen dan status Anda memenuhi persyaratan mereka.'],
 ['Apakah bisa membuka rekening secara online?', 'Tergantung pada dukungan verifikasi identitas di masing-masing perusahaan. Tanyakan apakah paspor Indonesia dan ARC dapat diverifikasi secara online.'],
 ['Bolehkah memakai rekening gaji?', 'Konfirmasikan apakah bank tempat gaji masuk didukung sebagai rekening penyelesaian transaksi (交割戶).'],
 ['Bagaimana jika tidak punya ARC?', 'Jelaskan tempat tinggal dan dokumen yang Anda miliki kepada perusahaan sekuritas. Prosedur investor nonresiden berbeda dari panduan ini.'],
 ['Apa yang perlu ditanyakan sebelum kembali ke Indonesia?', 'Tanyakan cara memperbarui alamat, status tinggal, nomor telepon, serta akses rekening dan dana setelah pindah.']]
},
{
 slug:'apa-itu-etf-0050',icon:'pie',label:'元大台灣50',
 title:'Apa itu ETF 0050 Taiwan? Isi portofolio dan biaya',
 desc:'Membeli satu unit 0050 memberi Anda bagian dari portofolio saham Taiwan. Mengapa TSMC bisa begitu berpengaruh?',
 sections:[
 ['Kenali kode dan nama dana','Cari 0050 dan nama 元大台灣50 di aplikasi. ETF yang dikelola Yuanta ini mengikuti FTSE TWSE Taiwan 50 Index, indeks yang berisi 50 perusahaan besar berdasarkan kapitalisasi pasar di bursa Taiwan.'],
 ['Mengapa bobotnya tidak sama rata?', 'Kapitalisasi pasar adalah harga saham dikali jumlah saham beredar. Indeks memperhitungkan saham yang tersedia untuk diperdagangkan publik. Perusahaan yang lebih besar umumnya mendapat porsi lebih besar. Membagi 100% dengan 50 akan mengabaikan perbedaan itu.'],
 ['Ukur dampaknya pada tabungan Anda','Misalnya, satu saham memiliki bobot 60%. Jika harga saham itu turun 10% dan harga saham lain tetap, nilai portofolio turun sekitar 6%. Ini contoh sederhana sebelum biaya.']],
 note:'Jika Anda juga membeli saham TSMC secara langsung, tambahkan nilainya saat menghitung porsi TSMC dalam seluruh investasi Anda.',
 refs:['0050','h0050','d0050'],
 faq:[
 ['Apa nama 0050 dalam bahasa Mandarin?', 'Nama singkatnya 元大台灣50. Periksa juga keempat angka kode, termasuk dua nol di depan.'],
 ['Apakah 0050 sama dengan indeks Taiwan 50?', '0050 adalah dana yang berusaha mengikuti kinerja indeks tersebut. Biaya dan pelaksanaan transaksi bisa membuat hasilnya berbeda.'],
 ['Mengapa TSMC mendapat porsi besar?', 'Nilai pasar TSMC yang disesuaikan dengan saham yang dapat diperdagangkan publik sangat besar dibandingkan emiten lain dalam indeks.'],
 ['Apakah 0050 membagikan uang tunai?', 'Ya, lihat riwayat distribusi pada tabel. Besarnya pembayaran berikutnya bisa berbeda.'],
 ['Apakah biaya pengelolaan sudah mencakup semuanya?', 'Belum. Ada biaya kustodian, biaya lain di tingkat dana, serta kemungkinan komisi dari perusahaan sekuritas.']]
},
{
 slug:'apa-itu-etf-0056',icon:'yield',label:'元大高股息',
 title:'Apa itu ETF 0056 Taiwan? Dividen dan jadwal pembayaran',
 desc:'Pelajari cara 0056 memilih saham dengan proyeksi imbal hasil dividen tinggi dan menghitung untung rugi setelah menerima uang tunai.',
 sections:[
 ['Dari mana 50 sahamnya dipilih?', 'ETF Yuanta 元大高股息 mengikuti FTSE TWSE Taiwan Dividend+ Index. Dari kelompok Taiwan 50 dan Taiwan Mid-Cap 100, indeks memilih 50 saham dengan proyeksi imbal hasil dividen tunai tertinggi untuk 12 bulan mendatang. Proyeksi itu juga menentukan bobot saham.'],
 ['Mengapa persentase bisa naik ketika harga turun?', 'Misalnya, proyeksi dividen NT$3 per saham dengan harga NT$60 menghasilkan 5%. Jika harga jatuh ke NT$50 sedangkan proyeksi tetap, angkanya naik menjadi 6%. Jumlah uang yang diharapkan tetap NT$3 dan realisasinya bisa lebih kecil.'],
 ['Menerima uang tetapi tetap rugi','Anda membeli 100 unit dengan harga NT$40 per unit. Setelah menerima distribusi total NT$100, nilai per unit tinggal NT$38. Total Anda sekarang NT$3.800 + NT$100 = NT$3.900. Dibanding modal NT$4.000, Anda masih rugi NT$100 sebelum pajak dan biaya.']],
 note:'Yuanta menyebutkan bahwa distribusi bisa mencakup penyesuaian pendapatan (收益平準金). Jumlah dan jadwal pembayaran mendatang tidak dijamin.',
 refs:['0056','h0056','d0056'],
 faq:[
 ['Apa nama 0056 di aplikasi?', 'Cari 元大高股息 dan cocokkan dengan kode 0056.'],
 ['Apakah 0056 membayar setiap bulan?', 'Pada 2026 ada empat pembayaran. Periksa pengumuman terbaru sebelum membuat rencana arus kas.'],
 ['Berapa yang diterima jika punya 100 unit?', 'Kalikan jumlah unit yang berhak dengan distribusi per unit. Jika distribusinya NT$1 per unit, nilai kotor untuk 100 unit adalah NT$100.'],
 ['Apa perbedaan tanggal ex-dividen dan tanggal pembayaran?', 'Pembeli pada tanggal ex-dividen tidak memperoleh distribusi periode itu. Tanggal pembayaran adalah saat dana dijadwalkan dibagikan kepada pemegang yang berhak.'],
 ['Apakah dividen tinggi selalu berarti untung?', 'Tidak. Hitung juga perubahan nilai unit serta biaya dan pajak yang berlaku.']]
},
{
 slug:'0050-vs-0056',icon:'swap',label:'Perbandingan',
 title:'0050 vs 0056 Taiwan: Perbedaan portofolio, biaya dan dividen',
 desc:'Keduanya mengikuti indeks berisi 50 saham. Cara memilih saham dan menentukan bobotnya membuat hasil kedua ETF bisa berbeda.',
 sections:[
 ['Ukuran perusahaan atau proyeksi dividen?', '0050 mengikuti perusahaan besar berdasarkan kapitalisasi pasar. 0056 mengutamakan perkiraan imbal hasil dividen tunai. Satu perusahaan bisa muncul dalam kedua dana dengan porsi berbeda.'],
 ['Jika membeli keduanya','Misalnya, Anda membagi NT$20.000 sama rata. Satu perusahaan memiliki bobot 30% di dana pertama dan 6% di dana kedua. Porsi Anda pada perusahaan itu menjadi NT$3.000 + NT$600 = NT$3.600, atau 18% dari total. Ini contoh hipotetis.'],
 ['Bandingkan dengan modal yang sama','Pilih periode yang sama. Tambahkan uang distribusi yang belum diinvestasikan kembali ke nilai akhir, kurangi biaya dan modal awal, lalu bagi hasilnya dengan modal awal. Jika data imbal hasil sudah mencakup reinvestasi, jangan menambahkan distribusi lagi.']],
 note:'Harga per unit yang lebih rendah memungkinkan Anda membeli lebih banyak unit. Harga itu saja tidak menunjukkan ETF mana yang lebih murah secara valuasi.',
 refs:['0050','0056','h0050','h0056','d0050','d0056'],
 faq:[
 ['Apa perbedaan utama kedua ETF?', '0050 memakai pendekatan kapitalisasi pasar, sedangkan 0056 memakai proyeksi imbal hasil dividen.'],
 ['Mana yang membayar lebih sering?', 'Pada 2026, 0056 membayar empat kali dan 0050 dua kali. Frekuensi pembayaran tidak menentukan total keuntungan.'],
 ['Apakah dua ETF berarti 100 saham berbeda?', 'Belum tentu. Cek saham yang muncul di kedua portofolio pada tanggal yang sama.'],
 ['Bagaimana membandingkan risikonya?', 'Lihat bobot saham terbesar, konsentrasi sektor dan dampak penurunan harga pada dana yang akan Anda perlukan.'],
 ['Bisakah kedua ETF turun bersamaan?', 'Bisa. Keduanya berinvestasi pada saham Taiwan sehingga kondisi pasar yang sama dapat memengaruhi keduanya.']]
},
{
 slug:'cara-beli-0050-di-taiwan',icon:'search',label:'Beli satuan · 零股',
 title:'Cara beli ETF 0050 di Taiwan lewat menu 零股',
 desc:'Ikuti contoh pesanan 30 unit. Periksa kode, satuan dan batas harga dalam bahasa Mandarin sebelum menekan tombol konfirmasi.',
 sections:[
 ['1. Pilih menu yang tepat','Setelah rekening aktif, cari 0050 dan cocokkan dengan 元大台灣50. Pilih 盤中零股 untuk transaksi satuan saat sesi perdagangan. Satu lot standar (張) 0050 berisi 1.000 unit. Untuk 30 unit, cek bahwa kolom jumlah menggunakan 股.'],
 ['2. Periksa harga dan jumlah','Pilih 買進 untuk membeli. Untuk pesanan beli dengan harga batas (限價), masukkan harga maksimum yang bersedia Anda bayar per unit. Angka berikut hanya simulasi.'],
 ['3. Lihat berapa yang sudah terbeli','委託 menunjukkan pesanan. Buka 成交 untuk melihat transaksi yang telah terjadi. Jika baru 12 dari 30 unit terbeli, 18 sisanya mungkin masih menunggu. Periksa sebelum mengirim pesanan baru.'],
 ['4. Siapkan saldo untuk penyelesaian','Transaksi reguler diselesaikan pada hari kerja kedua setelah transaksi terjadi (T+2). Jika transaksi terjadi hari Jumat dan tidak ada hari libur, penyelesaiannya hari Selasa. Tanyakan batas waktu penyediaan dana di perusahaan sekuritas Anda.']],
 table:[['Di aplikasi','Contoh'],['買進 · Beli','0050 元大台灣50'],['數量 · Jumlah','30 股'],['限價 · Harga batas','NT$80'],['Maksimum sebelum biaya','30 × 80 = NT$2.400']],
 note:'Jika tertulis 30 張, jumlahnya menjadi 30.000 unit. Jika aplikasi menampilkan NT$2.400.000, hentikan dulu dan periksa kembali satuannya.',
 refs:['0050','trade','lot','pay'],
 faq:[
 ['Berapa modal minimum untuk membeli 0050?', 'Di pasar satuan, Anda dapat memesan satu unit. Siapkan harga satu unit dan biaya yang dikenakan perusahaan sekuritas.'],
 ['Berapa unit dengan NT$3.000?', 'Pada harga contoh NT$80, sebanyak 37 unit bernilai NT$2.960. Periksa apakah sisa NT$40 cukup untuk biaya.'],
 ['Kapan bisa memasukkan pesanan 盤中零股?', 'TWSE menerima pesanan satuan dalam sesi dari pukul 09.00 sampai 13.30 waktu Taiwan pada hari perdagangan. Periksa juga jam layanan aplikasi Anda.'],
 ['Apakah pesanan pasti terlaksana?', 'Tidak. Jika penjual pada harga yang sesuai tidak cukup, pesanan bisa terpenuhi sebagian atau tidak sama sekali.'],
 ['Apakah pesanan berlaku sampai besok?', 'Pesanan satuan berlaku pada hari tersebut. Periksa status akhir sebelum memasukkan pesanan lain.']]
}];
module.exports={guides,sources};
