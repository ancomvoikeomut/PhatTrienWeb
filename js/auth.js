function khoiTaoNgaySinh() {
  const ngayEl = document.getElementById("dkNgay");
  const thangEl = document.getElementById("dkThang");
  const namEl = document.getElementById("dkNam");
  if (!ngayEl || !thangEl || !namEl) return;

  ngayEl.innerHTML =
    `<option value="">Ngày</option>` +
    Array.from({ length: 31 }, (_, i) => `<option value="${soHaiChuSo(i + 1)}">${i + 1}</option>`).join("");

  thangEl.innerHTML =
    `<option value="">Tháng</option>` +
    Array.from({ length: 12 }, (_, i) => `<option value="${soHaiChuSo(i + 1)}">Tháng ${i + 1}</option>`).join("");

  const namHienTai = new Date().getFullYear();
  let dsNam = `<option value="">Năm</option>`;
  for (let y = namHienTai; y >= 1950; y--) {
    dsNam += `<option value="${y}">${y}</option>`;
  }
  namEl.innerHTML = dsNam;
}

function hienThiThongBaoXacThuc(loai, noiDung) {
  const hop = document.getElementById("hopThongBaoXacThuc");
  if (!hop) return;
  if (!noiDung) {
    hop.className = "hop-thong-bao-xac-thuc an";
    hop.textContent = "";
    return;
  }
  hop.className = `hop-thong-bao-xac-thuc ${loai}`;
  hop.textContent = noiDung;
}

function chuyenTabXacThuc(tenTab) {
  const laDangKy = tenTab === "dang-ky";
  document.getElementById("nutTabDangNhap")?.classList.toggle("dang-chon", !laDangKy);
  document.getElementById("nutTabDangKy")?.classList.toggle("dang-chon", laDangKy);
  document.getElementById("bieuMauDangNhap")?.classList.toggle("an", laDangKy);
  document.getElementById("bieuMauDangKy")?.classList.toggle("an", !laDangKy);

  const tieuDe = document.getElementById("tieuDeXacThuc");
  const moTa = document.getElementById("moTaXacThuc");
  if (tieuDe) tieuDe.textContent = laDangKy ? "Tạo tài khoản mới" : "Đăng nhập";
  if (moTa) {
    moTa.textContent = laDangKy
      ? "Điền thông tin bên dưới để tham gia cộng đồng học tập Edu."
      : "Nhập số di động hoặc email và mật khẩu để tiếp tục vào Edu.";
  }
  hienThiThongBaoXacThuc("", "");
}

function dienTaiKhoanMau(lienHe, matKhau) {
  chuyenTabXacThuc("dang-nhap");
  document.getElementById("dnLienHe").value = lienHe;
  document.getElementById("dnMatKhau").value = matKhau;
}

function xuLyDangNhap() {
  const lienHe = (document.getElementById("dnLienHe")?.value || "").trim().toLowerCase();
  const matKhau = document.getElementById("dnMatKhau")?.value || "";

  const taiKhoan = KhoDuLieu.taiKhoan
    .lay()
    .find((tk) => tk.lienHe.toLowerCase() === lienHe && tk.matKhau === matKhau);

  if (!taiKhoan) {
    hienThiThongBaoXacThuc("loi", "Số di động/Email hoặc mật khẩu không chính xác!");
    return false;
  }

  KhoDuLieu.nguoiDung.dat(taiKhoan);
  hienThiThongBaoXacThuc("thanh-cong", `Xin chào ${taiKhoan.hoTen}! Đang chuyển hướng...`);
  setTimeout(() => {
    location.href = taiKhoan.vaiTro === "admin" ? "admin.html" : "index.html";
  }, 600);
  return false;
}

function xuLyDangKy() {
  const ho = (document.getElementById("dkHo")?.value || "").trim();
  const ten = (document.getElementById("dkTen")?.value || "").trim();
  const ngay = document.getElementById("dkNgay")?.value || "";
  const thang = document.getElementById("dkThang")?.value || "";
  const nam = document.getElementById("dkNam")?.value || "";
  const gioiTinh = document.getElementById("dkGioiTinh")?.value || "";
  const lienHe = (document.getElementById("dkLienHe")?.value || "").trim();
  const matKhau = document.getElementById("dkMatKhau")?.value || "";

  const laEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lienHe);
  const laSoDienThoai = /^[0-9]{9,11}$/.test(lienHe);
  const dsTaiKhoan = KhoDuLieu.taiKhoan.lay();

  if (!ho || !ten) {
    hienThiThongBaoXacThuc("loi", "Vui lòng nhập đầy đủ Họ và Tên.");
    return false;
  }
  if (!ngay || !thang || !nam) {
    hienThiThongBaoXacThuc("loi", "Vui lòng chọn đầy đủ Ngày, Tháng và Năm sinh.");
    return false;
  }
  if (!gioiTinh) {
    hienThiThongBaoXacThuc("loi", "Vui lòng chọn Giới tính.");
    return false;
  }
  if (!laEmail && !laSoDienThoai) {
    hienThiThongBaoXacThuc("loi", "Vui lòng nhập Số di động (9-11 chữ số) hoặc Email hợp lệ.");
    return false;
  }
  if (matKhau.length < 6) {
    hienThiThongBaoXacThuc("loi", "Mật khẩu phải có ít nhất 6 ký tự.");
    return false;
  }
  if (dsTaiKhoan.some((tk) => tk.lienHe.toLowerCase() === lienHe.toLowerCase())) {
    hienThiThongBaoXacThuc("loi", "Số di động hoặc email này đã được đăng ký!");
    return false;
  }

  const ngaySinh = `${ngay}/${thang}/${nam}`;
  const taiKhoanMoi = {
    ma: "tk_" + Date.now(),
    ho,
    ten,
    hoTen: `${ho} ${ten}`,
    ngaySinh,
    gioiTinh,
    lienHe,
    matKhau,
    vaiTro: "user",
    tieuSu: `Thành viên cộng đồng học tập Edu • Ngày sinh: ${ngaySinh}`,
    anhDaiDien: ""
  };

  KhoDuLieu.taiKhoan.luu([...dsTaiKhoan, taiKhoanMoi]);
  KhoDuLieu.nguoiDung.dat(taiKhoanMoi);
  hienThiThongBaoXacThuc("thanh-cong", `Đăng ký thành công! Chào mừng ${taiKhoanMoi.hoTen}...`);
  setTimeout(() => {
    location.href = "index.html";
  }, 700);
  return false;
}

document.addEventListener("DOMContentLoaded", () => {
  khoiTaoNgaySinh();
  const tab = new URLSearchParams(location.search).get("tab");
  chuyenTabXacThuc(tab === "dang-ky" ? "dang-ky" : "dang-nhap");
});