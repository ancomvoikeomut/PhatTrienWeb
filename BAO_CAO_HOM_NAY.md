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

## 20. Hiển thị trạng thái hàng chờ kiểm duyệt trống

- Trong `js/admin.js`, `hienThiBangKiemDuyet()` hiển thị thông báo "Không có báo cáo đang chờ xử lý" trong một hàng gộp sáu cột khi danh sách `dsBaoCaoCho` rỗng.
- Khi có báo cáo chờ, bảng tiếp tục render các hàng báo cáo như cũ.

Liên kết giữa file: HTML trong `admin.html` cung cấp `<tbody id="thanBangHangChoKiemDuyet">`; JavaScript trong `admin.js` render hàng dữ liệu hoặc trạng thái rỗng vào đó, dùng các class căn giữa/màu chữ mờ đã có trong `style.css`.

## 21. Thêm kho lưu hoạt động thống kê

- Trong `js/data.js`, thêm khóa `hoatDong` (`dt_hoat_dong`) vào `danh_muc_luutru` và thêm các phương thức `lay()`/`luu()` trong `KhoDuLieu.hoatDong`, dùng lại `layDuLieu()` và `luuDuLieu()`.
- Khôi phục khóa `ketNoi` bị thiếu trong danh mục và sửa lỗi dấu phẩy/tên biến để file chạy đúng.

Liên kết giữa file: các trang và hàm tương tác sẽ dùng `KhoDuLieu.hoatDong` để ghi/đọc nhật ký cho thống kê; khóa `ketNoi` tiếp tục phục vụ luồng bạn bè trong `main.js` và `profile.js`.

## 22. Thêm hàm ghi nhật ký hoạt động

- Trong `js/post.js`, `ghiNhanHoatDong(loai, bai)` đọc người dùng hiện tại, lấy danh sách từ `KhoDuLieu.hoatDong`, rồi thêm sự kiện gồm loại hành động, mã bài, mã chủ bài, mã người thực hiện và thời điểm.
- Hàm sửa lỗi biến danh sách để gọi `dsHoatDong.push()` thay vì `ds.HoatDong.push()`.

Liên kết giữa file: `post.js` gọi `KhoDuLieu.hoatDong.lay()/luu()` đã được khai báo trong `js/data.js`; danh sách này chuẩn bị dữ liệu cho thống kê theo người dùng và quản trị viên.

## 23. Kiểm tra form đăng nhập bằng JavaScript

- Trong `js/auth.js`, `xuLyDangNhap(event)` gọi `preventDefault()` để form không tải lại trang.
- Hàm lấy số điện thoại/email bằng `giaTri("dnLienHe").trim()` và mật khẩu bằng `giaTri("dnMatKhau")`.
- Nếu một trong hai ô trống, hàm hiện thông báo lỗi bằng `hienThiThongBaoXacThuc()` và `return`, không tìm tài khoản.
- Email được chuẩn hóa bằng `toLowerCase()` ở cả dữ liệu nhập và tài khoản lưu trữ để tránh lệch chữ hoa/chữ thường.
- Chỉ tài khoản thỏa mãn cả liên hệ và mật khẩu mới được ghi vào `KhoDuLieu.nguoiDung`.

Liên kết giữa file: `login.html` gửi dữ liệu qua `onsubmit="xuLyDangNhap(event)"`; `auth.js` kiểm tra dữ liệu, đọc tài khoản qua `KhoDuLieu.taiKhoan` trong `data.js`, rồi ghi người đang đăng nhập qua `KhoDuLieu.nguoiDung`.

## 24. Điều khiển nút thống kê trang cá nhân

- Trong `my-pro5.html`, nút thống kê được thêm `id="nutThongKe"` để JavaScript có thể tìm và ẩn nút theo đúng hồ sơ đang xem.
- Trong `js/my-pro5.js`, khối kiểm tra không còn chạy từ đầu file khi nút chưa chắc đã tồn tại.
- Sau khi xác định `laHoSoCuaToi`, hàm dùng `classList.toggle("an", !laHoSoCuaToi)` để ẩn nút trên hồ sơ người khác và giữ nút trên hồ sơ của người đang đăng nhập.

