# TBook - Mô tả code và liên kết giữa các file

Tài liệu này đi theo luồng dữ liệu và sự kiện để có thể giải thích code khi thi. Khi đọc code, hãy tìm điểm bắt đầu ở HTML, lần theo script được nạp, rồi theo sự kiện tới hàm cập nhật dữ liệu.

## 1. Bản đồ dự án

```text
HTML (cấu trúc và điểm móc DOM)
  ├─ css/style.css        → giao diện dùng chung
  ├─ css/auth.css         → giao diện trang đăng nhập/đăng ký
  └─ js/data.js           → lớp đọc/ghi localStorage
       └─ js/main.js      → hàm dùng chung, header, quyền, thông báo, thống kê
            └─ JS riêng trang → chức năng cụ thể
```

Thứ tự script là quan trọng vì các file dùng biến/hàm toàn cục được định nghĩa trước đó. Các file hiện dùng script thông thường, không phải module `import`/`export`.

## 2. Trang HTML và các script của trang

| HTML | CSS | Thứ tự JavaScript | Khu vực chính |
|---|---|---|---|
| `index.html` | `css/style.css` | `data.js` → `main.js` → `post.js` | `danhSachBaiViet`, form đăng bài, tìm kiếm |
| `login.html` | `style.css` → `auth.css` | `data.js` → `main.js` → `auth.js` | form đăng nhập/đăng ký |
| `banbe.html` | `style.css` | `data.js` → `main.js` → `profile.js` | `khungNoiDungBanBe` |
| `my-pro5.html` | `style.css` | `data.js` → `main.js` → `my-pro5.js` → `post.js` | hồ sơ và `danhSachBaiViet` |
| `admin.html` | `style.css` | `data.js` → `main.js` → `admin.js` | số liệu và bảng báo cáo |
| `document.html` | `style.css` | `data.js` → `main.js` → `document.js` | `luoiTaiLieu` |

## 3. Trách nhiệm của từng file JavaScript

### `js/data.js` - lớp dữ liệu

- Khai báo tên các khóa lưu trữ trong `danh_muc_luutru`.
- Khai báo các trạng thái/phạm vi dùng chung như `PHAM_VI`, `BAI_NEN`.
- `layDuLieu(khoa, macDinh)` đọc JSON, khởi tạo mặc định nếu chưa có dữ liệu.
- `luuDuLieu(khoa, duLieu)` chuyển dữ liệu thành JSON rồi ghi vào `localStorage`.
- `KhoDuLieu` cung cấp cặp hàm `lay()`/`luu()` hoặc `dat()` cho từng nhóm dữ liệu.
- `layNguoiDung()` trả về phiên hiện tại.

Các khóa hiện có:

| Nhóm | Khóa localStorage | Mục đích |
|---|---|---|
| Tài khoản | `dt_tai_khoan` | Danh sách tài khoản |
| Người dùng hiện tại | `dt_nguoi_dung` | Phiên đang đăng nhập; `null` nếu đã đăng xuất |
| Bài viết | `dt_bai_viet` | Nội dung bài và trạng thái tương tác |
| Báo cáo | `dt_bao_cao` | Hàng đợi báo cáo nội dung |
| Tài liệu | `dt_tai_lieu` | Danh mục tài liệu |
| Kết nối | `dt_ket_noi` | Lời mời và quan hệ bạn bè |
| Hoạt động | `dt_hoat_dong` | Dữ liệu thông báo/thống kê |

### `js/main.js` - chức năng dùng chung

- Hàm tiện ích: `thoatHtml()`, `chuCaiDau()`, `laCuaNguoiDung()`, `layTaiKhoanTheoTen()`.
- Quyền xem nội dung: `coTheXemMuc()`.
- Thẻ nổi thông tin người dùng: `taoTheNoiNguoiDung()`.
- Hộp yêu cầu đăng nhập: `yeuCauDangNhap()` và `moHopThoaiDangNhap()`.
- Header, menu tiện ích, avatar, chế độ sáng/tối và chuông thông báo.
- Hộp thống kê `moThongKe()`.
- Gửi, nhận, hủy lời mời kết bạn và hủy kết bạn.
- Đăng xuất.

### `js/auth.js` - xác thực giao diện

- Tạo các lựa chọn ngày/tháng/năm sinh.
- Chuyển tab đăng nhập/đăng ký.
- Hiển thị thông báo thành công/lỗi.
- Xử lý đăng ký, kiểm tra liên hệ và lưu tài khoản.
- Xử lý đăng nhập và điều hướng theo vai trò.
- Điền nhanh tài khoản demo.

### `js/post.js` - bài viết

- Quản lý trạng thái bảng tin và nội dung đính kèm.
- Lọc bài theo trạng thái, phạm vi, tìm kiếm, hữu ích, đã lưu và hồ sơ.
- Tạo HTML bài viết; hiển thị nội dung và nút tương tác.
- Sửa phạm vi, thích/bỏ thích, bình luận, đăng lại, chia sẻ, lưu, xóa và báo cáo.
- Tạo và xử lý biểu mẫu đăng bài cùng xem trước tệp.
- Ghi một số hành động vào `dt_hoat_dong`.

