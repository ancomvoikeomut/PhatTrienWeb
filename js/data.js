const PHAM_VI = ["Công khai", "Bạn bè", "Chỉ mình tôi"];

const soHaiChuSo = (n) => String(n).padStart(2, "0");

const taoTaiKhoan = (ma, ho, ten, ngaySinh, gioiTinh, lienHe, vaiTro, tieuSu) => ({
    ma,
    ho,
    ten,
    hoTen: `${ho} ${ten}`,
    ngaySinh,
    gioiTinh,
    lienHe,
    matKhau: "123",
    vaiTro,
    tieuSu,
    anhDaiDien: ""
});

const TAI_KHOAN_MAC_DINH = [
    taoTaiKhoan("tk_admin", "Người", "Kiểm Duyệt", "01/01/1998", "Nam", "admin@edu.vn", "admin", "Người kiểm duyệt nội dung & quản trị cộng đồng học tập Edu."),
    taoTaiKhoan("tk_nguoi_dung_1", "Nguyễn", "Văn An", "15/08/2005", "Nam", "an@edu.vn", "user", "Sinh viên CNTT yêu thích HTML, CSS và JavaScript thuần."),
    taoTaiKhoan("tk_ban_be_1", "Trần", "Quốc Bảo", "12/04/2004", "Nam", "bao@edu.vn", "user", "Đam mê lập trình và thuật toán."),
    taoTaiKhoan("tk_ban_be_2", "Lê", "Minh Châu", "25/11/2006", "Nữ", "chau@edu.vn", "user", "Học thiết kế UI/UX và phát triển giao diện Web."),
    taoTaiKhoan("tk_ban_be_3", "Phạm", "Hoàng Dũng", "03/09/2003", "Nam", "dung@edu.vn", "user", "Chuyên gia về C++ và cấu trúc dữ liệu."),
    taoTaiKhoan("tk_ban_be_4", "Đặng", "Thu Hà", "19/02/2005", "Nữ", "ha@edu.vn", "user", "Yêu thích phân tích dữ liệu và Python.")
];

const BAI_NEN = {
    laBanBe: true,
    daThich: false,
    daDangLai: false,
    daLuu: false,
    huuIch: true,
    trangThai: "da_duyet",
    hinhAnh: "",
    binhLuan: []
};

const BAI_VIET_MAC_DINH = [
    {
        ...BAI_NEN,
        ma: 101,
        maTacGia: "tk_nguoi_dung_1",
        tacGia: "Nguyễn Văn An",
        thoiGian: "15 phút trước",
        tieuDe: "Chia sẻ Sơ đồ tư duy CSS Grid & Flexbox Responsive toàn tập",
        noiDung: "Mình vừa tổng hợp tài liệu tóm tắt các thuộc tính quan trọng của CSS Grid và Flexbox kèm bài tập chia bố cục 3 cột. Mọi người tải về ôn thi nhé!",
        chuDe: "HTML/CSS",
        phamVi: "Công khai",
        luotThich: 32,
        luotDangLai: 7,
        luotChiaSe: 14,
        daLuu: true,
        tenTaiLieu: "CSS_Grid_Flexbox_Cheatsheet_2026.pdf",
        binhLuan: [
            { ma: 1, tacGia: "Lê Minh Châu", noiDung: "Cảm ơn bạn nhiều! Phần @media query giải thích rất trực quan." }
        ]
    },
    {
        ...BAI_NEN,
        ma: 102,
        maTacGia: "tk_ban_be_1",
        tacGia: "Trần Quốc Bảo",
        thoiGian: "1 giờ trước",
        tieuDe: "Cách tổ chức LocalStorage cho đồ án JavaScript thuần",
        noiDung: "Bài viết này đặt ở chế độ Bạn bè. Khi làm chức năng đăng ký, lưu ý chỉ tạo tài khoản Người đăng bài (user), còn tài khoản Kiểm duyệt viên (admin) được cấp sẵn.",
        chuDe: "JavaScript",
        phamVi: "Bạn bè",
        luotThich: 16,
        luotDangLai: 3,
        luotChiaSe: 5,
        daThich: true,
        tenTaiLieu: "LocalStorage_Pattern_JS.zip"
    },
    {
        ...BAI_NEN,
        ma: 103,
        maTacGia: "tk_ban_be_2",
        tacGia: "Lê Minh Châu",
        thoiGian: "2 giờ trước",
        tieuDe: "Tổng hợp câu hỏi ôn tập thực hành HTML5, CSS3 & DOM",
        noiDung: "Mình mới đăng bộ câu hỏi ôn tập thực hành cho nhóm bạn bè. Các bạn vào tải file PDF về xem trước nhé!",
        chuDe: "Đề cương",
        phamVi: "Công khai",
        luotThich: 21,
        luotDangLai: 4,
        luotChiaSe: 6,
        tenTaiLieu: "De_Cuong_Thuc_Hanh_Web.pdf"
    },
    {
        ...BAI_NEN,
        ma: 104,
        maTacGia: "tk_ban_be_3",
        tacGia: "Phạm Hoàng Dũng",
        thoiGian: "5 giờ trước",
        tieuDe: "Hướng dẫn cài đặt môi trường C++ với MinGW",
        noiDung: "Dành cho các bạn mới học C++, đây là hướng dẫn chi tiết cách cài đặt trình biên dịch MinGW và cấu hình VS Code. Hi vọng giúp ích cho mọi người.",
        chuDe: "Lập trình",
        phamVi: "Công khai",
        luotThich: 45,
        luotDangLai: 12,
        luotChiaSe: 8,
        tenTaiLieu: "Huong_Dan_Cai_Dat_C++.pdf"
    },
    {
        ...BAI_NEN,
        ma: 105,
        maTacGia: "tk_ban_be_4",
        tacGia: "Đặng Thu Hà",
        thoiGian: "1 ngày trước",
        tieuDe: "Tài liệu tự học Python cơ bản",
        noiDung: "Sưu tầm được bộ tài liệu khá hay cho những ai muốn tự học Python từ con số 0. File PDF đính kèm bên dưới nhé.",
        chuDe: "Python",
        phamVi: "Công khai",
        luotThich: 58,
        luotDangLai: 20,
        luotChiaSe: 15,
        daThich: true,
        daLuu: true,
        tenTaiLieu: "Python_Co_Ban.pdf"
    }
];

