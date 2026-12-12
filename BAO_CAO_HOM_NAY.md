# Báo cáo công việc - 12/12/2026

## 1. Tổng quan

Hôm nay đã hoàn thiện luồng kết bạn cơ bản bằng `localStorage`, trang hiển thị lời mời và danh sách bạn bè, quy tắc xem nội dung phạm vi "Bạn bè", và menu đăng xuất mở từ biểu tượng tiện ích trên header.

Dự án hiện vẫn lưu dữ liệu trên trình duyệt bằng `localStorage`, chưa có backend. Vì vậy, tài khoản, lời mời và trạng thái kết bạn chỉ được chia sẻ trong cùng trình duyệt và cùng bộ dữ liệu local.

## 2. Các file liên quan

- [`js/main.js`](./js/main.js): hàm gửi và xử lý lời mời, kiểm tra quyền xem nội dung, cập nhật avatar/header, mở menu tiện ích và đăng xuất.
- [`js/profile.js`](./js/profile.js): hiển thị lời mời kết bạn, danh sách bạn bè và xử lý thao tác trên trang Bạn bè.
- [`js/data.js`](./js/data.js): lớp truy cập `localStorage`, bao gồm danh sách kết nối `KhoDuLieu.ketNoi`.
- [`css/style.css`](./css/style.css): cách định vị và ẩn/hiện menu tiện ích.
- [`index.html`](./index.html), [`admin.html`](./admin.html), [`banbe.html`](./banbe.html): đánh dấu nút lưới tiện ích để JavaScript có thể bắt sự kiện bấm.

## 3. Dữ liệu kết bạn

Danh sách kết nối được đọc/ghi qua `KhoDuLieu.ketNoi`. Mỗi lời mời có dạng:

```js
{
  maNguoiGui: "ma-tai-khoan-gui",
  maNguoiNhan: "ma-tai-khoan-nhan",
  trangThai: "cho_xu_ly"
}
```

Trạng thái được sử dụng:

- `"cho_xu_ly"`: lời mời đang chờ người nhận trả lời.
- `"da_ket_ban"`: lời mời đã được chấp nhận, hai tài khoản được xem là bạn bè.

## 4. Luồng gửi lời mời

1. Người dùng bấm nút `.nut-ket-ban-noi` trên thẻ nổi hồ sơ.
2. Listener bấm trong `main.js` tìm nút bằng `closest()` và đọc mã người nhận từ `data-ma-nguoi-nhan`.
3. Listener gọi `guiLoiMoiKetBan(maNguoiNhan)`.
4. Hàm yêu cầu đăng nhập, chặn trường hợp tự gửi cho chính mình, và dùng `some()` để kiểm tra đã có kết nối nào giữa hai người hay chưa.
5. Nếu chưa có, hàm thêm bản ghi trạng thái `"cho_xu_ly"` vào danh sách và lưu bằng `KhoDuLieu.ketNoi.luu()`.

## 5. Hiển thị và xử lý lời mời

`profile.js` khởi tạo trang Bạn bè sau khi HTML tải xong. Nếu người dùng chưa đăng nhập, trang gọi `yeuCauDangNhap()` và dừng việc render.

- `hienThiLoiMoiKetBan()` lọc các bản ghi có `maNguoiNhan` là người đang đăng nhập và trạng thái `"cho_xu_ly"`. Mỗi lời mời được hiển thị thành thẻ có nút Chấp nhận và Từ chối.
- Khi bấm một trong hai nút, listener đọc `data-ma-nguoi-gui` và `data-hanh-dong-loi-moi`, sau đó gọi `xuLyLoiMoiKetBan(maNguoiGui, chapNhan)`.
- `xuLyLoiMoiKetBan()` dùng `findIndex()` để tìm đúng lời mời đang chờ. Nếu không tìm thấy, hàm dừng lại. Nếu chấp nhận, hàm đổi trạng thái thành `"da_ket_ban"`; nếu từ chối, hàm dùng `splice()` xóa lời mời. Sau đó danh sách được lưu và trang được render lại.

## 6. Hiển thị danh sách bạn bè

`hienThiTatCaBanBe()` lọc các kết nối có trạng thái `"da_ket_ban"` và tìm tài khoản ở đầu còn lại của mỗi kết nối. Kết nối có thể được lưu theo cả hai chiều gửi/nhận, nên hàm kiểm tra cả hai trường hợp.