### `js/profile.js` - trang bạn bè

- Render lời mời nhận được, lời mời đã gửi và danh sách bạn bè.
- Bắt sự kiện các nút chấp nhận, từ chối, hủy lời mời và hủy kết bạn.
- Dùng `KhoDuLieu.ketNoi` cùng danh sách tài khoản để tra thông tin các bên.

### `js/my-pro5.js` - trang cá nhân

- Tìm hồ sơ hiện tại hoặc hồ sơ của người khác từ query string.
- Điền thông tin cá nhân lên trang.
- Cho đổi ảnh đại diện khi xem hồ sơ của mình và lưu Data URL.
- Ẩn nút thống kê ở hồ sơ người khác.
- Thiết lập trạng thái lọc bài để `post.js` render bài viết/bài đăng lại.

### `js/admin.js` - kiểm duyệt

- Chặn tài khoản không phải admin.
- Hiển thị các số liệu tổng quan.
- Lọc báo cáo đang chờ và render thành hàng trong bảng.
- Cập nhật trạng thái báo cáo/bài viết theo quyết định kiểm duyệt.

### `js/document.js` - kho tài liệu

- Đọc danh sách tài liệu từ `KhoDuLieu.taiLieu`.
- Lọc theo quyền xem và dựng các thẻ tài liệu vào `luoiTaiLieu`.
- Xử lý nút Thích bằng cách cập nhật `daThich`, `luotThich` và lưu lại.
- Nút mở/xem và chia sẻ chưa được nối tới tệp/dịch vụ thật.

## 4. Các object dữ liệu quan trọng

Đây là các trường được code hiện tại sử dụng; dữ liệu lưu trong trình duyệt có thể có thêm trường khác.

### Tài khoản

```js
{
  ma,
  ho,
  ten,
  hoTen,
  lienHe,
  matKhau,
  vaiTro,
  tieuSu,
  anhDaiDien
}
```

### Bài viết

```js
{
  ma,
  maTacGia,
  tacGia,
  tieuDe,
  noiDung,
  chuDe,
  phamVi,
  thoiGian,
  ngayTao,
  luotThich,
  luotDangLai,
  luotChiaSe,
  daThich,
  daDangLai,
  daLuu,
  binhLuan,
  trangThai,
  hinhAnh,
  tenTaiLieu
}
```

### Kết nối bạn bè

```js
{
  maNguoiGui,
  maNguoiNhan,
  trangThai // "cho_xu_ly" hoặc "da_ket_ban"
}
```

### Báo cáo

```js
{
  ma,
  loaiMucTieu,
  maMucTieu,
  tieuDe,
  tacGia,
  lyDo,
  nguoiBaoCao,
  mucUuTien,
  trangThai
}
```

### Hoạt động

```js
{
  loai, // "thich", "binh_luan", "dang_lai", "chia_se"
  maBaiViet,
  maChuBai,
  maNguoiThucHien,
  thoiDiem,
  daDoc
}
```

### Tài liệu

`document.js` dùng các trường như `ma`, `dinhDang`, `danhMuc`, `tieuDe`, `tacGia`, `phamVi`, `luotTai`, `luotThich`, `daThich` và `tenTep`. Kho mặc định là mảng rỗng; dự án không kèm dữ liệu tệp tài liệu mẫu.

## 5. Các luồng chạy từ đầu đến cuối

### Luồng 1: Khi mở trang

1. Trình duyệt dựng DOM từ file HTML.
2. `data.js` định nghĩa `KhoDuLieu`.
3. `main.js` khai báo các hàm chung và listener.
4. Script riêng trang khai báo chức năng của trang.
5. Khi phát sinh `DOMContentLoaded`, các listener khởi tạo giao diện, đọc dữ liệu và render.

### Luồng 2: Đăng bài

```text
Người dùng gửi form trong index.html
  → xuLyGuiBaiVietMoi(event) trong post.js
  → preventDefault + kiểm tra đăng nhập/nội dung
  → tạo object bài viết
  → KhoDuLieu.baiViet.luu(ds)
  → hienThiBangTin()
  → locBaiViet() + htmlBaiViet()
  → gán HTML vào #danhSachBaiViet
```

### Luồng 3: Thích bài viết

```text
Nút được tạo trong htmlBaiViet()
  → gọi thaTimBaiViet(ma)
  → suaBai() kiểm tra đăng nhập, tìm object
  → đổi daThich và luotThich
  → ghiNhanHoatDong() nếu chuyển sang đã thích
  → lưu danh sách và render lại
```

### Luồng 4: Kết bạn

