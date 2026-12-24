let laHoSoCuaToi = true;

function hienThiAnhDaiDienCaNhan(hoSo) {
  const img = document.getElementById("anhDaiDienCaNhanImg");
  const chu = document.getElementById("anhDaiDienCaNhanChu");
  const coAnh = Boolean(hoSo.anhDaiDien);

  if (img) {
    img.classList.toggle("an", !coAnh);
    if (coAnh) img.src = hoSo.anhDaiDien;
  }
  if (chu) {
    chu.classList.toggle("an", coAnh);
    if (!coAnh) chu.textContent = chuCaiDau(hoSo.hoTen);
  }
}

function xuLyBamAnhDaiDienCaNhan() {
  if (!laHoSoCuaToi) return;
  const duongDan = prompt("Nhập đường dẫn (URL) ảnh đại diện mới của bạn:", layNguoiDung()?.anhDaiDien || "");
  if (duongDan === null) return;

  const nguoiDung = { ...layNguoiDung(), anhDaiDien: duongDan.trim() };
  KhoDuLieu.nguoiDung.dat(nguoiDung);

  const ds = KhoDuLieu.taiKhoan.lay();
  const tk = ds.find((item) => item.ma === nguoiDung.ma);
  if (tk) {
    tk.anhDaiDien = nguoiDung.anhDaiDien;
    KhoDuLieu.taiKhoan.luu(ds);
  }

  hienThiAnhDaiDienCaNhan(nguoiDung);
  hienThiDauTrang();
}

function chonTabCaNhan(tenTab) {
  trangThaiBangTin.tabCaNhan = tenTab;
  document.getElementById("tabBaiViet")?.classList.toggle("dang-chon", tenTab === "bai_viet");
  document.getElementById("tabDangLai")?.classList.toggle("dang-chon", tenTab === "dang_lai");
  hienThiBangTin();
}

document.addEventListener("DOMContentLoaded", () => {
  const nguoiDung = layNguoiDung();
  if (!nguoiDung) {
    location.href = "login.html?tab=dang-nhap";
    return;
  }

  const tenMucTieu = new URLSearchParams(location.search).get("nguoiDung");
  const nguoiKhac =
    tenMucTieu && tenMucTieu !== nguoiDung.hoTen
      ? KhoDuLieu.taiKhoan.lay().find((tk) => tk.hoTen === tenMucTieu)
      : null;

  const hoSo = nguoiKhac || nguoiDung;
  laHoSoCuaToi = !nguoiKhac;

  const khungAvatar = document.getElementById("khungAnhDaiDienCaNhan");
  khungAvatar?.classList.toggle("anh-dai-dien-co-the-doi", laHoSoCuaToi);
  document.getElementById("chuThichDoiAnh")?.classList.toggle("an", !laHoSoCuaToi);

  hienThiAnhDaiDienCaNhan(hoSo);
  document.getElementById("tenTrangCaNhan").textContent = hoSo.hoTen;
  document.getElementById("phuDeCaNhan").textContent = hoSo.tieuSu || "Thành viên học tập Edu";

  const khungHanhDong = document.getElementById("hanhDongTrangCaNhan");
  if (khungHanhDong) {
    khungHanhDong.innerHTML = laHoSoCuaToi
      ? `<button type="button" class="nut nut-phu" onclick="xuLyBamAnhDaiDienCaNhan()">Đổi ảnh đại diện</button>`
      : `<button type="button" class="nut nut-chinh" data-ten="${thoatHtml(hoSo.hoTen)}" onclick="guiLoiMoiKetBan(this.dataset.ten)">Kết bạn</button>`;
  }

  const dsGioiThieu = document.getElementById("danhSachGioiThieuCaNhan");
  if (dsGioiThieu) {
    dsGioiThieu.innerHTML = `
      <li><strong>Vai trò:</strong> ${hoSo.vaiTro === "admin" ? "Quản trị viên kiểm duyệt" : "Thành viên học tập"}</li>
      <li><strong>Ngày sinh:</strong> ${thoatHtml(hoSo.ngaySinh || "Chưa cập nhật")}</li>
      <li><strong>Giới tính:</strong> ${thoatHtml(hoSo.gioiTinh || "Chưa cập nhật")}</li>
      <li><strong>Liên hệ:</strong> ${thoatHtml(hoSo.lienHe || "Chưa cập nhật")}</li>
    `;
  }

  Object.assign(trangThaiBangTin, {
    cheDo: "trang_ca_nhan",
    tabCaNhan: "bai_viet",
    nguoiDungHoSo: hoSo
  });
  hienThiBangTin();
});