const terms=[
 ['開戶','Pembukaan rekening','Tanyakan dokumen yang perlu dibawa.'],
 ['居留證','Kartu izin tinggal','ARC, bukti izin tinggal di Taiwan.'],
 ['證券戶','Rekening efek','Untuk bertransaksi saham dan ETF.'],
 ['交割戶','Rekening penyelesaian','Rekening bank untuk pendebitan dan penerimaan dana transaksi.'],
 ['股票','Saham','Bukti kepemilikan sebagian perusahaan.'],
 ['指數股票型基金','Reksa dana yang diperdagangkan di bursa','ETF, misalnya 0050 dan 0056.'],
 ['元大台灣50','ETF 0050','Mengikuti indeks Taiwan 50.'],
 ['元大高股息','ETF 0056','Berfokus pada proyeksi imbal hasil dividen tinggi.'],
 ['代號','Kode efek','Jangan hilangkan angka nol di depan.'],
 ['名稱','Nama efek','Cocokkan nama dengan kode.'],
 ['買進','Beli','Cek jumlah unit dan harga sebelum konfirmasi.'],
 ['賣出','Jual','Periksa saldo unit yang Anda miliki.'],
 ['股','Lembar atau unit','Satuan jumlah pada pesanan.'],
 ['張','Lot standar','Satu lot 0050 berisi 1.000 unit.'],
 ['盤中零股','Pembelian atau penjualan satuan','Lot kecil saat sesi perdagangan, misalnya 30 unit 0050.'],
 ['數量','Jumlah','Cek apakah satuannya 股 atau 張.'],
 ['限價','Harga batas','Harga beli maksimum atau harga jual minimum.'],
 ['委託','Pesanan','Pesanan yang sudah dikirim belum tentu terlaksana.'],
 ['成交價','Harga transaksi','Harga saat pesanan beli dan jual bertemu.'],
 ['賣一','Penawaran jual terendah','Harga jual terendah yang tersedia saat ini.'],
 ['未成交','Belum terlaksana','Periksa status sebelum mengirim pesanan baru.'],
 ['手續費','Biaya transaksi','Tanyakan komisi minimum kepada perusahaan sekuritas.'],
 ['股息','Dividen tunai','Uang yang dibagikan perusahaan kepada pemegang saham.'],
 ['配息','Distribusi tunai','Pembayaran dari dana kepada pemegang unit. Jumlahnya bisa berubah.'],
 ['除息日','Tanggal ex-dividen','Pembeli pada hari ini tidak berhak atas pembayaran periode itu.'],
 ['殖利率','Imbal hasil dividen','Dividen per saham dibagi harga saham.'],
 ['定期定額','Investasi berkala','Menyisihkan nominal tetap sesuai jadwal.'],
 ['交割日','Tanggal penyelesaian','Hari penyelesaian kewajiban transaksi.']
];
const dictionary=`<section class="w dict"><div class="en-caption">繁體中文 · Bahasa Indonesia</div><h2><label for="lookup">Cari istilah di aplikasi saham</label></h2>
<input type="search" id="lookup" placeholder="Coba 零股, beli, dividen, 0050…" autocomplete="off">
<div class="chips">${['買進','成交','零股','0056'].map(t=>`<button data-term="${t}">${t}</button>`).join('')}</div>
<p id="count" role="status"></p><dl>${terms.map(([zh,id,d])=>`<div><dt lang="zh-Hant">${zh}</dt><dd><b>${id}</b> · ${d}</dd></div>`).join('')}</dl><a href="/id/learn/cara-beli-0050-di-taiwan/">Lihat contoh pembelian 0050 →</a></section>`;
const calculator=`<section class="w" id="calculator"><div class="en-caption">Kalkulator bunga majemuk · NT$</div><h2>Berapa lama untuk mencapai NT$1 juta?</h2>
<div class="en-columns"><div class="en-pane" id="en-fields"><div class="modes"><button data-mode="time" aria-pressed="true">Hitung waktu</button><button data-mode="pay" aria-pressed="false">Hitung setoran</button></div>
<label>Target (NT$)<input id="goal" inputmode="numeric" value="1.000.000"></label>
<label>Setoran per bulan (NT$)<input id="amount" inputmode="numeric" value="3.000"></label>
<label hidden>Jangka waktu (1–40 tahun)<input id="years" type="number" min="1" max="40" value="10"></label>
<label>Asumsi imbal hasil tahunan (%)<input type="number" id="rate" step="0.01" min="-10" max="15" value="5"></label>
<div class="presets">${[0,3,5,7].map(r=>`<button data-rate="${r}">${r}%</button>`).join('')}</div></div>
<div class="en-pane output" aria-live="polite"><div id="summary"></div>
<svg id="growth" viewBox="0 0 310 140" role="img" aria-label="Perkiraan saldo dan total setoran dari waktu ke waktu"></svg>
<div class="key" hidden><span>Perkiraan saldo</span><span>Total setoran</span></div></div></div>
<p class="fine">Saldo awal NT$0. Setoran dilakukan pada akhir bulan dan seluruh hasil diinvestasikan kembali. Imbal hasil bulanan dihitung dari asumsi tahunan dibagi 12. Pajak, biaya dan inflasi belum dihitung. Hasil sebenarnya dapat berbeda dan investasi bisa merugi.</p></section>`;
function table(title,headers,rows){
 return `<table><caption>${title}</caption><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([h,...cols])=>`<tr><th scope="row">${h}</th>${cols.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
const {a,b,date}=require('./etf-data').values('id-ID');
const raw=require('./etf-data.json');
function payouts(code,v){
 return table('Distribusi '+code+' tahun 2026',['Tanggal pembayaran','NT$ per unit'],v.payouts.map(([day,n])=>[day+'/2026',n]))+`<p>Total per unit untuk seluruh pembayaran di atas adalah NT$${v.total} sebelum pajak dan biaya. Tanggal pembayaran berbeda dari tanggal ex-dividen (除息日).</p>`;
}
const detail=require('./etf-details')('id-ID',table);
function data(g){
 if(g.table)return table('Simulasi pesanan',g.table[0],g.table.slice(1));
 const title='Data Yuanta · '+date;
 if(g.slug==='apa-itu-etf-0050')return table(title,['Lima saham terbesar','Bobot'],[...raw['0050'].top.map((n,i)=>[(i===0?'TSMC ':'')+n,a.weights[i]+'%']),['Total',a.sum+'%']])+`<p>Dari NT$10.000 yang diinvestasikan, sekitar NT$${a.portion} terkait dengan TSMC pada tanggal tersebut. Aset bersih 0050 sekitar NT$${a.trillions} triliun.</p>`+detail.split+detail.fees('0050')+payouts('0050',a);
 if(g.slug==='apa-itu-etf-0056')return `<h2>${title}</h2><p>Aset bersih 0056 sekitar NT$${b.billions} miliar. Nan Ya Plastics (南亞) adalah saham terbesar dengan bobot ${b.weights[0]}%.</p>`+detail.fees('0056')+payouts('0056',b);
 if(g.slug==='0050-vs-0056')return table(title,['Perbandingan','0050','0056'],[['Bobot terbesar','TSMC '+a.weights[0]+'%','Nan Ya '+b.weights[0]+'%'],['Lima saham terbesar',a.sum+'%',b.sum+'%'],['Aset bersih (NT$ miliar)',a.billions,b.billions],...detail.rows])+detail.note;
 return '';
}
module.exports={dictionary,calculator,data};