Hàm sử dụng `Set` để tránh hiển thị trùng mã bạn bè, sau đó tìm thông tin tài khoản và tạo thẻ bằng `taoTheBanBe()`. Nếu không có bạn bè, trang hiện thông báo danh sách trống.

## 7. Quyền xem nội dung phạm vi "Bạn bè"

`coTheXemMuc()` trong `main.js` kiểm tra quyền theo thứ tự:

1. Mục không có phạm vi hoặc có phạm vi `"Công khai"` thì được xem.
2. Mục riêng tư cần người dùng đăng nhập.
3. Admin và tác giả được xem.
4. Nếu phạm vi là `"Bạn bè"`, hàm tìm mã tác giả và kiểm tra có bản ghi kết nối `"da_ket_ban"` giữa tác giả và người đang xem hay không.
5. Lời mời `"cho_xu_ly"` không được tính là bạn bè. Các phạm vi riêng tư khác, chẳng hạn `"Chỉ mình tôi"`, không được mở cho người khác.

Bài viết có `maTacGia`; một số tài liệu có thể chỉ có tên `tacGia`, nên hàm có thêm bước tìm tài khoản tác giả theo tên để lấy mã.

## 8. Menu tiện ích và đăng xuất

Nút lưới trên header được đánh dấu bằng `data-mo-tien-ich`. `hienThiDauTrang()` tạo menu trong khung nút tiện ích, gồm nút có `data-dang-xuat`.

Menu mặc định được ẩn bằng CSS (`display: none`). Khi bấm nút lưới, listener trong `main.js` bật/tắt lớp `"dang-mo"`; CSS hiển thị menu khi lớp này được thêm. Bấm ra ngoài menu sẽ đóng menu và đặt lại `aria-expanded`.

Khi bấm nút đăng xuất, listener gọi `dangXuat()`. Hàm này ghi `null` vào dữ liệu người dùng hiện tại và chuyển đến `login.html?tab=dang-nhap`. Danh sách tài khoản và kết nối không bị xóa.

Hiện menu chỉ có chức năng Đăng xuất. Chức năng Cài đặt chưa được thêm.

## 9. Điểm logic cần nhớ

- `some()` trả về true/false và dùng để kiểm tra đã có kết nối hay chưa.
- `findIndex()` trả về vị trí phần tử đầu tiên thỏa điều kiện; nếu không tìm thấy thì trả về `-1`.
- `splice(viTri, 1)` xóa một phần tử tại vị trí được tìm.
- `filter()` lọc danh sách; `map()` chuyển mỗi phần tử thành thẻ HTML; `join("")` ghép các thẻ lại.
- Các mã tài khoản được chuyển qua `String(...)` ở một số phép so sánh để tránh sai khác giữa mã dạng số và dạng chuỗi.
- `thoatHtml()` được dùng trước khi đưa tên/tiểu sử vào HTML để tránh nội dung nhập vào bị hiển thị như mã HTML.
- Các nút được tạo động được bắt sự kiện bằng event delegation trên `document`, vì listener vẫn hoạt động sau khi nội dung được render lại.
- `data-*` là thuộc tính làm cầu nối giữa HTML và JavaScript; ví dụ `data-mo-tien-ich` và `data-dang-xuat`.

## 10. Kiểm thử và giới hạn

- Chưa chạy kiểm thử tự động hoặc kiểm tra trên trình duyệt cho các thay đổi mới nhất.
- Cần thử thủ công bằng hai tài khoản: gửi lời mời, đăng nhập tài khoản nhận, chấp nhận/từ chối, kiểm tra danh sách bạn bè và thử nội dung phạm vi "Bạn bè".
- Đăng xuất chỉ xóa người dùng hiện tại trong `localStorage`; đây là luồng demo phía trình duyệt, không thay thế xác thực đăng xuất trên máy chủ.

## 11. Bổ sung quản lý bạn bè

Sau báo cáo ban đầu, trang Bạn bè được bổ sung:

- Tab "Lời mời đã gửi": lọc kết nối do người đang đăng nhập gửi và còn trạng thái `"cho_xu_ly"`, hiển thị người nhận cùng nút "Hủy lời mời".
- Hủy lời mời: `huyLoiMoiKetBan(maNguoiNhan)` chỉ tìm bản ghi đúng chiều gửi, đúng người nhận và còn chờ; sau đó xóa bản ghi khỏi danh sách kết nối và lưu lại.
- Hủy kết bạn: danh sách bạn bè có nút "Hủy kết bạn". `huyKetBan(maBanBe)` hỏi xác nhận, tìm quan hệ `"da_ket_ban"` theo cả hai chiều, xóa quan hệ và lưu lại.
- Listener trong `profile.js` phân biệt thao tác trên nút qua `data-hanh-dong-loi-moi` và `data-hanh-dong-ban-be`, gọi đúng hàm xử lý ở `main.js`, rồi render lại danh sách.

Chưa xác nhận các thao tác mới trên trình duyệt; cần kiểm thử thủ công hủy lời mời ở cả tab đã gửi và hủy bạn bè sau khi xác nhận.

## 12. Trang trí giao diện trang chủ

Trang chủ được bổ sung màu sắc theo tông xanh dương - tím, mức độ vừa phải:

- Thêm banner chào mừng cộng đồng học tập vào đầu khu vực bảng tin.
- Thêm biểu tượng cho các mục điều hướng bên trái và hiệu ứng chuyển màu khi rê chuột.
- Tạo nền trang chuyển sắc nhẹ; tăng điểm nhấn cho khung đăng bài bằng viền và bóng mềm.
- Giới hạn nền và trang trí riêng cho `body.trang-chu` để không ảnh hưởng các trang khác.
- Chỉ chỉnh HTML/CSS, không thay đổi xử lý JavaScript hay dữ liệu.

Chưa xem trực tiếp kết quả trên trình duyệt; cần kiểm tra thêm ở màn hình máy tính và điện thoại.

## 13. Thông báo khi bảng tin trống

Trong `hienThiBangTin()` của `js/post.js`, nội dung khi danh sách rỗng được tách thành các trường hợp:

- Tab bài đăng lại có thông báo riêng như trước.
- Nếu kho bài viết thật sự rỗng và người dùng đang ở bảng tin chính, hiển thị lời chào mời người dùng đăng bài đầu tiên.
- Nếu đang tìm kiếm hoặc dùng bộ lọc mà không có kết quả, tiếp tục hiển thị thông báo không tìm thấy bài phù hợp.

`aria-live="polite"` giúp công nghệ hỗ trợ nhận biết nội dung trạng thái được cập nhật. Các lớp `trang-thai-rong` và `bieu-tuong-trang-thai-rong` được thêm để có thể trang trí trạng thái này bằng CSS ở bước tiếp theo.

## 14. Thêm nội dung tĩnh cho cột phải trang chủ

Trong `index.html`, thẻ `<aside class="cot-phai" id="hopGoiYKhachPhai">` ở cuối `main.khung-ung-dung` được bổ sung hai khu vực:

- "Góc học tập": biểu tượng bóng đèn, nhãn và một mẹo học tập.
- "Chủ đề khám phá": các nhãn chủ đề Lập trình, Toán và Ngoại ngữ.

Các class `goi-y-hoc-tap`, `bieu-tuong-goi-y`, `nhan-goi-y`, `chu-de-hoc-tap`, `nhom-chu-de` và `the-chu-de` là điểm móc để thêm kiểu dáng trong `css/style.css`. Đây là HTML tĩnh, hiện chưa liên kết với JavaScript hoặc dữ liệu; các chủ đề chưa phải nút tương tác.

Sau đó, trong `css/style.css` (ngay trước phần `/* dang bai */`), thêm kiểu cho các class trên:

- `goi-y-hoc-tap`: nền gradient xanh - tím, họa tiết vòng tròn mờ, chữ sáng và bóng nhẹ.
- `bieu-tuong-goi-y` và `nhan-goi-y`: tạo ô biểu tượng và nhãn nhỏ để phân cấp nội dung.
- `chu-de-hoc-tap`, `nhom-chu-de`, `the-chu-de`: căn chủ đề thành các chip bo tròn, tự xuống dòng khi thiếu chỗ.

Liên kết giữa file: HTML trong `index.html` cung cấp class; `css/style.css` dùng các class đó để trình bày. Không cần JavaScript cho các thẻ tĩnh này.

## 15. Đổi tên thương hiệu trên banner

