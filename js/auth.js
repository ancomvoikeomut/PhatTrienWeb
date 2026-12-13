const giaTri = id => document.getElementById(id).value;

function khoiTaoBoChonNgaySinh() {
  const them = (id, tu, den, nhan) => {
    const chon = document.getElementById(id);
    for (let v = tu; tu < den ? v <= den : v >= den; v += tu < den ? 1 : -1) {
      chon.insertAdjacentHTML("beforeend", `<option value="${soHaiChuSo(v)}">${nhan(v)}</option>`);
    }
  };
  them("dkNgaySinh", 1, 31, v => v);
  them("dkThangSinh", 1, 12, v => `Tháng ${v}`);
  them("dkNamSinh", new Date().getFullYear(), 1950, v => v);
}

function chuyenTabXacThuc(tenTab) {
  const laDangKy = tenTab === "dang_ky";
  document.getElementById("khungBieuMauDangNhap").classList.toggle("an", laDangKy);
  document.getElementById("khungBieuMauDangKy").classList.toggle("an", !laDangKy);
  document.getElementById("nutTabDangNhap").classList.toggle("dang-chon", !laDangKy);
  document.getElementById("nutTabDangKy").classList.toggle("dang-chon", laDangKy);
  hienThiThongBaoXacThuc("", "");
}

function hienThiThongBaoXacThuc(loai, noiDung) {
  const hop = document.getElementById("hopThongBaoXacThuc");
  hop.className = "thong-bao-xac-thuc " + loai;
  hop.textContent = noiDung;
}

function xuLyDangKy(event) {
  event.preventDefault();
  const [ho, ten, lienHe] = ["dkHo", "dkTen", "dkLienHe"].map(id => giaTri(id).trim());
  const [ngay, thang, nam, gioiTinh, matKhau] = ["dkNgaySinh", "dkThangSinh", "dkNamSinh", "dkGioiTinh", "dkMatKhau"].map(giaTri);
  const dsTaiKhoan = KhoDuLieu.taiKhoan.lay();

  const laEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lienHe);
  const laSoDienThoai = /^[0-9]{9,11}$/.test(lienHe);
  const loi = [
    [!ho || !ten, "Vui lòng nhập đầy đủ Họ và Tên của bạn."],
    [!ngay || !thang || !nam, "Vui lòng chọn đầy đủ Ngày, Tháng và Năm sinh."],
    [!gioiTinh, "Vui lòng chọn Giới tính."],
    [!laEmail && !laSoDienThoai, "Vui lòng nhập Số di động hợp lệ (9-11 chữ số) hoặc Email đúng định dạng."],
    [matKhau.length < 6, "Mật khẩu phải có ít nhất 6 ký tự."],
    [dsTaiKhoan.some(tk => tk.lienHe.toLowerCase() === lienHe.toLowerCase()), "Số di động hoặc email này đã được sử dụng cho một tài khoản khác!"]
  ].find(([sai]) => sai);
  if (loi) return hienThiThongBaoXacThuc("loi", loi[1]);

  const ngaySinh = `${ngay}/${thang}/${nam}`;
  const taiKhoanMoi = {
    ma: "tk_" + Date.now(), ho, ten, hoTen: `${ho} ${ten}`, ngaySinh, gioiTinh, lienHe, matKhau, vaiTro: "user",
    tieuSu: `Thành viên cộng đồng học tập • Ngày sinh: ${ngaySinh} • Giới tính: ${gioiTinh}`
  };
  KhoDuLieu.taiKhoan.luu([...dsTaiKhoan, taiKhoanMoi]);
  KhoDuLieu.nguoiDung.dat(taiKhoanMoi);

  hienThiThongBaoXacThuc("thanh-cong", `Đăng ký tài khoản "${taiKhoanMoi.hoTen}" thành công! Đang chuyển tới Bảng tin...`);
  setTimeout(() => { location.href = "index.html"; }, 800);
}

function xuLyDangNhap(event) {
  event.preventDefault();
  
  const lienHe = giaTri("dnLienHe").trim();
  const matKhau = giaTri("dnMatKhau");

  if (!lienHe || !matKhau) {
    return hienThiThongBaoXacThuc(
      "loi",
      "Vui lòng nhập đầy đủ số di động/email và mật khẩu."
    );
  }

  const lienHeDaChuanHoa = lienHe.toLowerCase();
  const taiKhoan = KhoDuLieu.taiKhoan.lay().find(
    tk => tk.lienHe.toLowerCase() === lienHeDaChuanHoa && tk.matKhau === matKhau
  );

  if (!taiKhoan) return hienThiThongBaoXacThuc("loi", "Số di động/Email hoặc mật khẩu không chính xác!");

  KhoDuLieu.nguoiDung.dat(taiKhoan);
  hienThiThongBaoXacThuc("thanh-cong", `Xin chào ${taiKhoan.hoTen}! Đang chuyển hướng...`);
  setTimeout(() => { location.href = taiKhoan.vaiTro === "admin" ? "admin.html" : "index.html"; }, 650);
}

function dienNhanhTaiKhoanMau(loai) {
  chuyenTabXacThuc("dang_nhap");
  document.getElementById("dnLienHe").value = loai === "admin" ? "admin@edu.vn" : "an@edu.vn";
  document.getElementById("dnMatKhau").value = "123";
}

document.addEventListener("DOMContentLoaded", () => {
  khoiTaoBoChonNgaySinh();
  chuyenTabXacThuc(new URLSearchParams(location.search).get("tab") === "dang-ky" ? "dang_ky" : "dang_nhap");
});