const KHOA_GIAO_DIEN = "giao_dien";

const luiNgay = (soNgay) => {
  const d = new Date();
  d.setDate(d.getDate() - soNgay);
  return d;
};
const dinhDangNgayThang = (d) => `${d.getDate()} thg ${d.getMonth() + 1}`;
const dinhDangIso = (d) => `${d.getFullYear()}-${soHaiChuSo(d.getMonth() + 1)}-${soHaiChuSo(d.getDate())}`;

function taiGiaoDien() {
  const giaoDien = localStorage.getItem(KHOA_GIAO_DIEN);
  document.documentElement.dataset.theme = giaoDien === "dark" ? "dark" : "light";
}

function capNhatNutGiaoDien() {
  const nut = document.querySelector("[data-doi-giao-dien]");
  if (!nut) return;
  const dangToi = document.documentElement.dataset.theme === "dark";
  nut.textContent = dangToi ? "☀️" : "🌙";
  nut.title = dangToi ? "Chuyển sang giao diện sáng" : "Bật giao diện tối";
  nut.setAttribute("aria-label", nut.title);
  nut.setAttribute("aria-pressed", String(dangToi));
}

function doiGiaoDien() {
  const dangToi = document.documentElement.dataset.theme === "dark";
  const giaoDienMoi = dangToi ? "light" : "dark";
  document.documentElement.dataset.theme = giaoDienMoi;
  localStorage.setItem(KHOA_GIAO_DIEN, giaoDienMoi);
  capNhatNutGiaoDien();
}

function ganNutDoiGiaoDien() {
  const khungPhai = document.querySelector(".dau-trang-phai");
  if (!khungPhai || khungPhai.querySelector("[data-doi-giao-dien]")) return;
  const nut = document.createElement("button");
  nut.type = "button";
  nut.className = "nut-tron-dieu-huong nut-doi-giao-dien";
  nut.setAttribute("data-doi-giao-dien", "");
  nut.onclick = doiGiaoDien;
  khungPhai.insertBefore(nut, khungPhai.firstChild);
  capNhatNutGiaoDien();
}

taiGiaoDien();

function dongHopThoai(mucTieu) {
  const nen = typeof mucTieu === "string" ? document.getElementById(mucTieu) : mucTieu?.closest?.(".nen-mo");
  nen?.classList.remove("dang-mo");
}

function moHopThoaiYeuCauDangNhap(thongDiep) {
  dongBangTha();
  const elThongDiep = document.getElementById("thongDiepYeuCauDangNhap");
  if (elThongDiep && thongDiep) elThongDiep.textContent = thongDiep;
  document.getElementById("nenYeuCauDangNhap")?.classList.add("dang-mo");
}

function yeuCauDangNhap(thongDiep) {
  if (layNguoiDung()) return true;
  moHopThoaiYeuCauDangNhap(thongDiep);
  return false;
}

function chuyenTrangBaoVe(duongDan) {
  if (yeuCauDangNhap()) location.href = duongDan;
}

function capNhatKhungAvatar(khung, nguoiDung) {
  const img = khung.querySelector(".avatar-hinh");
  const chu = khung.querySelector(".avatar-chu");
  const khach = khung.querySelector(".avatar-khach");

  const coAnh = Boolean(nguoiDung?.anhDaiDien);
  const coChu = Boolean(nguoiDung && !coAnh);

  if (img) {
    img.classList.toggle("an", !coAnh);
    if (coAnh) img.src = nguoiDung.anhDaiDien;
  }
  if (chu) {
    chu.classList.toggle("an", !coChu);
    if (coChu) chu.textContent = chuCaiDau(nguoiDung.hoTen);
  }
  if (khach) {
    khach.classList.toggle("an", Boolean(nguoiDung));
  }
}

