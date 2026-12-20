const sources={
 account:['TWSE · Đăng ký cho người nước ngoài cư trú tại Đài Loan','https://wwwc.twse.com.tw/en/products/education/foreign/regulations/onshore.html'],
 trade:['TWSE · Cơ chế giao dịch','https://www.twse.com.tw/en/products/system/trading.html'],
 lot:['TWSE · Quy định giao dịch lô lẻ','https://twse-regulation.twse.com.tw/ENG/EN/law/DAT0201_print.aspx?FLCODE=FL007115'],
 pay:['TWSE · Chu kỳ thanh toán','https://www.twse.com.tw/en/clearing/clearing/operations.html'],
 ...Object.fromEntries(['0050','0056'].map(code=>[code,['Yuanta · '+code,'https://www.yuantaetfs.com/product/detail/'+code+'/Basic_information']]))
};
const guides=[
{
 slug:'chung-khoan-dai-loan',icon:'book',label:'Nhập môn',en:'taiwan-stock-market-for-beginners',
 title:'Cách đầu tư chứng khoán Đài Loan cho người mới bắt đầu',
 desc:'Đọc bảng giá bằng tiếng Trung và thử tính xem 3.000 Đài tệ mua được bao nhiêu đơn vị quỹ.',
 sections:[
 ['Cổ phiếu và ETF khác nhau thế nào?', 'Khi mua cổ phiếu, bạn sở hữu một phần của một công ty. Khi mua một chứng chỉ quỹ ETF, bạn sở hữu một phần danh mục do quỹ quản lý. Ví dụ, mã 0050 đại diện cho một quỹ đầu tư vào nhiều công ty lớn tại Đài Loan. Giá quỹ vẫn có thể giảm khi thị trường đi xuống.'],
 ['Đọc ba dòng trên bảng giá','Tìm mã ở mục 代號, đối chiếu tên ở mục 名稱 rồi nhìn 成交價. Đó là giá của giao dịch đã khớp. Khi bạn đặt mua, giá bán thấp nhất hiện có (賣一) có thể đã khác. Hãy xem cả thời điểm cập nhật báo giá.'],
 ['Thử tính trước khi mở ứng dụng','Giả sử sau khi trả tiền nhà và gửi tiền về Việt Nam, bạn còn 3.000 Đài tệ. Nếu cần giữ lại 1.000 cho chi phí sắp tới, phần có thể cân nhắc đầu tư chỉ còn 2.000. Với giá giả định 80 Đài tệ, 25 đơn vị đã dùng hết 2.000, chưa tính phí.']],
 note:'Nếu phải bán khi giá giảm 20%, khoản 2.000 Đài tệ chỉ còn 1.600 trước phí. Bạn có thể chờ nếu cần dùng số tiền đó vào tháng tới không?',
 refs:['trade','0050','lot','pay','account']
},
{
 slug:'mo-tai-khoan-chung-khoan-dai-loan',icon:'safe',label:'Tài khoản',en:'how-to-invest-in-taiwan-stocks',
 title:'Cách mở tài khoản chứng khoán Đài Loan cho người Việt',
 desc:'Bạn có thẻ cư trú và muốn mở tài khoản? Hãy hỏi chi nhánh ba câu này trước khi xin nghỉ làm để đến quầy.',
 sections:[
 ['Xác định trường hợp của bạn','Hướng dẫn này dành cho cá nhân nước ngoài đang cư trú tại Đài Loan. Theo TWSE, công ty chứng khoán làm thủ tục đăng ký cho nhà đầu tư trước khi mở tài khoản. Nếu bạn đang ở Việt Nam hoặc chỉ đến Đài Loan du lịch, hãy hỏi về thủ tục dành cho người không cư trú.'],
 ['Hỏi về giấy tờ trước khi đến','TWSE liệt kê thẻ cư trú và giấy tờ nhận dạng bổ sung như hộ chiếu hoặc thẻ bảo hiểm y tế. Khi mở tài khoản, hãy mang hộ chiếu và thẻ cư trú. Hãy xác nhận giấy tờ cụ thể, thời hạn còn lại của thẻ và việc có cần đến trực tiếp hay không. Mỗi công ty có thể yêu cầu thêm thông tin để xác minh danh tính.'],
 ['Mang theo ba câu này', '我是越南人，有居留證，可以在這裡開證券戶嗎？<br>Tôi là người Việt Nam, có thẻ cư trú. Tôi có thể mở tài khoản chứng khoán ở đây không?<br><br>需要帶哪些證件？要先預約嗎？<br>Tôi cần mang giấy tờ gì? Có cần đặt lịch trước không?<br><br>交割戶可以用我現在的銀行帳戶嗎？<br>Tôi có thể dùng tài khoản ngân hàng hiện tại để thanh toán giao dịch không?'],
 ['Trước khi rời quầy','Hãy nhờ nhân viên chỉ nơi kiểm tra tài khoản thanh toán (交割戶), phí tối thiểu cho lô lẻ và lịch trừ tiền. Kiểm tra xem bạn có thể tự đăng nhập và tìm mục lịch sử lệnh hay chưa.']],
 note:'Có thẻ cư trú không đồng nghĩa với việc hồ sơ chắc chắn được duyệt. Chỉ gửi giấy tờ qua kênh chính thức của công ty chứng khoán.',
 refs:['account','pay','0050']
},
{
 slug:'0050-intro',icon:'pie',label:'元大台灣50',en:'0050-intro',
 title:'ETF 0050 là gì? Danh mục, tỷ trọng TSMC và phí',
 desc:'Một mã quỹ, 50 công ty lớn tại Đài Loan. Vì sao một cổ phiếu vẫn có thể ảnh hưởng mạnh đến cả quỹ?',
 sections:[
 ['Đọc tên quỹ trên ứng dụng','Gõ đủ bốn chữ số 0050 và tìm tên 元大台灣50. Yuanta quản lý quỹ này với mục tiêu bám sát chỉ số FTSE TWSE Taiwan 50. Chỉ số chọn 50 công ty lớn theo vốn hóa trên sàn TWSE theo quy tắc của bộ chỉ số.'],
 ['Có 50 công ty, mỗi công ty chiếm 2%?', 'Vốn hóa là giá cổ phiếu nhân với số cổ phiếu đang lưu hành. Trong chỉ số này, các công ty có vốn hóa điều chỉnh theo lượng cổ phiếu tự do chuyển nhượng lớn hơn thường có tỷ trọng cao hơn. Vì thế, chia đều 100% cho 50 sẽ cho bạn một hình dung sai.'],
 ['Tỷ trọng ảnh hưởng đến bạn thế nào?', 'Nếu một cổ phiếu chiếm gần 60% danh mục và giá của riêng cổ phiếu này giảm 10%, giá trị danh mục có thể giảm gần 6% khi các yếu tố khác không đổi.']],
 note:'Mở trang quỹ của Yuanta, chọn 持股比重 và xem ngày cập nhật. Cộng tỷ trọng ba mã lớn nhất để biết khoản đầu tư của bạn tập trung đến mức nào.',
 refs:['0050']
},
{
 slug:'etf-0056-la-gi',icon:'yield',label:'元大高股息',
 title:'ETF 0056 là gì? Cổ tức, lịch chi trả và phí',
 desc:'Hiểu cách quỹ chọn cổ phiếu trả cổ tức cao và cách tính lãi lỗ sau khi nhận tiền phân phối.',
 sections:[
 ['0056 chọn cổ phiếu thế nào?', 'Quỹ 元大高股息 của Yuanta mô phỏng chỉ số FTSE TWSE Taiwan Dividend+ Index. Từ nhóm Taiwan 50 và Taiwan Mid-Cap 100, chỉ số chọn 50 cổ phiếu có tỷ suất cổ tức tiền mặt dự báo cho năm tới cao nhất. Tỷ trọng dựa trên tỷ suất cổ tức.'],
 ['Vì sao tỷ suất cao có thể gây hiểu lầm?', 'Nếu cổ tức dự kiến là 3 Đài tệ và giá cổ phiếu là 60, tỷ suất dự kiến là 5%. Nếu giá giảm còn 50 trong khi dự báo chưa đổi, tỷ suất tăng lên 6%. Số tiền dự kiến vẫn là 3, và công ty có thể trả ít hơn.'],
 ['Đã nhận tiền, sao vẫn lỗ?', 'Ví dụ bạn mua 100 đơn vị quỹ với giá 40 Đài tệ. Sau đó bạn nhận 100 Đài tệ tiền phân phối, còn giá mỗi đơn vị là 38. Tổng giá trị là 3.800 + 100 = 3.900 Đài tệ. So với 4.000 ban đầu, bạn vẫn lỗ 100 trước thuế và phí.']],
 note:'Yuanta lưu ý khoản phân phối có thể bao gồm phần điều hòa thu nhập (收益平準金). Mức chi trả có thể thay đổi và không được bảo đảm.',
 refs:['0056']
},
{
 slug:'0056-intro',icon:'swap',label:'0050 × 0056',en:'0056-intro',
 title:'0050 vs 0056 ở Đài Loan: So sánh danh mục, phí và cổ tức',
 desc:'Cùng theo dõi 50 cổ phiếu, hai quỹ lại trả lời hai câu hỏi khác nhau về doanh nghiệp Đài Loan.',
 sections:[
 ['Quỹ chọn công ty nào?', '0050 tập trung vào quy mô doanh nghiệp. 0056 ưu tiên tỷ suất cổ tức dự báo. Một doanh nghiệp lớn có thể xuất hiện trong cả hai quỹ, với tỷ trọng khác nhau.'],
 ['Nếu bạn mua cả hai quỹ', 'Giả sử bạn chia đều 20.000 Đài tệ cho hai quỹ. Một công ty chiếm 30% quỹ thứ nhất và 6% quỹ thứ hai. Tổng số tiền gắn với công ty đó là 3.000 + 600 = 3.600 Đài tệ, tương đương 18% danh mục. Đây là tỷ trọng minh họa.'],
 ['So sánh trên cùng một cơ sở','Chọn cùng ngày đầu và ngày cuối. Với mỗi quỹ, cộng giá trị cuối kỳ với tiền phân phối đã nhận và chưa tái đầu tư, rồi trừ vốn ban đầu và chi phí. Chia kết quả cho vốn ban đầu. Nếu dùng số liệu tổng lợi nhuận đã tính tái đầu tư, đừng cộng tiền phân phối lần nữa.']],
 table:[['Tiêu chí','0050','0056'],['Trọng tâm','Vốn hóa','Tỷ suất cổ tức dự báo'],['Điều cần xem','Tỷ trọng các mã lớn','Khả năng duy trì cổ tức'],['Có thể lỗ vốn?','Có','Có']],
 note:'Giá một đơn vị thấp hơn chỉ cho biết bạn mua được nhiều đơn vị hơn với cùng số tiền. Hãy so sánh danh mục và chi phí của hai quỹ.',
 refs:['0050','0056']
},
{
 slug:'cach-mua-0050-o-dai-loan',icon:'search',label:'Lô lẻ · 零股',
 title:'Cách mua 0050 ở Đài Loan bằng lệnh lô lẻ (零股)',
 desc:'Thử đọc một lệnh mua 30 đơn vị 0050 bằng tiếng Trung, từ lúc chọn lô lẻ đến khi kiểm tra giao dịch.',
 sections:[
 ['Tìm đúng mã và đúng loại lệnh','Sau khi tài khoản được kích hoạt, tìm 0050 và đối chiếu tên 元大台灣50. Chọn 盤中零股 để mua lô lẻ trong phiên. Với 0050, một lô tiêu chuẩn (張) có 1.000 đơn vị. Để mua 30 đơn vị, hãy kiểm tra ô số lượng ghi 股.'],
 ['Đọc lại màn hình xác nhận','Chọn 買進 và nhập giá giới hạn (限價). Với lệnh mua, đây là giá tối đa bạn chấp nhận cho mỗi đơn vị. Ví dụ dưới đây dùng giá giả định. Lệnh có thể chỉ khớp một phần hoặc không khớp.'],
 ['Kiểm tra kết quả trước khi đặt lại','委託 cho biết thông tin lệnh. Hãy xem 成交 để biết lượng thực sự đã khớp. Nếu mới khớp 12 trên 30, có thể vẫn còn 18 đơn vị đang chờ. Kiểm tra trạng thái phần còn lại để tránh đặt trùng.'],
 ['Để đủ tiền trong tài khoản','Giao dịch thông thường thanh toán vào ngày làm việc thứ hai sau ngày khớp (T+2). Nếu khớp thứ Sáu và không có ngày nghỉ lễ thì ngày thanh toán là thứ Ba. Xác nhận giờ trừ tiền với công ty chứng khoán và chuẩn bị đủ tiền trước hạn.']],
 table:[['Trên ứng dụng','Ví dụ minh họa'],['買進 · Mua','0050 元大台灣50'],['數量 · Số lượng','30 股'],['限價 · Giá giới hạn','80 NT$'],['Tối đa trước phí','30 × 80 = 2.400 NT$']],
 note:'30 張 tương đương 30.000 đơn vị. Nếu màn hình hiện 2.400.000 thay vì 2.400 Đài tệ, hãy dừng lại và kiểm tra đơn vị.',
 refs:['0050','trade','lot','pay']
}];
module.exports={guides,sources};
