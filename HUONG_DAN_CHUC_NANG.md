# TBook - Hướng dẫn các chức năng

Tài liệu này mô tả các chức năng đang có trong dự án và phân biệt rõ phần đã hoạt động với phần mới chỉ có giao diện hoặc nội dung minh họa.

## 1. Tổng quan

TBook là website cộng đồng học tập, nơi người dùng có thể đăng bài, trao đổi kiến thức, kết nối bạn bè và xem tài liệu. Dự án hiện dùng HTML, CSS và JavaScript thuần; dữ liệu được lưu trong `localStorage` của trình duyệt.

Điều đó có nghĩa là đây là bản demo chạy trên một trình duyệt, chưa phải hệ thống nhiều người dùng có máy chủ và cơ sở dữ liệu dùng chung.

## 2. Các trang

| Trang | File | Chức năng chính |
|---|---|---|
| Bảng tin | `index.html` | Tìm và xem bài viết, đăng bài, lọc bài, tương tác và gửi báo cáo |
| Đăng nhập/đăng ký | `login.html` | Tạo tài khoản, đăng nhập, điền nhanh tài khoản demo |
| Bạn bè | `banbe.html` | Xem lời mời nhận được, lời mời đã gửi và danh sách bạn bè |
| Hồ sơ | `my-pro5.html` | Xem thông tin cá nhân, bài viết/ bài đăng lại và đổi ảnh đại diện của mình |
| Kiểm duyệt | `admin.html` | Xem số liệu tổng quan và xử lý báo cáo |
| Kho tài liệu | `document.html` | Hiển thị các tài liệu có trong kho dữ liệu trình duyệt |

Mỗi trang thường tải `js/data.js` trước, sau đó tải `js/main.js`, rồi mới tải JavaScript riêng của trang.

## 3. Vai trò người dùng

### Khách chưa đăng nhập

- Có thể mở trang và xem các nội dung công khai.
- Khi thực hiện thao tác cần tài khoản, ứng dụng mở hộp thoại yêu cầu đăng nhập/đăng ký.
- Không thể xem bài chỉ dành cho bạn bè hoặc bài riêng tư.

### Thành viên

- Đăng bài, chọn phạm vi hiển thị, thích, bình luận, đăng lại, chia sẻ, lưu bài và báo cáo bài.
- Gửi/nhận lời mời kết bạn và quản lý danh sách bạn bè.
- Xem hồ sơ, cập nhật ảnh đại diện của mình và xem thống kê hoạt động.

### Quản trị viên

- Đăng nhập vào trang Kiểm duyệt.
- Xem các báo cáo đang chờ xử lý.
- Duyệt báo cáo, yêu cầu sửa nội dung hoặc loại bỏ nội dung.
- Xem thống kê tổng quan trên trang quản trị.

## 4. Đăng ký và đăng nhập

- Đăng ký nhận họ, tên, ngày sinh, giới tính, email hoặc số điện thoại và mật khẩu.
- JavaScript kiểm tra dữ liệu: trường bắt buộc, định dạng liên hệ, mật khẩu tối thiểu 6 ký tự và liên hệ chưa được dùng.
- Sau đăng ký, tài khoản mới được thêm vào `dt_tai_khoan`; phiên người dùng hiện tại được lưu tại `dt_nguoi_dung`.
- Đăng nhập tìm tài khoản có thông tin liên hệ và mật khẩu khớp.
- Quản trị viên được chuyển đến `admin.html`; thành viên thường được chuyển đến `index.html`.
- Có sẵn tài khoản demo trên trang đăng nhập: `admin@edu.vn` / `123` và `an@edu.vn` / `123`.

**Lưu ý:** mật khẩu demo được lưu dạng văn bản trong `localStorage`. Đây không phải cách xác thực an toàn để dùng cho sản phẩm thật.

## 5. Bảng tin và bài viết

### Xem, tìm và lọc bài

