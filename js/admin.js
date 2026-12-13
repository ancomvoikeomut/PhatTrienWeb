const NHAN_TRANG_THAI = { cho_xu_ly: "Chờ xử lý", da_duyet: "Đã duyệt", can_sua: "Yêu cầu sửa", da_xoa: "Đã loại bỏ" };

function hienThiBangKiemDuyet() {
  if (layNguoiDung()?.vaiTro !== "admin") return void (location.href = "login.html?tab=dang-nhap");
  document.getElementById("noiDungBangKiemDuyet").classList.remove("an");

  const dsBai = KhoDuLieu.baiViet.lay();
  const dsBaoCao = KhoDuLieu.baoCao.lay();
  const dsBaoCaoCho = dsBaoCao.filter(
    baoCao => baoCao.trangThai === "cho_xu_ly"
  );
  datSo("soBaoCaoCho", dsBaoCaoCho.length);
  datSo("soTongBaiViet", dsBai.filter(b => b.trangThai !== "da_xoa").length);
  datSo("soTongTaiLieu", KhoDuLieu.taiLieu.lay().length);
  datSo("soBaiHuuIch", dsBai.filter(b => b.huuIch).length);

  const nutXuLy = (lop, quyetDinh, nhan, ma) =>
    `<button type="button" class="nut nut-nho ${lop}" onclick="xuLyBaoCaoKiemDuyet(${ma}, '${quyetDinh}')">${nhan}</button>`;

  const cacHangBaoCao = dsBaoCaoCho.map(bc => `
    <tr>
      <td><span class="huy-hieu huy-hieu-chu-de">${bc.loaiMucTieu}</span></td>
      <td>
        <strong>${thoatHtml(bc.tieuDe)}</strong>
        <div class="thong-tin-bao-cao">
          Tác giả: ${taoTheNoiNguoiDung(bc.tacGia)} &bull; Báo cáo bởi: ${taoTheNoiNguoiDung(bc.nguoiBaoCao)}
        </div>
      </td>
      <td>${thoatHtml(bc.lyDo)}</td>
      <td><span class="huy-hieu ${bc.mucUuTien === "Cao" ? "huy-hieu-nguy-hiem" : "huy-hieu-ban-be"}">${bc.mucUuTien}</span></td>
      <td><span class="huy-hieu huy-hieu-cong-khai">${NHAN_TRANG_THAI[bc.trangThai] || bc.trangThai}</span></td>
      <td>
        <div class="nhom-hanh-dong">
          ${nutXuLy("nut-thanh-cong", "da_duyet", "&#10004; Duyệt", bc.ma)}
          ${nutXuLy("nut-canh-bao", "can_sua", "&#9998; Yêu cầu sửa", bc.ma)}
          ${nutXuLy("nut-nguy-hiem", "da_xoa", "&#128465; Loại bỏ", bc.ma)}
        </div>
      </td>
    </tr>`).join("");

  document.getElementById("thanBangHangChoKiemDuyet").innerHTML = cacHangBaoCao || `
    <tr>
      <td colspan="6" class="chu-giua chu-mo">Không có báo cáo đang chờ xử lý.</td>
    </tr>`;
}

function xuLyBaoCaoKiemDuyet(maBaoCao, quyetDinh) {
  const dsBaoCao = KhoDuLieu.baoCao.lay();
  const baoCao = dsBaoCao.find(bc => bc.ma === maBaoCao);
  if (!baoCao) return;
  baoCao.trangThai = quyetDinh;
  KhoDuLieu.baoCao.luu(dsBaoCao);

  const dsBai = KhoDuLieu.baiViet.lay();
  const bai = dsBai.find(b => b.ma === baoCao.maMucTieu);
  if (bai) {
    bai.trangThai = quyetDinh;
    if (quyetDinh === "da_duyet") bai.huuIch = true;
    KhoDuLieu.baiViet.luu(dsBai);
  }
  hienThiBangKiemDuyet();
}

document.addEventListener("DOMContentLoaded", hienThiBangKiemDuyet);