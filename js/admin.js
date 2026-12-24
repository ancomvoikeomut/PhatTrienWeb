const NHAN_TRANG_THAI_ADMIN = {
  cho_xu_ly: { chu: "Chờ xử lý", lop: "nhan-cho" },
  da_duyet: { chu: "Đã duyệt", lop: "nhan-duyet" },
  can_sua: { chu: "Yêu cầu sửa", lop: "nhan-cho" },
  da_xoa: { chu: "Đã loại bỏ", lop: "nhan-tu-choi" }
};

function hienThiBangKiemDuyet() {
  if (layNguoiDung()?.vaiTro !== "admin") {
    location.href = "login.html?tab=dang-nhap";
    return;
  }

  const dsBai = KhoDuLieu.baiViet.lay();
  const dsBaoCao = KhoDuLieu.baoCao.lay();
  const dsBaoCaoCho = dsBaoCao.filter((bc) => bc.trangThai === "cho_xu_ly");

  document.getElementById("soBaiThaoLuanAdmin").textContent = dsBai.filter((b) => b.trangThai !== "da_xoa").length;
  document.getElementById("soTaiLieuAdmin").textContent = KhoDuLieu.taiLieu.lay().length;
  document.getElementById("soBaoCaoChoAdmin").textContent = dsBaoCaoCho.length;
  document.getElementById("soNoiDungHuuIchAdmin").textContent = dsBai.filter((b) => b.huuIch).length;

  const thanBang = document.getElementById("thanBangKiemDuyet");
  if (!thanBang) return;

  if (!dsBaoCaoCho.length) {
    thanBang.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center;color:#65676b;padding:24px;">Không có báo cáo đang chờ xử lý.</td>
      </tr>`;
    return;
  }

  thanBang.innerHTML = dsBaoCaoCho
    .map((bc) => {
      const trangThai = NHAN_TRANG_THAI_ADMIN[bc.trangThai] || { chu: bc.trangThai, lop: "nhan-cho" };
      const lopUuTien = bc.mucUuTien === "Cao" ? "nhan-uu-tien-cao" : "nhan-uu-tien-tb";

      return `
        <tr>
          <td><strong>${thoatHtml(bc.tieuDe)}</strong></td>
          <td>${thoatHtml(bc.tacGia)}</td>
          <td>${thoatHtml(bc.nguoiBaoCao)}</td>
          <td>${thoatHtml(bc.lyDo)}</td>
          <td><span class="nhan-trang-thai ${lopUuTien}">${thoatHtml(bc.mucUuTien)}</span></td>
          <td><span class="nhan-trang-thai ${trangThai.lop}">${trangThai.chu}</span></td>
          <td>
            <div class="nhom-nut-kiem-duyet">
              <button type="button" class="nut nut-xanh-la nut-nho" onclick="xuLyBaoCaoKiemDuyet(${bc.ma}, 'da_duyet')">Duyệt</button>
              <button type="button" class="nut nut-phu nut-nho" onclick="xuLyBaoCaoKiemDuyet(${bc.ma}, 'can_sua')">Yêu cầu sửa</button>
              <button type="button" class="nut nut-nguy-hiem nut-nho" onclick="xuLyBaoCaoKiemDuyet(${bc.ma}, 'da_xoa')">Loại bỏ</button>
            </div>
          </td>
        </tr>`;
    })
    .join("");
}

function xuLyBaoCaoKiemDuyet(maBaoCao, quyetDinh) {
  const dsBaoCao = KhoDuLieu.baoCao.lay();
  const baoCao = dsBaoCao.find((bc) => bc.ma === maBaoCao);
  if (!baoCao) return;

  baoCao.trangThai = quyetDinh;
  KhoDuLieu.baoCao.luu(dsBaoCao);

  const dsBai = KhoDuLieu.baiViet.lay();
  const bai = dsBai.find((b) => b.ma === baoCao.maMucTieu);
  if (bai) {
    bai.trangThai = quyetDinh;
    if (quyetDinh === "da_duyet") bai.huuIch = true;
    KhoDuLieu.baiViet.luu(dsBai);
  }

  hienThiBangKiemDuyet();
}

document.addEventListener("DOMContentLoaded", hienThiBangKiemDuyet);