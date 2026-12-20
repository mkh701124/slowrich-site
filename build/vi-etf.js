const etf=require('./etf-data').values('vi');
const date=etf.date;
const amounts={'0050':etf.a.payouts.map(row=>row.slice(0,2)),'0056':etf.b.payouts.map(row=>row.slice(0,2))};
function table(caption,headers,rows){
 return `<table><caption>${caption}</caption><thead><tr>${headers.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(([label,...cells])=>`<tr><th scope="row">${label}</th>${cells.map(x=>'<td>'+x+'</td>').join('')}</tr>`).join('')}</tbody></table>`;
}
const link=(url,label)=>`<a href="${url}">${label}</a>`;
function data(code){
 const url='https://www.yuantaetfs.com/product/detail/'+code+'/';
 return code+' · '+[link(url+'ratio','Danh mục'),link(url+'Basic_information','Phí'),link('https://www.yuantaetfs.com/tradeInfo/pcf/'+code,'Tài sản'),link('https://www.twse.com.tw/zh/ETFortune/etfInfo/'+code,'Chi trả')].join(' / ');
}
const fees=`<p>Phí quản lý 0050 tính theo từng phần tài sản. Mức bình quân do Yuanta công bố ngày ${date} là khoảng ${etf.a.fees[0]}%/năm. Phí lưu ký là 0,03% cho phần đến 1.000 tỷ NT$ và 0,025% cho phần vượt ngưỡng đó.</p>`;
const high=`<p>Biểu phí quản lý 0056 theo quy mô tài sản là ${etf.b.fees[0]}% đến 10 tỷ NT$, ${etf.b.fees[1]}% trên 10 đến 30 tỷ và ${etf.b.fees[2]}% trên 30 tỷ. Phí lưu ký là 0,035%/năm.</p>`;
const payouts=code=>table('Lịch chi trả của '+code+' năm 2026',['Ngày trả tiền','NT$ mỗi đơn vị'],amounts[code])+'<p class="fine">Đây là ngày nhận tiền theo lịch công bố. Ngày giao dịch không hưởng quyền (除息日) đến trước ngày trả tiền. Mức chi trả tương lai không được bảo đảm.</p>';
const parts={
 '0050-intro':table('5 khoản đầu tư lớn nhất của 0050 · '+date,['Công ty','Tỷ trọng'],[['TSMC 台積電',`${etf.a.weights[0]}%`],['MediaTek 聯發科',`${etf.a.weights[1]}%`],['Hon Hai 鴻海',`${etf.a.weights[2]}%`],['Delta 台達電',`${etf.a.weights[3]}%`],['ASE 日月光投控',`${etf.a.weights[4]}%`],['Tổng cộng',`${etf.a.sum}%`]])+`<p>Với 10.000 NT$ trong quỹ, riêng phần TSMC tương ứng khoảng ${etf.a.portion} NT$ tại thời điểm này. Tổng tài sản ròng của cả quỹ là khoảng ${etf.a.billions} tỷ NT$.</p>`+fees+payouts('0050'),
 'etf-0056-la-gi':`<p>Ngày ${etf.date}, tổng tài sản ròng của quỹ là khoảng ${etf.b.billions} tỷ NT$. Nan Ya Plastics (南亞) đứng đầu danh mục với tỷ trọng ${etf.b.weights[0]}%.</p>`+high+payouts('0056'),
 '0056-intro':table('Hai quỹ tại ngày '+date,['Chỉ tiêu','0050','0056'],[['Tài sản ròng (tỷ NT$)',`≈ ${etf.a.billions}`,`≈ ${etf.b.billions}`],['Cổ phiếu lớn nhất',`TSMC · ${etf.a.weights[0]}%`,`Nan Ya · ${etf.b.weights[0]}%`],['Số lần trả tiền năm 2026','2','4'],['Phí quản lý năm',`≈ ${etf.a.fees[0]}% bình quân`,`${etf.b.fees[2]}–${etf.b.fees[0]}% theo quy mô`]])+fees+high+'<p>Hai cột phí thể hiện hai cách công bố khác nhau. Muốn biết toàn bộ chi phí quỹ, hãy xem thêm báo cáo chi phí cho cùng kỳ.</p>'
};
module.exports=slug=>{
 if(!parts[slug])return '';
 const codes=slug==='0056-intro'?['0050','0056']:[slug==='0050-intro'?'0050':'0056'];
 return `<h2>Số liệu từ Yuanta và TWSE</h2>${parts[slug]}<div class="fine">Dữ liệu ngày ${date} · Tỷ trọng thay đổi hằng ngày.<br>${codes.map(data).join('<br>')}</div>`;
};
