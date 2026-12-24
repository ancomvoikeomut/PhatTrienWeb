const CAU_HINH_TAB_BAN_BE = {
  loi_moi: {
    tieuDe: "Lời mời kết bạn",
    trangThai: "loi_moi",
    thongBaoTrong: "Hiện không có lời mời kết bạn nào."
  },
  tat_ca: {
    tieuDe: "Tất cả bạn bè",
    trangThai: "ban_be",
    thongBaoTrong: "Danh sách bạn bè hiện đang trống."
  }
};

let tabBanBeHienTai = "loi_moi";

function chonTabBanBe(tenTab) {
  if (!yeuCauDangNhap()) return;
  tabBanBeHienTai = tenTab;
  document.getElementById("tabLoiMoi")?.classList.toggle("dang-chon", tenTab === "loi_moi");
  document.getElementById("tabTatCa")?.classList.toggle("dang-chon", tenTab === "tat_ca");
  document.getElementById("tabTaiLieuNhan")?.classList.toggle("dang-chon", tenTab === "tai_lieu_nhan");

  if (tenTab === "tai_lieu_nhan") {
    hienThiTaiLieuDaNhan();
  } else {
    hienThiDanhSachBanBe();
  }
}

function hienThiDanhSachBanBe() {
  if (!layNguoiDung()) {
    moHopThoaiYeuCauDangNhap("Bạn cần đăng nhập để quản lý danh sách bạn bè.");
    return;
  }

  const cauHinh = CAU_HINH_TAB_BAN_BE[tabBanBeHienTai];
  const ds = KhoDuLieu.banBe.lay().filter((item) => item.trangThai === cauHinh.trangThai);

  document.getElementById("tieuDeKhuVucBanBe").textContent = cauHinh.tieuDe;
  document.getElementById("demSoLuongBanBe").textContent = `${ds.length} người`;

  const luoi = document.getElementById("luoiTheBanBe");
  if (!ds.length) {
    luoi.innerHTML = `<div class="the-khung the-trong"><p>${cauHinh.thongBaoTrong}</p></div>`;
    return;
  }

  luoi.innerHTML = ds
    .map((nguoi) => {
      const nutHanhDong =
        nguoi.trangThai === "loi_moi"
          ? `<button type="button" class="nut nut-chinh" onclick="capNhatTrangThaiBanBe(${nguoi.ma}, 'ban_be')">Xác nhận</button>
             <button type="button" class="nut nut-phu" onclick="xoaMucBanBe(${nguoi.ma})">Xóa lời mời</button>`
          : `<button type="button" class="nut nut-chinh" onclick="guiTaiLieuChoBan(${nguoi.ma})">Gửi tài liệu</button>
             <button type="button" class="nut nut-phu" onclick="xoaMucBanBe(${nguoi.ma})">Hủy kết bạn</button>`;

      return `
        <article class="the-nguoi-ban">
          <div class="anh-the-ban-be">
            <div class="anh-dai-dien anh-dai-dien-lon">${thoatHtml(chuCaiDau(nguoi.ten))}</div>
          </div>
          <div class="than-the-ban-be">
            <h4>${thoatHtml(nguoi.ten)}</h4>
            <p>${thoatHtml(nguoi.chuyenNganh)} • ${nguoi.banChung || 4} bạn chung</p>
            <div class="nhom-nut-ban-be">${nutHanhDong}</div>
          </div>
        </article>`;
    })
    .join("");
}

function capNhatTrangThaiBanBe(ma, trangThaiMoi) {
  const ds = KhoDuLieu.banBe.lay();
  const muc = ds.find((x) => x.ma === ma);
  if (!muc) return;
  muc.trangThai = trangThaiMoi;
  KhoDuLieu.banBe.luu(ds);
  hienThiDanhSachBanBe();
}

function xoaMucBanBe(ma) {
  KhoDuLieu.banBe.luu(KhoDuLieu.banBe.lay().filter((x) => x.ma !== ma));
  hienThiDanhSachBanBe();
}