- Trong `index.html`, đổi chữ "EduConnect" thành "Tbook" ở tiêu đề banner chào mừng (`.loi-chao-bang-tin h1`).
- Đây là nội dung HTML tĩnh; CSS tiếp tục định dạng tiêu đề qua `.loi-chao-bang-tin h1`. Không cần thay đổi JavaScript hay dữ liệu.

## 16. Thêm chế độ tối

- Trong `js/main.js`, menu tiện ích được bổ sung nút `data-doi-giao-dien`. Listener click đổi `data-theme` trên phần tử `<html>` giữa `light` và `dark`, cập nhật nhãn/`aria-pressed`, và lưu lựa chọn vào `localStorage` với khóa `dt_che_do_giao_dien`.
- Khi trang tải, `taiGiaoDien()` đọc lựa chọn đã lưu để giữ chế độ đã chọn giữa các trang và các lần mở lại.
- Menu tiện ích được khởi tạo cả khi chưa đăng nhập để khách vẫn đổi được giao diện; nút đăng xuất chỉ được tạo khi có người dùng.
- Trong `css/style.css`, `:root[data-theme="dark"]` đổi các biến màu nền, chữ, viền và bóng. Các quy tắc bổ sung xử lý nền trang chủ, nút viền, ô nhập liệu, thẻ gợi ý, nút kết bạn, trang cá nhân và chip chủ đề.
- Trong `css/auth.css`, thêm màu tối cho thẻ đăng nhập/đăng ký, tab, nhãn, ô nhập liệu và hộp tài khoản mẫu để giao diện xác thực đồng bộ với các trang còn lại.

Liên kết giữa file: `main.js` gắn `data-theme` và lưu lựa chọn; `style.css` và `auth.css` đọc `data-theme` để áp dụng màu cho giao diện chính và trang đăng nhập/đăng ký. Nút trong menu được tạo động bởi `main.js`, nên không cần sửa HTML tĩnh.

## 17. Bỏ thuộc tính `required` khỏi các form

- Trong `login.html`, bỏ `required` khỏi các trường đăng nhập và đăng ký. Kiểm tra đầu vào vẫn do `xuLyDangNhap()` và `xuLyDangKy()` trong `js/auth.js` xử lý.
- Trong `index.html`, bỏ `required` khỏi ô nội dung bài đăng; `xuLyGuiBaiVietMoi()` trong `js/post.js` báo lỗi nếu nội dung trống.
- Trong form bình luận được tạo bởi `js/post.js`, bỏ `required`; `guiBinhLuan()` tự kiểm tra nội dung và báo khi để trống.

Liên kết giữa file: HTML không còn dùng validation mặc định của trình duyệt; các handler trong `auth.js` và `post.js` chịu trách nhiệm kiểm tra dữ liệu trước khi lưu.

## 18. Ẩn bài viết đã bị kiểm duyệt loại bỏ

- Trong `js/post.js`, `locBaiViet()` bỏ qua bài có `trangThai === "da_xoa"` trước khi lọc theo quyền xem, tab cá nhân hoặc từ khóa.
- `js/admin.js` đã cập nhật trạng thái bài viết thành `"da_xoa"` khi quản trị viên chọn "Loại bỏ"; bộ lọc bảng tin hiện dùng trạng thái đó để ẩn bài ở bảng tin và trang cá nhân.

Liên kết giữa file: thao tác kiểm duyệt trong `admin.js` lưu trạng thái vào `KhoDuLieu.baiViet`; `post.js` đọc trạng thái đó khi render. Dữ liệu cũ không có `trangThai` vẫn hiển thị như trước.

## 19. Chỉ hiển thị báo cáo đang chờ kiểm duyệt

- Trong `js/admin.js`, `hienThiBangKiemDuyet()` tạo `dsBaoCaoCho` từ các báo cáo có trạng thái `"cho_xu_ly"`.
- Bộ đếm báo cáo chờ và các hàng trong bảng kiểm duyệt cùng dùng danh sách đã lọc, nên báo cáo đã được duyệt, yêu cầu sửa hoặc loại bỏ sẽ không còn nằm trong hàng chờ.
- `dsBaoCao` đầy đủ vẫn được giữ để `xuLyBaoCaoKiemDuyet()` tìm và cập nhật trạng thái báo cáo.

Liên kết giữa file: `admin.js` cập nhật trạng thái rồi gọi render lại; danh sách chờ mới được tạo từ dữ liệu đã lưu.