function taoHtmlTheNoiNguoiDung(tenNguoiDung) {
  const ten = tenNguoiDung || "Thành viên";
  const laChinhMinh = layNguoiDung()?.hoTen === ten;
  const duongDan = laChinhMinh ? "my-profile.html" : `my-profile.html?nguoiDung=${encodeURIComponent(ten)}`;
  const handle = "@" + ten.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "");
  const tenAnToan = thoatHtml(ten);

  return `
    <span class="boc-ten-nguoi-dung">
      <a class="ten-nguoi-dung-lien-ket" href="${duongDan}">${tenAnToan}</a>
      <span class="the-noi-thong-tin">
        <span class="noi-dung-the-noi">
          <span class="dau-the-noi">
            <span class="anh-dai-dien">${thoatHtml(chuCaiDau(ten))}</span>
            <span>
              <span class="ten-the-noi">${tenAnToan}</span><br />
              <span class="tai-khoan-the-noi">${thoatHtml(handle)}</span>
            </span>
          </span>
          ${laChinhMinh ? "" : `<button type="button" class="nut nut-chinh nut-nho nut-ket-ban-the-noi" data-ten="${tenAnToan}" onclick="guiLoiMoiKetBan(this.dataset.ten)">Kết bạn</button>`}
        </span>
      </span>
    </span>
  `;
}

function guiLoiMoiKetBan(ten) {
  if (!yeuCauDangNhap()) return;
  alert(`Đã gửi lời mời kết bạn tới ${ten}!`);
}

function veDanhSachThongBao(dsThongBao) {
  const khung = document.getElementById("danhSachThongBao");
  if (!khung) return;

  if (!dsThongBao.length) {
    khung.innerHTML = `<div class="thong-bao-trong">Chưa có thông báo mới nào.</div>`;
    return;
  }

  khung.innerHTML = dsThongBao
    .map(
      (tb) => `
      <div class="muc-thong-bao ${tb.chuaDoc ? "chua-doc" : ""}" onclick="moBaiVietTuThongBao(${tb.ma}, ${tb.maBaiViet})">
        <div class="anh-dai-dien">${thoatHtml(chuCaiDau(tb.tenBanBe))}</div>
        <div class="noi-dung-thong-bao">
          <div class="van-ban-thong-bao">
            <strong>${thoatHtml(tb.tenBanBe)}</strong> ${thoatHtml(tb.hanhDong)}
            <strong>"${thoatHtml(tb.tieuDeBai)}"</strong>
          </div>
          <span class="thoi-gian-thong-bao">${thoatHtml(tb.thoiGian)}</span>
        </div>
        ${tb.chuaDoc ? `<span class="cham-xanh"></span>` : ""}
      </div>
    `
    )
    .join("");
}

function hienThiDauTrang() {
  ganNutDoiGiaoDien();
  capNhatNutGiaoDien();
  const nguoiDung = layNguoiDung();
  const laKhach = !nguoiDung;

  document.getElementById("theKhachBenPhai")?.classList.toggle("an", !laKhach);
  document.getElementById("nutDangNhapCotTrai")?.classList.toggle("an", !laKhach);
  document.querySelectorAll(".khung-avatar-nguoi-dung").forEach((khung) => capNhatKhungAvatar(khung, nguoiDung));

  const tenDauTrang = document.getElementById("tenTaiKhoanDauTrang");
  const vaiTroDauTrang = document.getElementById("vaiTroTaiKhoanDauTrang");
  if (tenDauTrang) tenDauTrang.textContent = nguoiDung ? nguoiDung.hoTen : "Khách thăm";
  if (vaiTroDauTrang) {
    vaiTroDauTrang.textContent = nguoiDung
      ? nguoiDung.vaiTro === "admin"
        ? "Quản trị viên kiểm duyệt"
        : nguoiDung.lienHe
      : "Chưa đăng nhập";
  }

  document.getElementById("mucKiemDuyetAdmin")?.classList.toggle("an", nguoiDung?.vaiTro !== "admin");
  document.getElementById("nutDangXuatDauTrang")?.classList.toggle("an", laKhach);
  document.getElementById("nutDangNhapDauTrang")?.classList.toggle("an", !laKhach);

  const dsThongBao = laKhach ? [] : KhoDuLieu.thongBao.lay();
  const chuaDoc = dsThongBao.filter((tb) => tb.chuaDoc).length;
  const huyHieu = document.getElementById("huyHieuThongBao");
  if (huyHieu) {
    huyHieu.textContent = chuaDoc;
    huyHieu.classList.toggle("an", chuaDoc === 0);
  }
  veDanhSachThongBao(dsThongBao);
}