function guiTaiLieuChoBan(ma) {
  if (!yeuCauDangNhap()) return;
  const nguoiGui = layNguoiDung();
  const ban = KhoDuLieu.banBe.lay().find((x) => x.ma === ma);
  if (!ban) return;

  const tenTaiLieu = prompt(`Nhập tên tài liệu muốn gửi tới ${ban.ten}:`, "De_Cuong_On_Tap_Edu.pdf");
  if (!tenTaiLieu || !tenTaiLieu.trim()) return;

  const tenSach = tenTaiLieu.trim();
  const dsGuiNhan = KhoDuLieu.taiLieuGuiNhan.lay();
  dsGuiNhan.unshift({
    ma: Date.now(),
    nguoiGui: nguoiGui.hoTen,
    nguoiNhan: ban.ten,
    tenTaiLieu: tenSach,
    thoiGian: new Date().toLocaleString("vi-VN")
  });
  KhoDuLieu.taiLieuGuiNhan.luu(dsGuiNhan);

  const dsThongBao = KhoDuLieu.thongBao.lay();
  dsThongBao.unshift({
    ma: Date.now() + 1,
    tenBanBe: nguoiGui.hoTen,
    hanhDong: `đã gửi tài liệu tới ${ban.ten}:`,
    tieuDeBai: tenSach,
    maBaiViet: 101,
    thoiGian: "Vừa xong",
    chuaDoc: true
  });
  KhoDuLieu.thongBao.luu(dsThongBao);
  hienThiDauTrang();

  alert(`Đã gửi "${tenSach}" tới ${ban.ten} và tạo thông báo!`);
}

function hienThiTaiLieuDaNhan() {
  const nguoiDung = layNguoiDung();
  if (!nguoiDung) return;

  const ds = KhoDuLieu.taiLieuGuiNhan
    .lay()
    .filter((item) => item.nguoiNhan === nguoiDung.hoTen || item.nguoiGui === nguoiDung.hoTen);

  document.getElementById("tieuDeKhuVucBanBe").textContent = "Tài liệu gửi & nhận";
  document.getElementById("demSoLuongBanBe").textContent = `${ds.length} tài liệu`;

  const luoi = document.getElementById("luoiTheBanBe");
  if (!ds.length) {
    luoi.innerHTML = `<div class="the-khung the-trong"><p>Chưa có tài liệu nào được gửi hoặc nhận.</p></div>`;
    return;
  }

  luoi.innerHTML = ds
    .map(
      (item) => `
      <article class="the-khung the-tai-lieu">
        <span class="nhan-trang-thai nhan-duyet">${item.nguoiNhan === nguoiDung.hoTen ? "Đã nhận" : "Đã gửi"}</span>
        <h3>${thoatHtml(item.tenTaiLieu)}</h3>
        <p>Từ: <strong>${thoatHtml(item.nguoiGui)}</strong> → Tới: <strong>${thoatHtml(item.nguoiNhan)}</strong></p>
        <p>${thoatHtml(item.thoiGian)}</p>
        <div class="nhom-nut-tai-lieu">
          <button type="button" class="nut nut-chinh nut-nho" onclick="taiTaiLieuGuiNhan(${item.ma})">Tải</button>
          <button type="button" class="nut nut-phu nut-nho" onclick="xoaTaiLieuGuiNhan(${item.ma})">Xóa</button>
        </div>
      </article>`
    )
    .join("");
}

function taiTaiLieuGuiNhan(ma) {
  const item = KhoDuLieu.taiLieuGuiNhan.lay().find((x) => x.ma === ma);
  if (!item) return;

  const blob = new Blob(
    [`Tài liệu: ${item.tenTaiLieu}\nNgười gửi: ${item.nguoiGui}\nNgười nhận: ${item.nguoiNhan}`],
    { type: "text/plain;charset=utf-8" }
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = item.tenTaiLieu;
  link.click();
}

function xoaTaiLieuGuiNhan(ma) {
  KhoDuLieu.taiLieuGuiNhan.luu(KhoDuLieu.taiLieuGuiNhan.lay().filter((x) => x.ma !== ma));
  hienThiTaiLieuDaNhan();
}

document.addEventListener("DOMContentLoaded", hienThiDanhSachBanBe);