# Câu hỏi tự luận có thể gặp - Dự án TBook

Các câu trả lời dưới đây là gợi ý để hiểu và diễn đạt lại bằng lời của mình, không nên học thuộc máy móc. Khi trả lời, nên nêu: **mục đích → luồng xử lý → file liên quan → giới hạn hiện tại**.

## A. Tổng quan và cấu trúc

### 1. Dự án TBook giải quyết nhu cầu gì?

TBook mô phỏng một cộng đồng học tập trực tuyến. Người dùng có thể đăng và trao đổi bài học, kết nối bạn bè, chia sẻ tài liệu; quản trị viên tiếp nhận và xử lý báo cáo nội dung.

### 2. Dự án sử dụng công nghệ gì?

Giao diện được viết bằng HTML, CSS và JavaScript thuần, không dùng framework frontend. Dữ liệu demo lưu trong `localStorage`; dự án hiện chưa có backend.

### 3. HTML, CSS và JavaScript có vai trò gì?

- HTML tạo cấu trúc trang và các vùng chứa dữ liệu.
- CSS quy định bố cục, màu sắc, trạng thái hiển thị và responsive.
- JavaScript đọc/ghi dữ liệu, tạo nội dung động và xử lý sự kiện người dùng.

Ví dụ: `index.html` có vùng `danhSachBaiViet`, `style.css` định dạng card bài viết, `post.js` tạo card và xử lý thích/bình luận.

### 4. Vì sao dự án chia thành nhiều file JavaScript?

Để mỗi file phụ trách một phần chức năng, dễ đọc và sửa hơn: `data.js` quản lý dữ liệu, `main.js` chứa logic dùng chung, còn `post.js`, `auth.js`, `admin.js`... xử lý tính năng riêng từng trang.

### 5. Vì sao thứ tự nạp script quan trọng?

Các file dùng biến/hàm toàn cục do file trước tạo ra. Ví dụ `post.js` cần `KhoDuLieu` từ `data.js` và `yeuCauDangNhap()` từ `main.js`; vì vậy HTML phải nạp `data.js` trước `main.js`, rồi mới nạp `post.js`.

## B. Dữ liệu và lưu trữ

### 6. `localStorage` là gì? Dự án dùng nó như thế nào?

`localStorage` là kho dữ liệu dạng key/value trên trình duyệt. Dự án dùng JSON để lưu tài khoản, phiên người dùng, bài viết, báo cáo, tài liệu, kết nối và hoạt động. Dữ liệu còn sau khi tải lại trang nhưng không tự chia sẻ giữa các trình duyệt/máy.

### 7. `KhoDuLieu` trong `data.js` có tác dụng gì?

Đây là lớp tiện ích thống nhất cách đọc và ghi dữ liệu. Ví dụ `KhoDuLieu.baiViet.lay()` đọc danh sách bài, `KhoDuLieu.baiViet.luu(ds)` ghi lại danh sách. Nhờ đó các trang không phải tự viết tên khóa `localStorage` ở nhiều nơi.

### 8. `layDuLieu(khoa, macDinh)` hoạt động ra sao?

Hàm đọc giá trị theo khóa. Nếu khóa chưa tồn tại, nó ghi giá trị mặc định dưới dạng JSON rồi trả về giá trị đó. Nếu khóa đã có, nó phân tích JSON và trả dữ liệu.

### 9. Tại sao phải dùng `JSON.stringify` và `JSON.parse`?

`localStorage` chỉ lưu chuỗi. `JSON.stringify` chuyển object/array thành chuỗi trước khi lưu; `JSON.parse` chuyển chuỗi đã lưu trở lại thành dữ liệu JavaScript.

### 10. Vì sao `localStorage` không thay thế được backend?

Dữ liệu chỉ nằm trong trình duyệt của một người dùng, người dùng có thể tự sửa/xóa dữ liệu và thông tin không đồng bộ qua mạng. Backend thật cần xử lý đăng nhập, quyền truy cập và lưu trữ tập trung ở máy chủ.

## C. Đăng nhập, đăng ký và quyền

### 11. Luồng đăng ký tài khoản chạy thế nào?

`login.html` gọi `xuLyDangKy()` trong `auth.js`. Hàm chặn gửi form mặc định, lấy dữ liệu, kiểm tra các trường và định dạng liên hệ, kiểm tra trùng liên hệ, tạo tài khoản mới, lưu vào `dt_tai_khoan`, đặt tài khoản làm phiên hiện tại rồi chuyển tới bảng tin.

### 12. Luồng đăng nhập chạy thế nào?

`xuLyDangNhap()` tìm tài khoản có email/số điện thoại và mật khẩu khớp trong `KhoDuLieu.taiKhoan`. Nếu không tìm thấy thì hiển thị lỗi; nếu có thì lưu vào `KhoDuLieu.nguoiDung` và chuyển hướng theo vai trò.