function dongBangTha() {
  document.querySelectorAll(".bang-tha-xuong").forEach((bang) => bang.classList.remove("dang-mo"));
  document.getElementById("nutTienIch")?.classList.remove("dang-mo");
  document.getElementById("nutThongBao")?.classList.remove("dang-mo");

  const iconTienIch = document.getElementById("iconTienIch");
  const iconThongBao = document.getElementById("iconThongBao");
  if (iconTienIch) iconTienIch.src = "images/menu-tien-ich.png";
  if (iconThongBao) iconThongBao.src = "images/thong-bao.png";
}

function batTatBangTha(ten) {
  if (!layNguoiDung() && ten !== "TaiKhoan") {
    return moHopThoaiYeuCauDangNhap();
  }
  const bang = document.getElementById("bang" + ten);
  if (!bang) return;
  const seMo = !bang.classList.contains("dang-mo");
  dongBangTha();
  if (!seMo) return;

  bang.classList.add("dang-mo");
  if (ten === "TienIch") {
    document.getElementById("nutTienIch")?.classList.add("dang-mo");
    const icon = document.getElementById("iconTienIch");
    if (icon) icon.src = "images/menu-tien-ich-chon.png";
  } else if (ten === "ThongBao") {
    document.getElementById("nutThongBao")?.classList.add("dang-mo");
    const icon = document.getElementById("iconThongBao");
    if (icon) icon.src = "images/thong-bao-chon.png";
  }
}

function danhDauDaDocTatCa() {
  KhoDuLieu.thongBao.luu(KhoDuLieu.thongBao.lay().map((tb) => ({ ...tb, chuaDoc: false })));
  hienThiDauTrang();
}

function moBaiVietTuThongBao(maThongBao, maBaiViet) {
  const ds = KhoDuLieu.thongBao.lay();
  const muc = ds.find((tb) => tb.ma === maThongBao);
  if (muc) muc.chuaDoc = false;
  KhoDuLieu.thongBao.luu(ds);
  location.href = `index.html#bai-viet-${maBaiViet}`;
}

function xuLyDangXuat() {
  KhoDuLieu.nguoiDung.dat(null);
  location.href = "login.html?tab=dang-nhap";
}

function xuLyTimKiemDauTrang() {
  const oTimKiem = document.getElementById("oTimKiemDauTrang");
  const tuKhoa = (oTimKiem?.value || "").trim();
  if (typeof xuLyTimKiemTrucTiep === "function" && document.getElementById("danhSachBaiViet")) {
    xuLyTimKiemTrucTiep();
  } else {
    location.href = `index.html?tuKhoa=${encodeURIComponent(tuKhoa)}`;
  }
  return false;
}

function capNhatChiSoThongKe(batDauMs, ketThucMs) {
  const nguoiDung = layNguoiDung();
  const dsBaiCuaToi = KhoDuLieu.baiViet.lay().filter((b) => laCuaNguoiDung(b, nguoiDung));
  const tong = (truong) => dsBaiCuaToi.reduce((s, b) => s + (b[truong] || 0), 0);

  const dsHoatDong = KhoDuLieu.hoatDong ? KhoDuLieu.hoatDong.lay() : [];
  const coLocThoiGian = typeof batDauMs === "number" && typeof ketThucMs === "number";
  const hoatDongHopLe = dsHoatDong.filter((hd) => {
    const dungChuBai = nguoiDung && hd.maChuBai === nguoiDung.ma;
    const trongKhoang = !coLocThoiGian || (hd.thoiDiem >= batDauMs && hd.thoiDiem <= ketThucMs);
    return dungChuBai && trongKhoang;
  });

  let tuongTac;
  let chiaSe;
  let dangLai;

  if (hoatDongHopLe.length > 0) {
    tuongTac = hoatDongHopLe.filter((hd) => hd.loai === "thich").length;
    chiaSe = hoatDongHopLe.filter((hd) => hd.loai === "chia_se").length;
    dangLai = hoatDongHopLe.filter((hd) => hd.loai === "dang_lai").length;
  } else {
    tuongTac = tong("luotThich");
    chiaSe = tong("luotChiaSe");
    dangLai = tong("luotDangLai");
  }

  const xem = (tuongTac + chiaSe + dangLai) * 4 + 12;

  document.getElementById("chiSoXem").textContent = xem;
  document.getElementById("chiSoTuongTac").textContent = tuongTac;
  document.getElementById("chiSoChiaSe").textContent = chiaSe;
  document.getElementById("chiSoDangLai").textContent = dangLai;
}

