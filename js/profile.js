let tabBanBeHienTai = "loi_moi";

function taoTheBanBe(taiKhoan, hanhDong = "") {
  const ten = taiKhoan.hoTen || "Thành viên";
  const tieuSu = taiKhoan.tieuSu || "Thành viên cộng đồng học tập";

  return `
    <article class="the-nguoi-ban">
      <div class="anh-the-nguoi-ban">${thoatHtml(chuCaiDau(ten))}</div>
      <div class="than-the-nguoi-ban">
        <h3 class="ten-nguoi-ban">${thoatHtml(ten)}</h3>
        <p class="thong-tin-nguoi-ban">${thoatHtml(tieuSu)}</p>
        ${hanhDong}
      </div>
    </article>`;
}

function hienThiLoiMoiKetBan(nguoiDung, dsKetNoi, dsTaiKhoan) {
  const loiMoi = dsKetNoi.filter(ketNoi =>
    String(ketNoi.maNguoiNhan) === String(nguoiDung.ma) &&
    ketNoi.trangThai === "cho_xu_ly"
  );

  const cacThe = loiMoi.map(ketNoi => {
    const taiKhoan = dsTaiKhoan.find(tk =>
      String(tk.ma) === String(ketNoi.maNguoiGui)
    ) || { hoTen: "Tài khoản không còn tồn tại" };

    const maNguoiGui = thoatHtml(ketNoi.maNguoiGui);
    const hanhDong = `
      <div class="hanh-dong-the-ban">
        <button type="button" class="nut nut-chinh nut-day-du"
                data-hanh-dong-loi-moi="chap_nhan"
                data-ma-nguoi-gui="${maNguoiGui}">Chấp nhận</button>
        <button type="button" class="nut nut-vien nut-day-du"
                data-hanh-dong-loi-moi="tu_choi"
                data-ma-nguoi-gui="${maNguoiGui}">Từ chối</button>
      </div>`;

    return taoTheBanBe(taiKhoan, hanhDong);
  }).join("");

  return `
    <h2>Lời mời kết bạn</h2>
    ${cacThe
      ? `<div class="luoi-the-ban-be">${cacThe}</div>`
      : '<p class="thong-tin-nguoi-ban">Bạn chưa có lời mời kết bạn nào.</p>'}`;
}

function hienThiTatCaBanBe(nguoiDung, dsKetNoi, dsTaiKhoan) {
  const maBanBe = new Set();

  dsKetNoi.forEach(ketNoi => {
    if (ketNoi.trangThai !== "da_ket_ban") return;

    if (String(ketNoi.maNguoiGui) === String(nguoiDung.ma)) {
      maBanBe.add(String(ketNoi.maNguoiNhan));
    } else if (String(ketNoi.maNguoiNhan) === String(nguoiDung.ma)) {
      maBanBe.add(String(ketNoi.maNguoiGui));
    }
  });

  const cacThe = Array.from(maBanBe).map(maBanBe => {
    const taiKhoan = dsTaiKhoan.find(tk =>
      String(tk.ma) === maBanBe
    ) || { hoTen: "Tài khoản không còn tồn tại" };

    const hanhDong = `
      <div class="hanh-dong-the-ban">
        <button type="button" class="nut nut-nguy-hiem nut-day-du"
                data-hanh-dong-ban-be="huy"
                data-ma-ban-be="${thoatHtml(maBanBe)}">Hủy kết bạn</button>
      </div>`;

    return taoTheBanBe(taiKhoan, hanhDong);
  }).join("");

  return `
    <h2>Tất cả bạn bè</h2>
    ${cacThe
      ? `<div class="luoi-the-ban-be">${cacThe}</div>`
      : '<p class="thong-tin-nguoi-ban">Bạn chưa có bạn bè nào.</p>'}`;
}

function hienThiLoiMoiDaGui(nguoiDung, dsKetNoi, dsTaiKhoan) {
  const loiMoi = dsKetNoi.filter(ketNoi =>
    String(ketNoi.maNguoiGui) === String(nguoiDung.ma) &&
    ketNoi.trangThai === "cho_xu_ly"
  );

  const cacThe = loiMoi.map(ketNoi => {
    const taiKhoan = dsTaiKhoan.find(tk =>
      String(tk.ma) === String(ketNoi.maNguoiNhan)
    ) || { hoTen: "Tài khoản không còn tồn tại" };

    const maNguoiNhan = thoatHtml(ketNoi.maNguoiNhan);
    const hanhDong = `
      <div class="hanh-dong-the-ban">
        <button type="button" class="nut nut-vien nut-day-du"
                data-hanh-dong-loi-moi="huy"
                data-ma-nguoi-nhan="${maNguoiNhan}">Hủy lời mời</button>
      </div>`;

    return taoTheBanBe(taiKhoan, hanhDong);
  }).join("");

  return `
    <h2>Lời mời đã gửi</h2>
    ${cacThe
      ? `<div class="luoi-the-ban-be">${cacThe}</div>`
      : '<p class="thong-tin-nguoi-ban">Bạn chưa gửi lời mời nào đang chờ.</p>'}`;
}

function chuyenTabBanBe(tenTab) {
  if (tenTab !== "loi_moi" && tenTab !== "tat_ca" && tenTab !== "da_gui") return;

  tabBanBeHienTai = tenTab;
  document.querySelectorAll(".menu-ban-be [data-tab]").forEach(nut => {
    nut.classList.toggle("dang-chon", nut.dataset.tab === tenTab);
  });

  hienThiNoiDungBanBe();
}

function hienThiNoiDungBanBe() {
  const khung = document.getElementById("khungNoiDungBanBe");
  const nguoiDung = layNguoiDung();

  if (!khung || !nguoiDung) return;

  const dsKetNoi = KhoDuLieu.ketNoi.lay();
  const dsTaiKhoan = KhoDuLieu.taiKhoan.lay();

  khung.innerHTML = tabBanBeHienTai === "loi_moi"
    ? hienThiLoiMoiKetBan(nguoiDung, dsKetNoi, dsTaiKhoan)
    : tabBanBeHienTai === "da_gui"
      ? hienThiLoiMoiDaGui(nguoiDung, dsKetNoi, dsTaiKhoan)
      : hienThiTatCaBanBe(nguoiDung, dsKetNoi, dsTaiKhoan);
}

document.addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;

  const nutBanBe = event.target.closest("[data-hanh-dong-ban-be]");
  if (nutBanBe) {
    huyKetBan(nutBanBe.dataset.maBanBe);
    hienThiNoiDungBanBe();
    return;
  }

  const nutLoiMoi = event.target.closest("[data-hanh-dong-loi-moi]");
  if (nutLoiMoi) {
    if (nutLoiMoi.dataset.hanhDongLoiMoi === "huy") {
      huyLoiMoiKetBan(nutLoiMoi.dataset.maNguoiNhan);
    } else {
      const chapNhan = nutLoiMoi.dataset.hanhDongLoiMoi === "chap_nhan";
      xuLyLoiMoiKetBan(nutLoiMoi.dataset.maNguoiGui, chapNhan);
    }

    hienThiNoiDungBanBe();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  if (!yeuCauDangNhap()) return;
  chuyenTabBanBe("loi_moi");
});
