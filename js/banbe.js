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
  hienThiDanhSachBanBe();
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
  const ban = KhoDuLieu.banBe.lay().find((x) => x.ma === ma);
  if (!ban) return;
  const tenTaiLieu = prompt(`Nhập tên tài liệu muốn chia sẻ tới ${ban.ten}:`, "De_Cuong_On_Tap_Edu.pdf");
  if (tenTaiLieu) alert(`Đã gửi "${tenTaiLieu}" tới ${ban.ten}!`);
}

document.addEventListener("DOMContentLoaded", hienThiDanhSachBanBe);