function moHopThoaiThongKe() {
  dongBangTha();
  const nen = document.getElementById("nenThongKe");
  if (!nen) return;

  [7, 14, 30, 90].forEach((soNgay) => {
    const el = document.getElementById(`phuDeKy${soNgay}`);
    if (el) el.textContent = `${dinhDangNgayThang(luiNgay(soNgay - 1))} – ${dinhDangNgayThang(luiNgay(0))}`;
  });

  const oBatDau = document.getElementById("ngayBatDauThongKe");
  const oKetThuc = document.getElementById("ngayKetThucThongKe");
  if (oBatDau && !oBatDau.value) oBatDau.value = dinhDangIso(luiNgay(29));
  if (oKetThuc && !oKetThuc.value) oKetThuc.value = dinhDangIso(luiNgay(0));

  capNhatChiSoThongKe();
  nen.classList.add("dang-mo");
}

function batTatMenuKyThongKe() {
  document.getElementById("bangChonKyThongKe")?.classList.toggle("dang-mo");
}

function chonKyThongKe(ma) {
  document.querySelectorAll(".tuy-chon-ky").forEach((nut) => nut.classList.remove("dang-chon"));
  const nutChon = document.getElementById(ma === "tuy_chinh" ? "tuyChonKyTuyChinh" : `tuyChonKy${ma}`);
  nutChon?.classList.add("dang-chon");

  const laTuyChinh = ma === "tuy_chinh";
  document.getElementById("khungNgayTuyChinh")?.classList.toggle("an", !laTuyChinh);
  if (laTuyChinh) return;

  const nutKy = document.getElementById("nutChonKyThongKe");
  if (nutKy) nutKy.innerHTML = `${ma} ngày qua &#9662;`;
  const soNgay = Number(ma);
  if (soNgay > 0) {
    const batDau = luiNgay(soNgay - 1);
    batDau.setHours(0, 0, 0, 0);
    const ketThuc = new Date();
    ketThuc.setHours(23, 59, 59, 999);
    capNhatChiSoThongKe(batDau.getTime(), ketThuc.getTime());
  }
  document.getElementById("bangChonKyThongKe")?.classList.remove("dang-mo");
}

function apDungNgayTuyChinh() {
  const dinhDang = (id) => {
    const val = document.getElementById(id)?.value || "";
    const [, thang, ngay] = val.split("-");
    return ngay ? `${Number(ngay)} thg ${Number(thang)}` : "";
  };
  const valBatDau = document.getElementById("ngayBatDauThongKe")?.value;
  const valKetThuc = document.getElementById("ngayKetThucThongKe")?.value;
  if (valBatDau && valKetThuc) {
    const batDau = new Date(`${valBatDau}T00:00:00`).getTime();
    const ketThuc = new Date(`${valKetThuc}T23:59:59`).getTime();
    if (!Number.isNaN(batDau) && !Number.isNaN(ketThuc)) {
      capNhatChiSoThongKe(batDau, ketThuc);
    }
  }
  const khoang = `${dinhDang("ngayBatDauThongKe") || dinhDangNgayThang(luiNgay(29))} – ${dinhDang("ngayKetThucThongKe") || dinhDangNgayThang(luiNgay(0))}`;
  const nutKy = document.getElementById("nutChonKyThongKe");
  if (nutKy) nutKy.innerHTML = `${khoang} &#9662;`;
  document.getElementById("bangChonKyThongKe")?.classList.remove("dang-mo");
}

document.addEventListener("click", (e) => {
  const { target } = e;
  if (target.classList.contains("nen-mo")) target.classList.remove("dang-mo");
  if (!target.closest(".dau-trang-phai")) dongBangTha();
  if (!target.closest(".thanh-cong-cu-thong-ke")) {
    document.getElementById("bangChonKyThongKe")?.classList.remove("dang-mo");
  }
});

document.addEventListener("DOMContentLoaded", hienThiDauTrang);