const TAI_LIEU_MAC_DINH = [
    {
        ma: 201,
        maTacGia: "tk_nguoi_dung_1",
        tacGia: "Nguyễn Văn An",
        laBanBe: true,
        trangThai: "da_duyet",
        tieuDe: "Tổng hợp 50 bài tập JavaScript DOM & Sự kiện",
        danhMuc: "JavaScript",
        dinhDang: "PDF",
        tenTep: "50_Bai_Tap_JS_DOM.pdf",
        phamVi: "Công khai",
        luotTai: 142,
        luotThich: 45,
        ngayDang: Date.now() - 3 * 86400000,
        nguoiLuu: []
    },
    {
        ma: 202,
        maTacGia: "tk_ban_be_2",
        tacGia: "Lê Minh Châu",
        laBanBe: true,
        trangThai: "da_duyet",
        tieuDe: "Slide bài giảng Lập trình Web căn bản (HTML5 & CSS3)",
        danhMuc: "HTML/CSS",
        dinhDang: "Slide",
        tenTep: "Slide_HTML5_CSS3_Full.pptx",
        phamVi: "Bạn bè",
        luotTai: 89,
        luotThich: 31,
        ngayDang: Date.now() - 2 * 86400000,
        nguoiLuu: []
    },
    {
        ma: 203,
        maTacGia: "tk_ban_be_4",
        tacGia: "Đặng Thu Hà",
        laBanBe: true,
        trangThai: "da_duyet",
        tieuDe: "Giáo trình nhập môn Python và xử lý dữ liệu",
        danhMuc: "Python",
        dinhDang: "PDF",
        tenTep: "Python_Co_Ban_2026.pdf",
        phamVi: "Công khai",
        luotTai: 118,
        luotThich: 39,
        ngayDang: Date.now() - 1 * 86400000,
        nguoiLuu: []
    }
];

const BAN_BE_MAC_DINH = [
    { ma: 301, ten: "Trần Quốc Bảo", chuyenNganh: "Kỹ thuật Phần mềm", banChung: 12, trangThai: "ban_be" },
    { ma: 302, ten: "Lê Minh Châu", chuyenNganh: "Hệ thống Thông tin", banChung: 8, trangThai: "ban_be" },
    { ma: 303, ten: "Phạm Hoàng Dũng", chuyenNganh: "Khoa học Máy tính", banChung: 5, trangThai: "loi_moi" },
    { ma: 304, ten: "Đặng Thu Hà", chuyenNganh: "Công nghệ Đa phương tiện", banChung: 9, trangThai: "loi_moi" },
    { ma: 305, ten: "Vũ Phương Thảo", chuyenNganh: "An toàn Thông tin", banChung: 4, trangThai: "goi_y" },
    { ma: 306, ten: "Hoàng Gia Huy", chuyenNganh: "Trí tuệ Nhân tạo", banChung: 7, trangThai: "goi_y" }
];