Liên kết giữa file: `my-pro5.html` tạo nút và gọi `moThongKe()`; `my-pro5.js` quyết định ẩn/hiện nút sau khi đọc tham số `nguoiDung` trên URL.

## 25. Sửa lỗi khởi tạo hộp thống kê

- Trong `js/main.js`, sửa thuộc tính `innerHTMl` thành `innerHTML` để HTML trong modal thống kê được thêm vào phần tử `nenThongKe`.
- Xóa dấu `;` thừa sau thẻ `</section>` trong chuỗi template để phần tử modal được tạo đúng cú pháp.
- Sau khi tạo, hàm `moThongKe()` thêm lớp `dang-mo` để class `.nen-mo.dang-mo` trong `style.css` hiển thị modal.

Liên kết giữa file: nút trong `my-pro5.html` và `admin.html` gọi `moThongKe()` trong `main.js`; `style.css` điều khiển lớp nền và khung thống kê.

## 26. Sửa listener header bị lồng sai

- Trong `js/main.js`, sửa lại `document.addEventListener("click", ...)` để nút avatar, đóng thống kê, đăng xuất, đổi theme và mở menu tiện ích được xử lý ngoài điều kiện bấm nền modal.
- Vùng nền modal vẫn chỉ đóng modal; không làm cản các handler riêng của nút header.
- Sau sửa, menu tiện ích có thể mở lại và nút đăng xuất được render/nhận click khi đang có người dùng trong `localStorage`.

Liên kết giữa file: `hienThiDauTrang()` trong `main.js` render nút đăng xuất và menu; listener mới bắt các nút đó trong `document`. Trang cá nhân vẫn được mở bởi handler avatar.

## 27. Cập nhật số liệu thống kê và ghi thêm hoạt động

- Trong `js/main.js`, sửa `getElementByid` thành `getElementById`, sửa `string(...)` thành `String(...)`, và đồng nhất ID/lớp so sánh của ô Chia sẻ thành `thongKeChiaSe` và `"chia_se"`.
- Trong `js/post.js`, `guiBinhLuan()` gọi `ghiNhanHoatDong("binh_luan", b)` sau khi thêm bình luận.
- Trong `js/post.js`, `chiaSeBaiViet()` gọi `ghiNhanHoatDong("chia_se", b)` khi bài được chia sẻ.
- Loại bỏ ghi trùng bình luận để mỗi bình luận chỉ tạo một bản ghi `"binh_luan"`.

Liên kết giữa file: hai hàm tương tác trong `post.js` ghi loại hoạt động qua `KhoDuLieu.hoatDong`; `main.js` đọc danh sách đó và cập nhật các phần tử `thongKeBaiViet`, `thongKeLuotThich`, `thongKeBinhLuan`, `thongKeChiaSe`.

## 28. Thêm bộ chọn khoảng thời gian vào modal thống kê

- Trong `js/main.js`, phần HTML của modal `nenThongKe` được bổ sung `.boc-chon-ky-thong-ke`, nút `.nut-mo-ky-thong-ke` và menu `.menu-ky-thong-ke`.
- Menu có các tùy chọn `data-so-ngay="7"`, `"14"`, `"30"` và `"90"`; `"30"` được đánh dấu là lựa chọn mặc định.
- Đây là HTML được tạo động vì modal chỉ cần tồn tại sau khi người dùng bấm nút Thống kê; HTML tĩnh không cần một phần modal luôn ẩn trên mọi trang.

Liên kết giữa file: `js/main.js` tạo modal bằng `innerHTML`; `css/style.css` đã có CSS cho `.boc-chon-ky-thong-ke`, `.nut-mo-ky-thong-ke`, `.menu-ky-thong-ke` và các class con. Chưa nối sự kiện mở menu hoặc lọc số liệu theo ngày.

## 29. Cải thiện giao diện trang cá nhân

