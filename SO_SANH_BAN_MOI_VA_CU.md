# So sánh bản mới (`origin/main`) và bản cũ (`feat/phan-cua-ban`)

Tài liệu này tóm tắt sự khác biệt giữa:
- **Bản mới (đang dùng hiện tại):** `origin/main` — commit `dab40fd` (đã merge vào `feat/phan-cua-ban` tại commit `4f32498`)
- **Bản cũ (trước khi merge):** commit `e5d1360` + thay đổi chưa commit đã lưu trong `stash@{0}` (`"backup truoc khi merge origin/main"`)

> **Mẹo git nhanh:**
> - Xem lại file ở bản cũ: `git show e5d1360:duong-dan/file`
> - Xem lại thay đổi chưa commit cũ: `git stash show -p stash@{0}`
> - Các file tài liệu `.md` (`BAO_CAO_HOM_NAY.md`, `CAU_HOI_TU_LUAN.md`, `HUONG_DAN_*.md`) vẫn được giữ nguyên trong máy bạn.

---

## 1. Các commit mới từ bạn bè (`origin/main`)

| Commit | Nội dung |
| :--- | :--- |
| `894d527` | Cập nhật nội dung code HTML và CSS |
| `515bd3e` | Cập nhật nội dung code |
| `dab40fd` | Cập nhật nội dung code HTML và CSS |

Tổng thay đổi so với bản cũ: **46 file** (+3.684 dòng / −4.620 dòng).

---

## 2. File thêm mới, đổi tên hoặc bị xóa

### Thêm mới ở bản mới
- `images/` (**22 ảnh icon PNG** thay cho emoji/icon cũ):
  - `avatar-khach.png`, `binh-luan.png`, `chia-se.png`, `dang-lai.png`, `dang-lai-xanh.png`
  - `dang-nhap.png`, `dang-xuat.png`, `kiem-duyet.png`, `menu-tien-ich.png`, `menu-tien-ich-chon.png`
  - `mui-ten-xuong.png`, `tai-lieu.png`, `them-anh.png`, `them-tep.png`, `thong-bao.png`, `thong-bao-chon.png`
  - `thong-ke.png`, `tim.png`, `tim-do.png`, `tim-kiem.png`, `trang-chu.png`, `trang-chu-chon.png`
- `my-profile.html` (thay thế `my-pro5.html`)
- `js/my-profile.js` (thay thế `js/my-pro5.js`)
- `js/banbe.js` (tách riêng logic trang bạn bè)

### Đã xóa/thay thế ở bản mới
- `my-pro5.html` → chuyển sang `my-profile.html`
- `js/my-pro5.js` → chuyển sang `js/my-profile.js`
- `js/profile.js` (bản mới không dùng nữa)

### File riêng ở bản cũ (trên `origin/main` không có, máy bạn vẫn còn)
- `BAO_CAO_HOM_NAY.md`
- `CAU_HOI_TU_LUAN.md`
- `HUONG_DAN_CHUC_NANG.md`
- `HUONG_DAN_DOC_HIEU_CODE.md`
- `.vscode/settings.json`

---

## 3. So sánh chi tiết từng nhóm file

### 3.1. HTML (`index.html`, `admin.html`, `banbe.html`, `document.html`, `login.html`, `my-profile.html`)
- Giao diện được cập nhật đồng bộ với hệ thống **icon PNG** trong `images/` thay cho nhiều ký tự emoji/HTML entity cũ.
- `my-pro5.html` được làm lại thành **`my-profile.html`** (285 dòng mới) với cấu trúc trang cá nhân và tab rõ ràng hơn.
- `admin.html` đổi các ID thống kê và bảng kiểm duyệt (ví dụ: `soBaiThaoLuanAdmin`, `soTaiLieuAdmin`, `soBaoCaoChoAdmin`, `soNoiDungHuuIchAdmin`, `thanBangKiemDuyet`).
- `document.html` đổi khung lưới tài liệu sang `#luoiTheTaiLieu` và nút thao tác mới.

### 3.2. CSS (`css/style.css`, `css/auth.css`)
- `css/style.css` gọn hơn đáng kể: **2.428 dòng (cũ) → 1.670 dòng (mới)**.
- **Lưu ý quan trọng:** Bản mới **chưa có Chế độ tối (Dark mode / `data-theme="dark"`)** và các chỉnh sửa tương phản dark mode trong `stash@{0}` của bạn.

### 3.3. `js/data.js`
- Chuẩn hóa lại dữ liệu mặc định và helper dùng chung:
  - Chuyển một số hàm tiện ích từ `main.js` sang `data.js`: `soHaiChuSo`, `thoatHtml`, `chuCaiDau`, `laCuaNguoiDung`, `coTheXemMuc`.
  - Định nghĩa `PHAM_VI`, `TAI_KHOAN_MAC_DINH`, `BAI_NEN`, `BAI_VIET_MAC_DINH`, `TAI_LIEU_MAC_DINH`, `BAN_BE_MAC_DINH`, `THONG_BAO_MAC_DINH`, `BAO_CAO_MAC_DINH`.
  - `KhoDuLieu` được tổ chức lại qua helper `taoKho(khoa, macDinh)` và `saoChepDuLieu`.
- **Cần kiểm tra lại:** Bản cũ có kho lưu hoạt động thống kê (`KhoDuLieu.hoatDong`) — cần xem bản mới đã có chưa nếu muốn giữ tính năng thống kê theo thời gian.