const THONG_BAO_MAC_DINH = [
    {
        ma: 901,
        tenBanBe: "Trần Quốc Bảo",
        hanhDong: "vừa đăng một bài thảo luận mới:",
        tieuDeBai: "Cách tổ chức LocalStorage cho đồ án JavaScript thuần",
        maBaiViet: 102,
        thoiGian: "1 giờ trước",
        chuaDoc: true
    },
    {
        ma: 902,
        tenBanBe: "Lê Minh Châu",
        hanhDong: "vừa chia sẻ một bài viết kèm tài liệu mới:",
        tieuDeBai: "Tổng hợp câu hỏi ôn tập thực hành HTML5, CSS3 & DOM",
        maBaiViet: 103,
        thoiGian: "2 giờ trước",
        chuaDoc: true
    },
    {
        ma: 903,
        tenBanBe: "Lê Minh Châu",
        hanhDong: "đã bình luận trong bài viết của bạn:",
        tieuDeBai: "Chia sẻ Sơ đồ tư duy CSS Grid & Flexbox Responsive toàn tập",
        maBaiViet: 101,
        thoiGian: "3 giờ trước",
        chuaDoc: false
    }
];

const BAO_CAO_MAC_DINH = [
    {
        ma: 501,
        loaiMucTieu: "Bài thảo luận",
        maMucTieu: 102,
        tieuDe: "Cách tổ chức LocalStorage cho đồ án JavaScript thuần",
        tacGia: "Trần Quốc Bảo",
        lyDo: "Cần kiểm tra tệp đính kèm .zip trước khi phổ biến rộng rãi",
        nguoiBaoCao: "Phạm Hoàng Dũng",
        mucUuTien: "Cao",
        trangThai: "cho_xu_ly"
    }
];

const saoChepDuLieu = (duLieu) => JSON.parse(JSON.stringify(duLieu));

const taoKho = (khoa, macDinh) => ({
    lay: () => {
        try {
            const duLieu = localStorage.getItem(khoa);
            return duLieu ? JSON.parse(duLieu) : saoChepDuLieu(macDinh);
        } catch {
            return saoChepDuLieu(macDinh);
        }
    },
    luu: (danhSach) => localStorage.setItem(khoa, JSON.stringify(danhSach))
});

const KHOA_NGUOI_DUNG = "nguoi_dung";

const KhoDuLieu = {
    taiKhoan: taoKho("tai_khoan", TAI_KHOAN_MAC_DINH),
    baiViet: taoKho("bai_viet", BAI_VIET_MAC_DINH),
    taiLieu: taoKho("tai_lieu", TAI_LIEU_MAC_DINH),
    banBe: taoKho("ban_be", BAN_BE_MAC_DINH),
    thongBao: taoKho("thong_bao", THONG_BAO_MAC_DINH),
    baoCao: taoKho("bao_cao", BAO_CAO_MAC_DINH),
    hoatDong: taoKho("hoat_dong", []),
    taiLieuGuiNhan: taoKho("tai_lieu_gui_nhan", []),
    nguoiDung: {
        lay: () => {
            try {
                return JSON.parse(localStorage.getItem(KHOA_NGUOI_DUNG));
            } catch {
                return null;
            }
        },
        dat: (nguoiDung) =>
            nguoiDung
                ? localStorage.setItem(KHOA_NGUOI_DUNG, JSON.stringify(nguoiDung))
                : localStorage.removeItem(KHOA_NGUOI_DUNG)
    }
};

const layNguoiDung = () => KhoDuLieu.nguoiDung.lay();

const thoatHtml = (chuoi = "") =>
    String(chuoi).replace(/[&<>"']/g, (k) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[k]));

const chuCaiDau = (ten) => (ten || "?").trim().charAt(0).toUpperCase();

const laCuaNguoiDung = (muc, nguoiDung) =>
    Boolean(nguoiDung && (muc.maTacGia === nguoiDung.ma || muc.tacGia === nguoiDung.hoTen));

function coTheXemMuc(muc) {
    if (muc.trangThai === "da_xoa") return false;
    const nguoiDung = layNguoiDung();
    if (!nguoiDung) return muc.phamVi === "Công khai";
    if (nguoiDung.vaiTro === "admin" || muc.phamVi === "Công khai") return true;
    if (muc.phamVi === "Bạn bè") return Boolean(muc.laBanBe) || laCuaNguoiDung(muc, nguoiDung);
    return muc.phamVi === "Chỉ mình tôi" && laCuaNguoiDung(muc, nguoiDung);
}