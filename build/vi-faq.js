const etf=require('./etf-data').values('vi');
// One source for the on-page answers and FAQPage.
module.exports={
'chung-khoan-dai-loan':[
 ['Người Việt ở Đài Loan có thể mua cổ phiếu không?', 'Có, nếu đáp ứng yêu cầu đăng ký và mở tài khoản. Hãy hỏi công ty chứng khoán về giấy tờ phù hợp với tình trạng cư trú của bạn.'],
 ['Một mã ETF có phải là một cổ phiếu không?', 'Một mã ETF đại diện cho một quỹ. Ví dụ, mua 0050 giúp bạn đầu tư gián tiếp vào nhiều công ty trong chỉ số Taiwan 50.'],
 ['Có bắt buộc phải mua 1.000 đơn vị 0050 không?', 'Không. Bạn có thể chọn giao dịch lô lẻ (零股) để đặt mua từ 1 đến 999 đơn vị.'],
 ['Vì sao giá khớp khác giá tôi vừa xem?', '成交價 là giá của giao dịch đã khớp. Giá người bán đang chào có thể đã thay đổi khi bạn đặt lệnh.'],
 ['T+2 nghĩa là gì?', 'Ngày T là ngày lệnh khớp. Với giao dịch thông thường, việc thanh toán diễn ra vào ngày làm việc thứ hai sau đó.']
],
'mo-tai-khoan-chung-khoan-dai-loan':[
 ['Có thẻ cư trú ARC là mở được tài khoản ngay không?', 'Không tự động. Công ty chứng khoán cần xác minh danh tính và thực hiện thủ tục đăng ký trước khi duyệt hồ sơ.'],
 ['Tôi nên mang giấy tờ gì đến quầy?', 'Hãy chuẩn bị hộ chiếu và thẻ cư trú còn hiệu lực. Hỏi chi nhánh trước xem có cần thêm giấy tờ nhận dạng hoặc thông tin ngân hàng không.'],
 ['Chưa có ARC thì làm thế nào?', 'Hãy mô tả tình trạng cư trú thực tế cho công ty chứng khoán. Người sống ở nước ngoài có thủ tục riêng. Đừng dùng hồ sơ của người khác để mở tài khoản.'],
 ['Tôi có thể dùng tài khoản nhận lương để thanh toán không?', 'Hãy hỏi công ty chứng khoán xem họ có hỗ trợ liên kết ngân hàng bạn đang dùng làm tài khoản thanh toán (交割戶) hay không.'],
 ['Có thể mở tài khoản hoàn toàn trực tuyến không?', 'Tùy công ty và loại giấy tờ. Hãy hỏi chi nhánh xem họ có hỗ trợ xác minh trực tuyến cho người mang hộ chiếu Việt Nam không.'],
 ['Mở tài khoản xong có mua được 0050 không?', 'Khi công ty chứng khoán đã kích hoạt quyền giao dịch ETF niêm yết tại Đài Loan, bạn có thể tìm mã 0050. Kiểm tra hạn mức và tài khoản thanh toán trước khi đặt lệnh.']
],
'0050-intro':[
 ['0050 có tên tiếng Trung là gì?', 'Tên viết tắt trên bảng giá là 元大台灣50. Hãy đối chiếu cả tên và mã 0050.'],
 ['0050 có phải là chỉ số Taiwan 50 không?', '0050 là quỹ ETF mô phỏng chỉ số Taiwan 50. Chi phí và cách vận hành có thể làm lợi nhuận của quỹ khác với chỉ số.'],
 ['Vì sao TSMC chiếm hơn một nửa quỹ?', `Chỉ số tính tỷ trọng theo vốn hóa có điều chỉnh. TSMC có vốn hóa rất lớn và chiếm ${etf.a.weights[0]}% danh mục 0050 ngày ${etf.date}.`],
 ['Phí quản lý có phải là toàn bộ chi phí không?', 'Không. Quỹ còn có phí lưu ký và các chi phí khác. Công ty chứng khoán có thể thu thêm phí giao dịch.'],
 ['0050 có trả tiền cho người nắm giữ không?', `Trong năm 2026, quỹ đã phân phối hai lần, tổng cộng ${etf.a.total} NT$ mỗi đơn vị trước thuế và phí. Mức chi trả trong tương lai có thể thay đổi.`]
],
'etf-0056-la-gi':[
 ['0056 có tên tiếng Trung là gì?', 'Trên bảng giá, mã 0056 đi cùng tên 元大高股息. Quỹ theo dõi chỉ số FTSE TWSE Taiwan Dividend+ Index.'],
 ['0056 chọn cổ phiếu theo cổ tức đã trả hay dự báo?', 'Chỉ số sử dụng tỷ suất cổ tức tiền mặt dự báo cho 12 tháng tới. Cổ tức thực tế có thể thấp hơn dự báo.'],
 ['0056 có trả tiền hằng tháng không?', 'Trong năm 2026, 0056 đã chi trả bốn lần, vào tháng 2, 5, 8 và 11. Lịch các năm sau có thể thay đổi.'],
 ['Nếu có 100 đơn vị thì nhận được bao nhiêu?', 'Nếu đủ điều kiện cho đợt ngày 11/11/2026, số tiền trước thuế và phí là 100 × 1,72 = 172 NT$.'],
 ['Nhận tiền phân phối có nghĩa là đầu tư có lãi không?', 'Không. Hãy cộng giá trị còn lại và tiền đã nhận, rồi so với vốn bỏ ra sau khi tính chi phí.']
],
'0056-intro':[
 ['0050 và 0056 khác nhau ở đâu?', '0050 ưu tiên quy mô doanh nghiệp. 0056 ưu tiên tỷ suất cổ tức tiền mặt dự báo. Cả hai đều có thể giảm giá.'],
 ['Quỹ nào tập trung hơn vào một cổ phiếu?', `Ngày ${etf.date}, cổ phiếu lớn nhất chiếm ${etf.a.weights[0]}% ở 0050 và ${etf.b.weights[0]}% ở 0056. Các tỷ trọng này thay đổi theo thời gian.`],
 ['Quỹ nào chi trả thường xuyên hơn?', 'Trong năm 2026, 0056 chi trả bốn lần và 0050 hai lần. Tần suất chi trả không cho biết quỹ nào có tổng lợi nhuận cao hơn.'],
 ['Có thể so sánh trực tiếp số tiền phân phối mỗi đơn vị không?', 'Giá mỗi đơn vị của hai quỹ khác nhau. Để so sánh kết quả, hãy dùng cùng số vốn ban đầu và cùng khoảng thời gian, tính cả biến động giá và chi phí.'],
 ['Mua cả hai quỹ có được 100 cổ phiếu khác nhau không?', 'Không nhất thiết. Một số công ty có thể nằm trong cả hai danh mục. Hãy kiểm tra danh sách cùng ngày và cộng tỷ trọng theo số vốn bạn phân bổ.']
],
'cach-mua-0050-o-dai-loan':[
 ['Cần bao nhiêu tiền để mua 0050?', 'Với lô lẻ, bạn có thể đặt mua một đơn vị. Số tiền cần chuẩn bị phụ thuộc vào giá đặt mua, số lượng và phí giao dịch của công ty chứng khoán.'],
 ['Có 3.000 Đài tệ thì mua được bao nhiêu?', 'Với giá giả định 80 NT$ mỗi đơn vị, 37 đơn vị có giá 2.960 NT$. Kiểm tra xem 40 NT$ còn lại có đủ trả phí không.'],
 ['Đặt lệnh 盤中零股 vào giờ nào?', 'TWSE nhận lệnh lô lẻ trong phiên từ 9 giờ đến 13 giờ 30 theo giờ Đài Loan vào ngày giao dịch. Hãy kiểm tra giờ nhận lệnh của ứng dụng bạn dùng.'],
 ['Lệnh giới hạn có chắc chắn khớp không?', 'Không. Giá mua giới hạn là mức tối đa bạn chấp nhận. Nếu không đủ bên bán ở mức phù hợp, lệnh có thể khớp một phần hoặc không khớp.'],
 ['Chưa khớp hết có cần đặt lại không?', 'Kiểm tra số đã khớp và số đang chờ trước. Lệnh lô lẻ chỉ có hiệu lực trong ngày. Đặt thêm khi lệnh cũ còn chờ có thể khiến bạn mua nhiều hơn dự định.']
]};