### 3.4. `js/main.js`
- **Bản mới tập trung vào:**
  - Modal / hộp thoại: `dongHopThoai`, `moHopThoaiYeuCauDangNhap`, `yeuCauDangNhap`, `moHopThoaiThongKe`
  - Header & tìm kiếm: `hienThiDauTrang`, `capNhatKhungAvatar`, `xuLyTimKiemDauTrang`, `xuLyDangXuat`
  - Dropdown thông báo & đánh dấu đã đọc: `veDanhSachThongBao`, `dongBangTha`, `batTatBangTha`, `danhDauDaDocTatCa`, `moBaiVietTuThongBao`
  - Bộ lọc kỳ thống kê: `batTatMenuKyThongKe`, `chonKyThongKe`, `apDungNgayTuyChinh`
  - Kết bạn nhanh từ thẻ nổi: `taoHtmlTheNoiNguoiDung`, `guiLoiMoiKetBan`
- **Bản cũ có nhưng bản mới chưa có (hoặc đã đổi):**
  - Chuyển đổi giao diện sáng/tối: `taiGiaoDien`, `capNhatNutGiaoDien`
  - Các hàm quản lý bạn bè trực tiếp trong `main.js`: `xuLyLoiMoiKetBan`, `huyLoiMoiKetBan`, `huyKetBan` *(bản mới đã tách sang `js/banbe.js`)*

### 3.5. `js/post.js`
- **Bản mới có:**
  - Tìm kiếm trực tiếp trên bảng tin: `xuLyTimKiemTrucTiep`
  - Xử lý chọn ảnh & tệp riêng biệt: `xuLyChonAnhBaiViet`, `xoaAnhDinhKem`, `xuLyChonTepDinhKem`, `xoaTepDinhKem`
  - Các hàm bảng tin cơ bản: `locBaiViet`, `taoHtmlBaiViet`, `hienThiBangTin`, `suaBai`, `chiaSeBaiViet`, `xoaBaiViet`, `moTaiLieuBaiViet`, `batTatKhungBinhLuan`, `guiBinhLuan`, `baoCaoBaiViet`, `chonBoLocBangTin`, `batTatMenuBaiViet`, `moHopThoaiDangBai`, `xuLyGuiBaiVietMoi`
- **Bản cũ có nhưng bản mới đã bỏ/đổi:**
  - `ghiNhanHoatDong(loai, bai)` (ghi nhật ký hoạt động cho thống kê)
  - Menu chọn phạm vi đối tượng bài viết (`batTatMenuDoiTuong`, `chonDoiTuongBaiViet`)

### 3.6. `js/admin.js`
- **Bản cũ:** Chỉ hiển thị báo cáo đang `cho_xu_ly` (ẩn báo cáo đã xử lý), có thông báo khi hàng chờ trống, dùng `taoTheNoiNguoiDung`.
- **Bản mới:** Hiển thị **tất cả báo cáo** kèm nhãn trạng thái màu (`nhan-cho`, `nhan-duyet`, `nhan-tu-choi`) và mức ưu tiên (`nhan-uu-tien-cao`, `nhan-uu-tien-tb`), cập nhật các ID phần tử theo `admin.html` mới.

### 3.7. `js/document.js`
- **Bản cũ:** Nút thích **bật/tắt (`Thích` ↔ `Đã thích`)** dựa trên cờ `daThich` và `aria-pressed`, dùng `data-thich-tai-lieu`.
- **Bản mới:** Bổ sung hàm `taiXuongTaiLieu(ma)` (tăng `luotTai`) và `thichTaiLieu(ma)` (hiện tại bấm mỗi lần cộng thêm `1` lượt thích, **chưa có toggle bật/tắt** `daThich`).

### 3.8. `js/auth.js`
- Đồng bộ lại với form đăng nhập/đăng ký của `login.html` mới (tên tab dùng dấu gạch ngang `"dang-nhap"` / `"dang-ky"` thay vì gạch dưới `"dang_nhap"` / `"dang_ky"`).
- Hàm khởi tạo ngày sinh đổi tên thành `khoiTaoNgaySinh()`.

### 3.9. `js/banbe.js` & `js/my-profile.js` (mới)
- `js/banbe.js`: `chonTabBanBe`, `hienThiDanhSachBanBe`, `capNhatTrangThaiBanBe`, `xoaMucBanBe`, `guiTaiLieuChoBan`.
- `js/my-profile.js`: `hienThiAnhDaiDienCaNhan`, `xuLyBamAnhDaiDienCaNhan`, `chonTabCaNhan`.

---

## 4. Danh sách tính năng bản cũ có thể cân nhắc ghép lại

Nếu bạn muốn giữ lại các tính năng đã làm trước đó, nên kiểm tra và ghép theo thứ tự ưu tiên:

1. **Chế độ tối (Dark mode)** — nút chuyển giao diện ở header, biến màu `:root[data-theme="dark"]` trong `css/style.css`, và phần sửa tương phản cho trang cá nhân + khung điều hướng trang chủ (đang lưu trong `stash@{0}`).
2. **Nút thích tài liệu dạng bật/tắt (`daThich`)** trong `js/document.js` để tránh spam tăng lượt thích vô hạn.
3. **Lọc chỉ báo cáo `cho_xu_ly`** hoặc thêm tab lọc trạng thái trong `js/admin.js` (nếu muốn hàng chờ kiểm duyệt gọn hơn).
4. **Ghi nhật ký hoạt động (`ghiNhanHoatDong` / `KhoDuLieu.hoatDong`)** nếu cần thống kê chi tiết theo khoảng thời gian.
5. **Cập nhật lại `BAO_CAO_HOM_NAY.md`** (phần mục 38 & 39 cũng đang nằm trong `stash@{0}`).

---

*File được tạo tự động sau khi merge `origin/main` (`dab40fd`) vào `feat/phan-cua-ban`.*