### 13. `yeuCauDangNhap()` làm gì?

Hàm dùng chung trong `main.js`: nếu `layNguoiDung()` trả về người dùng thì cho thao tác tiếp tục; nếu chưa đăng nhập thì mở modal yêu cầu đăng nhập và trả về `false`.

### 14. `coTheXemMuc()` kiểm tra quyền xem ra sao?

Hàm cho xem nội dung công khai trước. Nội dung riêng tư cần đăng nhập; admin và tác giả được xem. Phạm vi bạn bè cần có kết nối `da_ket_ban`. Lời mời đang chờ không đủ để xem nội dung dành cho bạn bè.

### 15. Có thể coi đăng nhập trong dự án này là bảo mật thật không?

Không. Mật khẩu lưu dạng văn bản trong `localStorage`, không có xác minh phía máy chủ. Đây chỉ là mô phỏng luồng giao diện cho bài tập.

## D. Bài viết và tương tác

### 16. Bảng tin được render như thế nào?

`post.js` gọi `locBaiViet()` để lấy bài thỏa điều kiện trạng thái, quyền xem, chế độ lọc và từ khóa. `hienThiBangTin()` chuyển danh sách thành HTML bằng `htmlBaiViet()` rồi gán vào vùng `danhSachBaiViet`.

### 17. Tìm kiếm bài viết hoạt động ra sao?

Khi nội dung ô tìm kiếm thay đổi, `trangThaiBangTin.tuKhoa` được cập nhật và bảng tin render lại. `locBaiViet()` tìm chuỗi trong tiêu đề, nội dung và chủ đề, không phân biệt chữ hoa/chữ thường.

### 18. Tạo bài viết mới gồm những bước nào?

Người dùng mở modal, nhập nội dung và chọn phạm vi; khi gửi, `xuLyGuiBaiVietMoi()` kiểm tra đăng nhập và nội dung không rỗng, tạo object bài viết có mã thời gian, thông tin tác giả và số đếm ban đầu, lưu vào kho, reset form rồi render lại bảng tin.

### 19. Thích hoặc đăng lại bài viết được xử lý thế nào?

Các hàm như `thaTimBaiViet()` và `dangLaiBaiViet()` gọi `suaBai()`. Hàm này yêu cầu đăng nhập, tìm bài, cập nhật trạng thái và bộ đếm, lưu cả danh sách rồi gọi lại `hienThiBangTin()`.

### 20. Bình luận được lưu ở đâu?

Bình luận được thêm vào mảng `binhLuan` của bài viết. Mỗi bình luận có mã, tên tác giả và nội dung; danh sách bài viết được lưu lại trong `localStorage`.

### 21. Tệp đính kèm trong bài viết có phải được tải lên máy chủ không?

Không. Ảnh được đọc bằng `FileReader` thành Data URL và lưu trong dữ liệu trình duyệt. Tệp tài liệu của bài viết hiện chỉ lưu tên tệp; không có máy chủ chứa tệp để người khác tải xuống.

### 22. Vì sao có HTML được tạo trong JavaScript?

Số lượng bài viết thay đổi theo dữ liệu người dùng, nên `htmlBaiViet()` tạo một card cho mỗi object bài viết. HTML tĩnh giữ khung trang; JavaScript tạo phần lặp lại và cập nhật được sau mỗi tương tác.

## E. Bạn bè, hồ sơ và kiểm duyệt

### 23. Một lời mời kết bạn được lưu ra sao?

Trong `dt_ket_noi`, mỗi bản ghi có `maNguoiGui`, `maNguoiNhan` và `trangThai`. Khi gửi, trạng thái là `cho_xu_ly`; khi chấp nhận, đổi thành `da_ket_ban`; từ chối/hủy thì xóa bản ghi.

### 24. Vì sao dùng ba trạng thái/tab trong trang Bạn bè?

Ba tab tách các góc nhìn khác nhau: lời mời nhận được, lời mời đã gửi và danh sách bạn bè. `profile.js` lọc `dt_ket_noi` theo người đang đăng nhập và trạng thái để tạo nội dung tương ứng.

### 25. Báo cáo được xử lý như thế nào?

Người dùng gửi báo cáo từ menu bài viết; dữ liệu gồm mục tiêu, lý do, người báo cáo, ưu tiên và trạng thái chờ. `admin.js` lọc các báo cáo `cho_xu_ly`; khi admin quyết định, trạng thái báo cáo và bài mục tiêu được cập nhật.

### 26. Vì sao chỉ admin được xem trang kiểm duyệt?

`hienThiBangKiemDuyet()` kiểm tra `vaiTro` của người dùng hiện tại. Nếu không phải admin thì chuyển sang trang đăng nhập; nếu đúng thì hiện nội dung quản trị.

## F. Thông báo, thống kê và tài liệu

### 27. Thông báo được tạo từ đâu?