- Trong `css/style.css`, tăng chiều cao ảnh bìa và thêm họa tiết sáng, khoảng lồng avatar, bóng và đường viền nhẹ.
- Avatar trang cá nhân tăng kích thước một chút và nổi rõ hơn nhờ viền trắng/bóng đổ.
- Khối tên, tiểu sử và nút Thống kê được căn thành một hàng gọn; tên chiếm phần lớn chiều rộng, nút được căn bên phải.
- Giảm khoảng cách giữa phần đầu trang và phần nội dung để bố cục không còn trống quá lớn.
- Trên màn hình dưới `768px`, phần thông tin tự chuyển thành bố cục dọc; nút Thống kê căn giữa.

Liên kết giữa file: `my-pro5.html` cung cấp khung avatar/tên/nút; `my-pro5.js` chỉ quyết định ẩn/hiện nút; `style.css` chịu toàn bộ bố cục và màu sắc.

## 30. Đổi màu ảnh bìa trang cá nhân sang tông công nghệ

- Trong `css/style.css`, đổi ảnh bìa từ gradient xanh dương-tím sang gradient xanh ngọc đậm: xanh than `#0f172a`, xanh teal `#164e63`, cyan `#0891b2`.
- Bổ sung điểm sáng cyan ở góc trên bên phải để tạo cảm giác công nghệ và chiều sâu.
- Đổi các vòng trang trí thành màu cyan trong suốt thay cho trắng xám để đồng bộ với ảnh bìa.

Liên kết giữa file: `my-pro5.html` cung cấp `.anh-bia-ca-nhan`; `style.css` điều khiển màu và họa tiết, không cần thay đổi JavaScript.

## 31. Đổi ảnh bìa sang combo xanh rêu - xanh ngọc

- Trong `css/style.css`, đổi gradient ảnh bìa thành xanh rêu `#14532d`, xanh lá `#15803d` và xanh ngọc `#5eead4`.
- Điểm sáng góc ảnh chuyển sang xanh mint `#a7f3d0`, các vòng trang trí đổi sang bạc xanh trong suốt.

Liên kết giữa file: không thay đổi HTML/JavaScript; chỉ cập nhật giao diện trong `css/style.css` cho `.anh-bia-ca-nhan` và hai họa tiết giả.

## 32. Đổi nền và header trang cá nhân theo combo xanh rêu - mint

- Trong `my-pro5.html`, thêm class `trang-ca-nhan` lên `<body>` để CSS chỉ đồng bộ màu cho trang hồ sơ.
- Trong `css/style.css`, `.trang-ca-nhan` dùng nền trắng-xanh mint nhạt với điểm sáng ở góc phải.
- Header trang cá nhân đổi sang gradient xanh rêu; ô tìm kiếm, nút tiện ích và avatar dùng nền mint trong suốt để đồng bộ.

Liên kết giữa file: class trên `my-pro5.html` làm cầu nối với CSS; không cần thay đổi JavaScript.

## 33. Áp dụng combo xanh rêu - kem - cam đất

- Trong `css/style.css`, nền trang cá nhân đổi sang `#f6f4ec`.
- Header trang cá nhân đổi sang màu xanh rêu đậm `#17505a`.
- Ảnh bìa dùng gradient `135deg` từ xanh rêu `#1f6b45` đến nâu kem `#9e8e68`.
- Họa tiết tròn trên ảnh bìa dùng trắng trong suốt `rgba(255, 255, 255, 0.10)`.
- Card, khung thống kê và ô chỉ số đổi nền trắng `#ffffff`, viền kem `#ebe8d3`.
- Số liệu thống kê và tab đang chọn dùng xanh rêu `#1f6b45`; gạch tab chọn dùng cam đất `#e9ba3c`.

Liên kết giữa file: màu chỉ áp dụng qua class `trang-ca-nhan` trên `<body>` trong `my-pro5.html`; `style.css` chịu phần định dạng, không cần thay đổi JavaScript.

## 34. Đổi sang combo tím indigo - hồng

