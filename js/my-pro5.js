let laHoSoCuaToi = true;

function hienThiAnhDaiDienCaNhan(nguoiDung) {
  document.getElementById("noiDungAnhCaNhan").innerHTML = nguoiDung.anhDaiDien
    ? `<img src="${nguoiDung.anhDaiDien}" alt="Avatar" />`
    : chuCaiDau(nguoiDung.hoTen);
}

function xuLyDoiAnhDaiDien(event) {
  const tep = event.target.files[0];
  if (!laHoSoCuaToi || !tep) return;

  const boDoc = new FileReader();
  boDoc.onload = e => {
    const nguoiDung = { ...layNguoiDung(), anhDaiDien: e.target.result };
    KhoDuLieu.nguoiDung.dat(nguoiDung);

    const ds = KhoDuLieu.taiKhoan.lay();
    const taiKhoan = ds.find(tk => tk.ma === nguoiDung.ma);
    if (taiKhoan) {
      taiKhoan.anhDaiDien = nguoiDung.anhDaiDien;
      KhoDuLieu.taiKhoan.luu(ds);
    }
    hienThiAnhDaiDienCaNhan(nguoiDung);
    hienThiDauTrang();
  };
  boDoc.readAsDataURL(tep);
}

function chuyenTabCaNhan(tenTab) {
  trangThaiBangTin.tabCaNhan = tenTab;
  document.querySelectorAll("[data-tab]").forEach(nut => nut.classList.toggle("dang-chon", nut.dataset.tab === tenTab));
  hienThiBangTin();
}

document.addEventListener("DOMContentLoaded", () => {
  const nguoiDung = layNguoiDung();
  if (!nguoiDung) return void (location.href = "login.html?tab=dang-nhap");

  const tenMucTieu = new URLSearchParams(location.search).get("nguoiDung");
  const nguoiKhac = tenMucTieu && tenMucTieu !== nguoiDung.hoTen
    ? KhoDuLieu.taiKhoan.lay().find(tk => tk.hoTen === tenMucTieu)
    : null;
  const hoSo = nguoiKhac || nguoiDung;
  laHoSoCuaToi = !nguoiKhac;

  const nutThongKe = document.getElementById("nutThongKe");
  nutThongKe?.classList.toggle("an", !laHoSoCuaToi);

  if (laHoSoCuaToi) {
    const khung = document.getElementById("khungAnhDaiDienCaNhan");
    khung.classList.add("co-the-doi");
    khung.title = "Nhấn để thay đổi ảnh đại diện";
    khung.onclick = () => document.getElementById("taiAnhDaiDienInput").click();
  }

  hienThiAnhDaiDienCaNhan(hoSo);
  const datChu = (id, chu) => { document.getElementById(id).textContent = chu; };
  datChu("tenTrangCaNhan", hoSo.hoTen);
  datChu("tieuSuTrangCaNhan", hoSo.tieuSu || "Thành viên cộng đồng học tập");
  datChu("ngaySinhCaNhan", hoSo.ngaySinh || "Chưa cập nhật");
  datChu("gioiTinhCaNhan", hoSo.gioiTinh || "Chưa cập nhật");
  datChu("lienHeCaNhan", hoSo.lienHe);

  Object.assign(trangThaiBangTin, { cheDo: "trang_ca_nhan", tabCaNhan: "bai_viet", nguoiDungHoSo: hoSo });
});