```text
Tên người dùng trong thẻ nổi
  → taoTheNoiNguoiDung() thêm nút Kết bạn cùng data-ma-nguoi-nhan
  → listener trong main.js đọc mã người nhận
  → guiLoiMoiKetBan()
  → ghi bản ghi cho_xu_ly vào dt_ket_noi
  → profile.js hiển thị lời mời cho người nhận
  → chấp nhận: đổi trạng thái thành da_ket_ban
```

### Luồng 5: Báo cáo và kiểm duyệt

```text
Menu bài viết → baoCaoBaiViet()
  → nhập lý do
  → lưu báo cáo cho_xu_ly vào dt_bao_cao
  → admin.js render hàng chờ
  → admin chọn duyệt/yêu cầu sửa/loại bỏ
  → cập nhật báo cáo và trạng thái bài viết
  → post.js không render bài có trạng thái da_xoa
```

### Luồng 6: Thông báo

```text
Tương tác với bài của người khác
  → ghiNhanHoatDong() trong post.js
  → thêm bản ghi vào dt_hoat_dong
  → main.js lọc theo maChuBai và người hiện tại
  → cập nhật badge/list
  → bấm mục: daDoc=true, lưu, chuyển tới index.html#bai-viet-ma
```

### Luồng 7: Thích tài liệu

```text
document.html tải document.js
  → hienThiKhoTaiLieu() dựng nút có data-thich-tai-lieu
  → listener tìm nút bằng closest()
  → yeuCauDangNhap()
  → tìm tài liệu theo mã, đổi daThich/luotThich
  → KhoDuLieu.taiLieu.luu()
  → render lại các thẻ
```

## 6. Những nguyên tắc code nên giải thích

- **Render lại sau khi lưu:** dữ liệu mới được lưu trước, sau đó dựng giao diện từ trạng thái mới để số đếm và trạng thái nút đồng bộ.
- **Phạm vi hóa trạng thái:** `trangThaiBangTin` lưu chế độ xem và từ khóa để các hàm lọc/render cùng sử dụng.
- **Event delegation:** listener trên `document` kết hợp `closest()` xử lý các nút được tạo động.
- **Data attributes:** `data-*` mang mã/trạng thái cần thiết từ HTML đến listener mà không phải suy đoán từ vị trí phần tử.
- **Escape dữ liệu:** dùng `thoatHtml()` khi đưa dữ liệu văn bản vào HTML ở một số luồng; không nên khẳng định mọi dữ liệu đã được xử lý hoàn hảo.
- **Global scripts:** các hàm được gọi trực tiếp trong thuộc tính `onclick` yêu cầu script đã khai báo ở scope toàn cục và được nạp đúng thứ tự.

## 7. Giao diện và chủ đề

- `css/style.css` chứa biến màu, header, card, modal, form, bảng, trạng thái ẩn/hiện và nhiều bố cục trang.
- `css/auth.css` chỉ bổ sung kiểu riêng cho đăng nhập/đăng ký.
- `main.js` lưu chế độ hiện tại trong `dt_che_do_giao_dien`, đặt `data-theme` trên `documentElement`, CSS dùng thuộc tính này để đổi giao diện.
- Các class như `an`, `dang-mo`, `dang-chon` được JavaScript bật/tắt; CSS quy định chúng trông như thế nào.

## 8. Các giới hạn hiện tại cần nhớ khi giải thích

1. Dự án chưa có API/backend; `localStorage` là kho dữ liệu của trình duyệt.
2. Đăng nhập chỉ so khớp dữ liệu lưu trên máy; mật khẩu không được hash.
3. Tệp tài liệu trong bài viết chưa được upload lên server; kho tài liệu không có file mẫu trong mã nguồn.
4. Nút mở/chia sẻ ở kho tài liệu chưa mở/chia sẻ tệp thật.
5. Bộ chọn khoảng ngày của thống kê chưa lọc dữ liệu; lượt xem chưa được ghi nhận.
6. Các trạng thái tương tác hiện lưu trong object demo, chưa xây dựng mô hình tương tác nhiều người dùng trên server.

## 9. Cách lần theo code khi được hỏi một tính năng

Ví dụ đề hỏi “Thích bài viết được thực hiện thế nào?”:

1. Tìm HTML vùng bảng tin trong `index.html`.
2. Tìm nơi render nút trong `htmlBaiViet()` ở `post.js`.
3. Theo tên hàm trong `onclick` tới `thaTimBaiViet()`.
4. Theo hàm đó tới `suaBai()` để thấy kiểm tra đăng nhập, lưu và render lại.
5. Theo `KhoDuLieu.baiViet.luu()` tới `data.js` để thấy dữ liệu được lưu vào localStorage.
6. Nêu giới hạn: lưu cục bộ, chưa đồng bộ với người dùng khác trên máy khác.

Với tính năng khác, dùng cùng cách: **HTML gọi sự kiện → hàm JavaScript xử lý → KhoDuLieu lưu → hàm render cập nhật DOM → CSS định dạng trạng thái**.