- `js/post.js` lấy bài viết từ `KhoDuLieu.baiViet`, lọc theo quyền xem và trạng thái, rồi tạo các thẻ bài viết.
- Ô tìm kiếm lọc theo tiêu đề, nội dung và chủ đề.
- Menu bên trái có các chế độ: tất cả, nội dung hữu ích và nội dung đã lưu.
- Trong hồ sơ có thể chuyển giữa bài viết của người dùng và bài đăng lại.
- Bài có trạng thái `da_xoa` không được hiển thị trong bảng tin.

### Tạo bài viết

- Chỉ người đăng nhập mới có thể mở biểu mẫu đăng bài.
- Nội dung rỗng bị từ chối bằng kiểm tra JavaScript.
- Người đăng chọn phạm vi `Công khai`, `Bạn bè` hoặc `Chỉ mình tôi`.
- Có thể đính kèm một ảnh hoặc một tài liệu theo tên tệp.
- Ảnh được đọc thành Data URL để xem trước và lưu cùng dữ liệu bài viết. Tài liệu đính kèm trong bài hiện chủ yếu lưu tên tệp; không nên hiểu đó là tệp đã được tải lên máy chủ.

### Tương tác

- **Thích:** bật/tắt trạng thái và cập nhật số lượt thích.
- **Bình luận:** mở vùng bình luận, kiểm tra nội dung không rỗng và lưu người viết cùng nội dung.
- **Đăng lại:** bật/tắt trạng thái đăng lại và cập nhật bộ đếm.
- **Chia sẻ:** cập nhật số lượt chia sẻ và ghi hoạt động; hiện thông báo bằng `alert`, chưa triển khai chia sẻ lên dịch vụ ngoài.
- **Lưu:** đánh dấu bài đã lưu để xem trong bộ lọc nội dung đã lưu.
- **Báo cáo:** nhập lý do, tạo bản ghi báo cáo chờ xử lý cho quản trị viên.

## 6. Phạm vi riêng tư

Hàm `coTheXemMuc()` trong `js/main.js` kiểm tra phạm vi trước khi nội dung được hiển thị:

1. Nội dung công khai cho phép mọi người xem.
2. Nội dung cần tài khoản bị ẩn với khách.
3. Tác giả và quản trị viên được xem nội dung cần đăng nhập.
4. Nội dung `Bạn bè` chỉ hiển thị nếu có kết nối `da_ket_ban` giữa người xem và tác giả.
5. Các phạm vi riêng tư còn lại không được mở cho người khác.

Quyền này được kiểm tra ở phía trình duyệt. Do không có máy chủ, đây chỉ là logic của bản demo, không phải cơ chế bảo vệ dữ liệu an toàn.

## 7. Bạn bè và kết nối

- Người dùng có thể gửi lời mời kết bạn từ thẻ thông tin người dùng.
- Không cho tự gửi lời mời cho chính mình hoặc gửi trùng khi đã có lời mời/kết nối.
- Người nhận có thể chấp nhận hoặc từ chối lời mời.
- Người gửi có thể hủy lời mời đang chờ.
- Có thể hủy kết bạn sau khi lời mời đã được chấp nhận.
- Các trạng thái kết nối gồm `cho_xu_ly` và `da_ket_ban`.
- Trang `banbe.html` có ba tab: lời mời nhận được, tất cả bạn bè và lời mời đã gửi.

## 8. Hồ sơ cá nhân

- Hồ sơ hiển thị tên, tiểu sử, ngày sinh, giới tính, liên hệ, bài viết và bài đăng lại.
- Ảnh đại diện có thể đổi trên hồ sơ của chính mình.
- Tệp ảnh được đọc bằng `FileReader`, chuyển thành Data URL và đồng bộ vào tài khoản cùng phiên người dùng.
- Khi mở hồ sơ của người khác, không bật chức năng đổi ảnh đại diện.

## 9. Báo cáo và kiểm duyệt