- Trong `css/style.css`, thay combo xanh rêu - kem bằng header indigo `#6c5ce7`, ảnh bìa gradient indigo `#6c5ce7` sang hồng `#ff7eb6`, nền lavender rất nhạt `#f8f6ff`.
- Card dùng nền trắng và viền lavender `#e9e4fa`; tab đang chọn và số liệu dùng indigo; gạch tab dùng vàng `#ffc145`.
- Nút Thống kê đổi sang nền trắng, chữ indigo và viền lavender.
- Họa tiết trên ảnh bìa tăng độ hiện diện với màu trắng trong suốt `rgba(255, 255, 255, 0.2)`.

Liên kết giữa file: chỉ cập nhật CSS áp dụng cho `body.trang-ca-nhan`; không ảnh hưởng bảng tin hoặc trang khác.

## 35. Đồng bộ combo indigo - hồng trên toàn bộ website

- Trong `css/style.css`, cập nhật biến màu gốc để màu chủ đạo là indigo `#6c5ce7`, hover indigo đậm `#5848c8`, nền lavender `#f8f6ff`, viền `#e9e4fa`.
- Header trên tất cả trang dùng nền indigo; nút tiện ích/avatar dùng trắng trong suốt và ô tìm kiếm nền sáng.
- Trang chủ dùng nền lavender pha hồng nhạt; banner chào mừng và thẻ Góc học tập chuyển sang gradient indigo - hồng; menu điều hướng và chip chủ đề đồng bộ.
- Trong `css/auth.css`, form đăng nhập/đăng ký đổi tab, nút gửi và trạng thái focus theo cùng bảng màu.
- Các rule trang cá nhân tiếp tục giữ ảnh bìa indigo - hồng và tab đang chọn có điểm nhấn vàng `#ffc145`.

Liên kết giữa file: biến màu và các component chung nằm trong `style.css`, dùng bởi các trang có stylesheet này; trang đăng nhập tải thêm `auth.css` nên các màu đặc thù form được cập nhật riêng. Không thay đổi JavaScript/HTML.

## 36. Hoàn thiện chuông thông báo

- Trong `js/post.js`, mỗi lượt thích, bình luận, đăng lại hoặc chia sẻ được lưu với trạng thái chưa đọc.
- Trong `js/main.js`, chuông hiển thị số thông báo chưa đọc liên quan đến bài viết của người đang đăng nhập; danh sách ghi tên người thực hiện, nội dung tương tác và thời gian.
- Có thể đánh dấu từng mục hoặc toàn bộ là đã đọc. Chọn một thông báo sẽ mở bảng tin và đưa tới bài viết liên quan.
- Trong `index.html`, `admin.html` và `banbe.html`, đánh dấu nút chuông để dùng chung xử lý; header được tạo động cũng có chuông.
- Trong `css/style.css`, thêm kiểu cho huy hiệu và bảng thông báo theo màu indigo-lavender của website.

Liên kết giữa file: `post.js` ghi hoạt động vào `KhoDuLieu.hoatDong` trong `data.js`; `main.js` lọc hoạt động theo chủ bài viết, cập nhật trạng thái đã đọc và điều hướng; `index.html`/`admin.html`/`banbe.html` cùng header tạo động cung cấp nút; `style.css` định dạng menu và huy hiệu.

## 37. Làm nút thích tài liệu hoạt động

- Trong `js/document.js`, nút Thích yêu cầu đăng nhập, bật/tắt trạng thái đã thích và cập nhật số lượt thích.
- Trạng thái và số lượt thích được lưu trong `KhoDuLieu.taiLieu`, nên vẫn giữ nguyên khi tải lại trang.
- Giao diện nút đổi giữa “Thích” và “Đã thích”, đồng thời hiển thị trạng thái đã bật.

Liên kết giữa file: `document.js` dựng nút cho mỗi tài liệu, xử lý lượt bấm và lưu dữ liệu qua `KhoDuLieu.taiLieu` đã có trong `data.js`; không cần đổi cấu trúc HTML.

## 38. Đồng bộ code mới từ `origin/main` và ghép lại tính năng bản cũ