`ghiNhanHoatDong()` trong `post.js` ghi loại hoạt động, mã bài, chủ bài, người thực hiện, thời gian và trạng thái đã đọc vào `dt_hoat_dong`. `main.js` lọc hoạt động có chủ bài là người đang đăng nhập để tạo danh sách thông báo.

### 28. Khi nào một thông báo được đánh dấu đã đọc?

Khi bấm vào thông báo, JavaScript cập nhật bản ghi tương ứng trong `dt_hoat_dong`, lưu lại rồi chuyển đến bài viết. Nút đánh dấu tất cả cập nhật mọi hoạt động liên quan đến bài của người dùng đó.

### 29. Thống kê hiện có những chỉ số nào? Có giới hạn gì?

Modal trong `main.js` hiện có bài viết, lượt thích, bình luận và chia sẻ. Admin xem dữ liệu tổng; người dùng xem dữ liệu gắn với bài của mình. Bộ chọn khoảng ngày chưa được nối với phép tính và lượt xem chưa được ghi lại.

### 30. Nút Thích tài liệu hoạt động ra sao?

`document.js` dựng nút cho mỗi tài liệu. Khi bấm, listener yêu cầu đăng nhập, tìm tài liệu theo mã, đảo `daThich`, tăng/giảm `luotThich`, lưu lại bằng `KhoDuLieu.taiLieu.luu()` rồi render lại. Phần vừa thêm cần được chạy thử trên trình duyệt để xác nhận.

### 31. Nút Mở xem tài liệu đã mở tệp thật chưa?

Chưa. Nút hiện chỉ hiển thị `alert` với tên tệp. Dữ liệu tài liệu mặc định rỗng nếu chưa có trong `dt_tai_lieu`, và dự án hiện không có tệp tài liệu thật trong thư mục.

## G. Câu hỏi về cách viết mã

### 32. `event.preventDefault()` dùng để làm gì?

Nó ngăn hành vi mặc định của trình duyệt. Trong form, hành vi mặc định là tải lại/chuyển trang; chặn nó để JavaScript có thể kiểm tra và xử lý dữ liệu trước.

### 33. `closest()` dùng trong event delegation như thế nào?

Một listener đặt trên `document` nhận sự kiện từ phần tử con, sau đó `event.target.closest(selector)` tìm nút cha phù hợp. Cách này hữu ích khi HTML của các nút được tạo động sau khi trang tải.

### 34. Tại sao dùng `textContent` trong một số chỗ và `innerHTML` trong chỗ khác?

`textContent` chèn nội dung văn bản, không diễn giải nó thành HTML. `innerHTML` được dùng khi cần render cấu trúc HTML động; dữ liệu người dùng cần được escape trước khi chèn để giảm nguy cơ chèn markup không mong muốn.

### 35. `thoatHtml()` có tác dụng gì?

Hàm thay các ký tự đặc biệt như `&`, `<`, `>`, dấu nháy bằng entity HTML trước khi đưa văn bản vào template. Nó được dùng ở một số nơi render nội dung người dùng, nhưng không nên tuyên bố rằng toàn bộ dự án đã được bảo vệ hoàn toàn.

### 36. Làm sao thêm một trang mới theo cấu trúc hiện tại?

Tạo file HTML có khung trang và vùng chứa; nạp `data.js`, `main.js`, rồi script riêng; thêm kiểu vào CSS chung hoặc CSS trang nếu cần; dùng `KhoDuLieu` để đọc/ghi thay vì tự tạo khóa localStorage mới tùy tiện.

## H. Câu hỏi tình huống

### 37. Tại sao đăng bài xong không thấy bài?

Kiểm tra người dùng đã đăng nhập chưa, nội dung có rỗng không, sự kiện submit có gọi đúng `xuLyGuiBaiVietMoi()` không, `danhSachBaiViet` có tồn tại không, và dữ liệu có được ghi vào `dt_bai_viet` không.

### 38. Tại sao trang Bạn bè không hiển thị nội dung?

Kiểm tra đã đăng nhập, HTML có `khungNoiDungBanBe`, script `data.js`/`main.js`/`profile.js` được nạp đúng thứ tự và dữ liệu `dt_ket_noi` có bản ghi trạng thái phù hợp không.

### 39. Vì sao tài liệu không xuất hiện?

`document.js` chỉ render các mục có trong `KhoDuLieu.taiLieu.lay()` và vượt qua `coTheXemMuc()`. Nếu `dt_tai_lieu` đang rỗng thì trang không có card để hiển thị.

### 40. Nếu được phát triển tiếp, em sẽ làm gì?

Ưu tiên hoàn thiện mở/chia sẻ tệp trong kho tài liệu, nối bộ lọc thời gian thống kê, ghi lượt xem, rồi kiểm thử các luồng và cân nhắc backend để lưu trữ nhiều người dùng. Nêu rõ đây là kế hoạch, không phải tính năng đã hoàn thành.