- Báo cáo được lưu trong `dt_bao_cao` với nội dung mục tiêu, lý do, người báo cáo, mức ưu tiên và trạng thái.
- Trang quản trị chỉ hiển thị báo cáo `cho_xu_ly`.
- Các quyết định hiện có: `da_duyet`, `can_sua` và `da_xoa`.
- Quyết định được ghi vào báo cáo; nếu tìm thấy bài viết mục tiêu, trạng thái của bài cũng được cập nhật.
- Bài `da_xoa` bị loại khỏi bảng tin.
- Nếu không còn báo cáo chờ, trang hiển thị thông báo hàng đợi trống.

## 10. Thông báo

- Khi người dùng thích, bình luận, đăng lại hoặc chia sẻ bài viết, `js/post.js` lưu một hoạt động.
- Chuông lọc hoạt động thuộc bài viết của người hiện tại, bỏ qua hoạt động do chính họ thực hiện.
- Có huy hiệu số thông báo chưa đọc; có thể đánh dấu từng mục hoặc tất cả đã đọc.
- Bấm thông báo sẽ chuyển tới bảng tin và cuộn tới bài viết liên quan.
- Thông báo cũng được lưu trong `localStorage`, vì vậy chỉ hoạt động trong cùng bộ dữ liệu của trình duyệt.

## 11. Thống kê

- Hộp thống kê được tạo động bằng JavaScript.
- Hiện các chỉ số bài viết, lượt thích, bình luận và chia sẻ.
- Người dùng thường xem số liệu liên quan tới bài của mình; admin xem dữ liệu tổng trong bộ nhớ trình duyệt.
- Menu chọn khoảng 7/14/30/90 ngày đang hiện trên giao diện nhưng phép lọc theo thời gian chưa được nối vào tính toán.
- Chưa có cơ chế ghi nhận lượt xem bài viết.

## 12. Kho tài liệu

- `document.html` cung cấp vùng hiển thị thẻ tài liệu.
- `js/document.js` lấy dữ liệu qua `KhoDuLieu.taiLieu`.
- Nút **Thích** bật/tắt trạng thái và cập nhật số lượt thích trong `localStorage`.
- Trang chỉ hiển thị tài liệu đã có trong khóa `dt_tai_lieu`; kho mặc định là mảng rỗng.
- Nút **Mở xem** và **Chia sẻ** hiện vẫn là thông báo minh họa; tìm kiếm, lọc và sắp xếp tài liệu chưa hoàn thiện.

## 13. Giao diện

- `css/style.css` chứa bố cục và component chung: header, nút, card, bảng, modal, các trang và bảng màu indigo-hồng.
- `css/auth.css` chứa các kiểu riêng cho trang đăng nhập/đăng ký.
- Chế độ sáng/tối lưu lựa chọn trong `dt_che_do_giao_dien`.
- HTML cung cấp cấu trúc; CSS trình bày; JavaScript render dữ liệu và xử lý sự kiện.

## 14. Phạm vi và hạn chế cần trình bày trung thực

- Không có backend, API hoặc cơ sở dữ liệu máy chủ.
- `localStorage` gắn với trình duyệt và máy đang dùng; tài khoản ở hai máy không tự đồng bộ.
- Xóa dữ liệu website trong trình duyệt có thể làm mất tài khoản, bài viết và kết nối demo.
- Mật khẩu lưu dạng văn bản, không phù hợp triển khai thật.
- Tài liệu trong kho chưa được lưu/tải lên thành tệp thật.
- Bộ lọc thời gian thống kê và lượt xem chưa hoạt động đầy đủ.
- Một số hành động mới có thông báo giao diện, chưa tương tác với dịch vụ bên ngoài.

## 15. Cách trình bày ngắn khi thi

> TBook là website cộng đồng học tập làm bằng HTML, CSS và JavaScript thuần. Người dùng có thể đăng bài, tương tác, kết bạn và quản lý hồ sơ; quản trị viên xử lý báo cáo. Dữ liệu demo được lưu trong `localStorage`, chưa có backend, nên các tài khoản không đồng bộ giữa các máy. Một số phần như mở/chia sẻ tài liệu và lọc thời gian thống kê vẫn đang ở mức chưa hoàn thiện.
