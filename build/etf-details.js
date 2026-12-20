// Both localized editions use the same dated figures, thresholds in NT$ billions.
const raw=require('./etf-data.json');
const splitSource='https://www.twse.com.tw/zh/ETFortune/announcement?company=A00005&amp;date=20250617&amp;fund=0050&amp;seq=1&amp;type=other';
module.exports=function details(lang,table){
 const vi=lang==='vi',t=(v,i)=>vi?v:i;
 const {a,b,date}=require('./etf-data').values(lang);
 const pct=n=>n.toLocaleString(lang,{minimumFractionDigits:2,maximumFractionDigits:4})+'%';
 const cust=code=>raw[code].custodyPct.map(pct);
 const [low,high]=cust('0050'),[flat]=cust('0056');
 const limit=raw['0050'].custodyLimitBn.toLocaleString(lang);
 const threshold=t(limit+' tỷ NT$','NT$'+limit+' miliar');
 const split=`<h2>${t('Vì sao giá 0050 giảm còn khoảng một phần tư vào năm 2025?','Mengapa harga per unit 0050 menjadi sekitar seperempatnya pada 2025?')}</h2>
 <p>${t('Ngày 18/06/2025, 0050 giao dịch trở lại sau khi tách mỗi đơn vị quỹ thành 4 đơn vị. Nếu bạn có 100 đơn vị trước khi tách, sau đó bạn có 400 đơn vị. Tỷ lệ sở hữu của bạn trong quỹ vẫn giữ nguyên.','Pada 18 Juni 2025, perdagangan 0050 dibuka kembali setelah setiap unit dipecah menjadi 4 unit. Jika Anda memiliki 100 unit sebelumnya, Anda memegang 400 unit setelah pemecahan. Porsi kepemilikan Anda dalam dana tetap sama.')}</p>
 ${table(t('Ví dụ với 100 đơn vị 0050','Contoh untuk 100 unit 0050'),[t('Thời điểm','Waktu'),t('Số đơn vị','Jumlah unit'),t('NT$ mỗi đơn vị','NT$ per unit')],[[t('Đóng cửa 10/06','Penutupan 10/06'),'100','188,65'],[t('Tham chiếu 18/06','Acuan 18/06'),'400','47,16']])}
 <p>${t('Giá tham chiếu được làm tròn từ 188,65 ÷ 4 = 47,1625 NT$. Trước khi làm tròn, tổng giá trị vẫn là 18.865 NT$. Giá giao dịch thực tế sau đó có thể thay đổi. Khi xem biểu đồ, hãy kiểm tra xem giá đã được điều chỉnh sau khi tách chưa.','Harga acuan dibulatkan dari NT$188,65 ÷ 4 = NT$47,1625. Sebelum pembulatan, nilai total tetap NT$18.865. Harga transaksi selanjutnya bisa berubah. Saat membaca grafik, periksa apakah harga historis sudah disesuaikan dengan pemecahan unit.')}</p>
 <p class="fine"><a href="${splitSource}">${t('Thông báo tách đơn vị quỹ của Yuanta trên TWSE','Pengumuman pemecahan unit Yuanta di TWSE')} · 17/06/2025</a></p>`;
 const management=t('Phí quản lý','Biaya pengelolaan');
 const custody=t('Phí lưu ký','Biaya kustodian');
 const tierText=(min,max)=>!min?t('Đến '+max,'Hingga '+max):t('Trên ','Di atas ')+min+(max?t(' đến ',' hingga ')+max:'');
 const costs=t('Quỹ trừ phí quản lý và lưu ký trực tiếp từ tài sản quỹ. Các khoản này đã phản ánh trong giá trị tài sản ròng (NAV). Khi tính lợi nhuận từ NAV, đừng trừ chúng lần nữa. Quỹ còn có thể phát sinh chi phí khác. Phí môi giới và thuế khi giao dịch được tính riêng.','Biaya pengelolaan dan kustodian dipotong dari aset dana dan sudah tercermin dalam nilai aktiva bersih (NAB). Jika menghitung hasil dari NAB, jangan kurangi biaya ini lagi. Dana dapat menanggung biaya lain. Komisi broker dan pajak transaksi dihitung terpisah.');
 const custA=t(`${low} cho phần tài sản đến ${threshold} và ${high} cho phần vượt ngưỡng.`,`${low} untuk bagian aset hingga ${threshold} dan ${high} untuk bagian di atasnya.`);
 function fees(code){
  const fund=raw[code],is50=code==='0050',bounds=fund.managementLimitsBn.map(x=>x.toLocaleString(lang));
  const rows=(fund.managementTiersPct||fund.managementPct).map((rate,i)=>[tierText(bounds[i-1],bounds[i]),pct(rate)]);
  return `<h2>${t('Chi phí của quỹ','Biaya ETF')} ${code}</h2>
  ${table(t('Biểu phí năm','Tarif tahunan')+' · '+date,[t('Tài sản quỹ (tỷ NT$)','Aset dana (miliar NT$)'),management],rows)}
${is50?`<p>${t('Yuanta tính phí riêng cho từng phần tài sản rồi cộng lại. Ngày '+date+', mức bình quân gia quyền là khoảng '+a.fees[0]+'%/năm. Các ngưỡng áp dụng cho cả quỹ, không phụ thuộc số tiền bạn đầu tư.','Yuanta menghitung biaya untuk setiap lapisan aset lalu menjumlahkannya. Pada '+date+', rata-rata tertimbangnya sekitar '+a.fees[0]+'% per tahun. Batas di tabel berlaku untuk aset seluruh dana, bukan nilai investasi pribadi Anda.')}</p>`:''}
  <p><strong>${custody}</strong> · ${is50?custA:flat+' '+t('mỗi năm.','per tahun.')}</p><p class="fine">${costs}</p>`;
 }
 const year=raw.asOf.slice(0,4);
 const amounts=x=>x.payouts.map(([day,n])=>`<span style="white-space:normal">${day} · ${n}</span>`).join('<br>');
 const rows=[
  [management+' '+t('năm','tahunan'),`≈ ${a.fees[0]}% ${t('bình quân','rata-rata')}`,`${b.fees[2]}–${b.fees[0]}% ${t('theo quy mô','sesuai aset')}`],
  [custody+' '+t('năm','tahunan'),low+' / '+high,flat],
  [t('Số lần chi trả','Jumlah pembayaran')+' '+year,a.payouts.length,b.payouts.length],
  [t('Ngày trả · NT$ mỗi đơn vị','Tanggal bayar · NT$ per unit'),amounts(a),amounts(b)],
  [t('Tổng NT$ mỗi đơn vị','Total NT$ per unit')+' · '+year,'<strong>'+a.total+'</strong>','<strong>'+b.total+'</strong>']
 ];
 const note=`<p><strong>0050 · ${custody}</strong> · ${custA}</p><p>${t('Ngày trả tiền được ghi theo ngày/tháng. Tổng cộng là số tiền trước thuế và phí nếu bạn đủ điều kiện nhận tất cả các đợt. Giá mỗi đơn vị khác nhau, nên số tiền nhận được trên một đơn vị không cho biết quỹ nào sinh lời tốt hơn.','Tanggal pembayaran ditulis dalam format tanggal/bulan. Total sebelum pajak dan biaya berlaku jika Anda berhak atas seluruh pembayaran. Karena harga unit berbeda, jumlah distribusi per unit saja tidak menunjukkan ETF mana yang memberi imbal hasil lebih tinggi.')}</p><p class="fine">${costs}</p>`;
 return {split,fees,rows,note};
};