- Merge bản mới từ `origin/main` (`dab40fd`) vào nhánh `feat/phan-cua-ban` (commit `4f32498`), tạo file đối chiếu [SO_SANH_BAN_MOI_VA_CU.md](./SO_SANH_BAN_MOI_VA_CU.md).
- Khôi phục **Chế độ tối (Dark mode)** trong `js/main.js` (`KHOA_GIAO_DIEN`, `taiGiaoDien()`, `doiGiaoDien()`, `capNhatNutGiaoDien()`, `ganNutDoiGiaoDien()`) và `css/style.css` (`:root[data-theme="dark"]` đồng bộ cho tất cả trang gồm `index.html`, `banbe.html`, `document.html`, `my-profile.html`, `admin.html`).
- Khôi phục **nút thích tài liệu bật/tắt** (`Thích` ↔ `Đã thích`) dùng cờ `daThich` và `aria-pressed` trong `js/document.js`.
- Khôi phục **lọc hàng chờ kiểm duyệt** chỉ hiện báo cáo `cho_xu_ly` và dòng thông báo khi trống trong `js/admin.js`.
- Khôi phục **nhật ký hoạt động thống kê**: thêm `KhoDuLieu.hoatDong` trong `js/data.js`, hàm `ghiNhanHoatDong()` trong `js/post.js` (ghi khi thích, đăng lại, chia sẻ), và hàm `capNhatChiSoThongKe()` lọc theo khoảng ngày trong `js/main.js`.

## 39. Bổ sung Bước 1 & Bước 2 cho Kho tài liệu (`js/data.js`, `document.html`)

- Trong `js/data.js`: thêm `ngayDang` và `nguoiLuu: []` vào 3 tài liệu mẫu trong `TAI_LIEU_MAC_DINH` để hỗ trợ sắp xếp theo thời gian và lưu tài liệu riêng theo từng tài khoản.
- Trong `document.html`:
  - Thêm thanh công cụ `.thanh-cong-cu-tai-lieu` gồm 2 tab (`Tất cả`, `Đã lưu`), nút `+ Chia sẻ tài liệu`, ô tìm kiếm `#oTimTaiLieu` (`oninput`), dropdown lọc chủ đề `#locChuDeTaiLieu` và sắp xếp `#sapXepTaiLieu` (`onchange`).
  - Thêm 2 modal ẩn: `#nenChiaSeTaiLieu` (form đăng tài liệu mới kèm chọn file) và `#nenXemTaiLieu` (khung xem trước tài liệu).
  - Xóa đoạn text thừa `div id="luoiTheTaiLieu"` bị dán nhầm trước thẻ `<header>`.

## 40. Hoàn thiện Kho tài liệu, Gửi/nhận tài liệu & Kiểm duyệt bài viết

- **Kho tài liệu (`js/document.js`, `document.html`, `css/style.css`):**
  - Tìm kiếm theo tên, tác giả, chủ đề; lọc theo chủ đề; sắp xếp mới nhất / cũ nhất / lượt thích / lượt tải.
  - Lưu / bỏ lưu tài liệu riêng theo từng tài khoản (`nguoiLuu`), xem qua tab `Đã lưu`.
  - Chia sẻ tài liệu mới (hỗ trợ đính kèm tệp qua `FileReader`), mở xem trước trong modal `#nenXemTaiLieu`, và tải tệp thật về máy (`Blob` hoặc base64).
- **Chia sẻ tài liệu với bạn bè (`js/data.js`, `banbe.html`, `js/banbe.js`):**
  - Thêm kho `KhoDuLieu.taiLieuGuiNhan`, tab `Tài liệu đã nhận` trên `banbe.html`.
  - Khi gửi tài liệu sẽ lưu lịch sử gửi/nhận, tạo thông báo mới trong `KhoDuLieu.thongBao`, và cập nhật chuông ngay lập tức; hỗ trợ tải & xóa.
- **Kiểm duyệt bài viết (`admin.html`, `js/admin.js`, `js/post.js`):**
  - Thêm modal xem chi tiết nội dung & ảnh bài viết bị báo cáo (`xemChiTietBaoCao()`).
  - Admin yêu cầu chỉnh sửa kèm lý do (`ghiChuKiemDuyet`); tác giả sửa và gửi duyệt lại (`guiDuyetLaiBaiViet()`), bài quay về hàng chờ với trạng thái `Gửi duyệt lại`.
