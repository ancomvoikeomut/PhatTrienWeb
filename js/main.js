function soHaiChuSo(so){
    return String(so).padStart(2, "0");
}
function thoatHtml(chuoi) {
  const kyTuCanThoat = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return String(chuoi == null ? "" : chuoi)
    .replace(/[&<>"']/g, kyTu => kyTuCanThoat[kyTu]);
}
function chuCaiDau(ten) {
  const cacTu = String(ten || "").trim().split(/\s+/).filter(Boolean);

  if (cacTu.length === 0) return "?";

  return cacTu
    .slice(-2)
    .map(tu => tu.charAt(0))
    .join("")
    .toUpperCase();
}
function laCuaNguoiDung(muc, nguoiDung = layNguoiDung()){
    if(!muc || !nguoiDung) return false;
    if(muc.maTacGia != null && nguoiDung.ma!= null){
        return String(muc.maTacGia) === String(nguoiDung.ma)
    }
    return Boolean(muc.tacGia && nguoiDung.hoTen && muc.tacGia === nguoiDung.hoTen);
}   
function coTheXemMuc(muc){
    if (!muc) return false;
    if(!muc.phamVi || muc.phamVi === "Công khai"){
        return true;
    }
    const nguoiDung = layNguoiDung();
    if(!nguoiDung) return false;
    if (nguoiDung.vaiTro === "admin" || laCuaNguoiDung(muc, nguoiDung)) {
        return true;
    }
    if (muc.phamVi !== "Bạn bè") return false;

    const taiKhoanTacGia = muc.maTacGia == null
        ? layTaiKhoanTheoTen(muc.tacGia)
        : null;
    const maTacGia = muc.maTacGia != null
        ? muc.maTacGia
        : taiKhoanTacGia && taiKhoanTacGia.ma;

    if (maTacGia == null) return false;

    return KhoDuLieu.ketNoi.lay().some(ketNoi =>
        ketNoi.trangThai === "da_ket_ban" &&
        (
            (String(ketNoi.maNguoiGui) === String(nguoiDung.ma)
                && String(ketNoi.maNguoiNhan) === String(maTacGia)) ||
            (String(ketNoi.maNguoiGui) === String(maTacGia)
                && String(ketNoi.maNguoiNhan) === String(nguoiDung.ma))
        )
    );
}
function taoTheNoiNguoiDung(ten) {
  const tenHienThi = String(ten || "Thành viên");
  const tenAnToan = thoatHtml(tenHienThi);
  const tenTrenUrl = encodeURIComponent(tenHienThi);
  const taiKhoan = layTaiKhoanTheoTen(tenHienThi);
  const tieuSu = thoatHtml(
    taiKhoan ? taiKhoan.tieuSu || "Thành viên cộng đồng học tập" : "Thành viên"
  );
  const nguoiDungHienTai = layNguoiDung();
  const laHoSoCuaMinh = taiKhoan && nguoiDungHienTai
    && String(taiKhoan.ma) === String(nguoiDungHienTai.ma);
  const nutKetBan = taiKhoan && !laHoSoCuaMinh
    ? `<button type="button" class="nut-ket-ban-noi"
         data-ma-nguoi-nhan="${thoatHtml(taiKhoan.ma)}">Kết bạn</button>`
    : "";

  return `
    <span class="boc-ten-nguoi-dung">
      <a class="lien-ket-ten-nguoi-dung"
         data-ten-nguoi-dung="${tenAnToan}"
         href="my-pro5.html?nguoiDung=${tenTrenUrl}">${tenAnToan}</a>
      <div class="the-noi-thong-tin">
        <div class="dau-the-noi">
          <div class="anh-the-noi">${thoatHtml(chuCaiDau(tenHienThi))}</div>
          <div>
            <h4>${tenAnToan}</h4>
            <span>${tieuSu}</span>
          </div>
        </div>
        ${nutKetBan}
      </div>
    </span>`;
}

function layTaiKhoanTheoTen(ten) {
  const danhSachTaiKhoan = KhoDuLieu.taiKhoan.lay();

  return danhSachTaiKhoan.find(taiKhoan => taiKhoan.hoTen === ten) || null;
}

function moHopThoaiDangNhap() {
  let nen = document.getElementById("hopYeuCauDangNhap");

  if (!nen) {
    nen = document.createElement("div");
    nen.id = "hopYeuCauDangNhap";
    nen.className = "nen-mo uu-tien";
    nen.innerHTML = `
      <section class="the-goi-y-khach">
        <button type="button" class="nut-dong-tron" aria-label="Đóng" data-dong-hop-thoai>&times;</button>
        <h2 class="tieu-de-goi-y-khach">Bạn cần đăng nhập</h2>
        <p class="mo-ta-goi-y-khach">Đăng nhập hoặc tạo tài khoản để tiếp tục tương tác.</p>
        <a class="nut-dang-ky-khach" href="login.html?tab=dang-ky">Tạo tài khoản</a>
        <a class="lien-ket-dang-nhap-khach" href="login.html?tab=dang-nhap">Đăng nhập</a>
      </section>`;

    nen.addEventListener("click", event => {
      if (event.target === nen || event.target.closest("[data-dong-hop-thoai]")) {
        nen.classList.remove("dang-mo");
      }
    });

    document.body.appendChild(nen);
  }

  nen.classList.add("dang-mo");
}
function yeuCauDangNhap(){
    const nguoiDung = layNguoiDung();
    if (nguoiDung){
        return true;
    }
    moHopThoaiDangNhap();
    return false;
}
function chuyenTrangBaoVe(duongDan) {
  if (!yeuCauDangNhap()) {
    return;
  }

  window.location.href = duongDan;
}

const KHOA_GIAO_DIEN = "dt_che_do_giao_dien";

function taiGiaoDien() {
  const giaoDien = localStorage.getItem(KHOA_GIAO_DIEN);
  document.documentElement.dataset.theme = giaoDien === "dark" ? "dark" : "light";
}

function capNhatNutGiaoDien() {
  const nut = document.querySelector("[data-doi-giao-dien]");
  if (!nut) return;

  const dangToi = document.documentElement.dataset.theme === "dark";
  nut.textContent = dangToi ? "Chuyển sang giao diện sáng" : "Bật giao diện tối";
  nut.setAttribute("aria-pressed", String(dangToi));
}

function hienThiDauTrang() {
  const dauTrang = document.getElementById("dauTrang");

  if (!dauTrang) return;

  if (!dauTrang.innerHTML.trim()) {
    dauTrang.innerHTML = `
      <div class="khung-dau-trang">
        <div class="dau-trang-trai">
          <a href="index.html" class="vong-icon-menu"
             title="Trang chủ" aria-label="Trang chủ">
            <svg viewBox="0 0 24 24">
              <path d="M3 12l9-9 9 9"/>
              <path d="M5 10v10h14V10"/>
            </svg>
          </a>
        </div>

        <div class="dau-trang-giua"></div>

        <div class="dau-trang-phai">
          <div class="boc-menu-tien-ich">
            <button type="button" class="vong-icon-menu"
                    data-mo-tien-ich aria-label="Tiện ích" aria-expanded="false">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="3" width="7" height="7"/>
                <rect x="14" y="3" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/>
              </svg>
            </button>
          </div>
          <div class="boc-menu-thong-bao">
            <button type="button" class="vong-icon-menu"
                    data-mo-thong-bao aria-label="Thông báo" aria-expanded="false">
              <svg viewBox="0 0 24 24">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </button>
          </div>
          <button type="button" class="vong-tron-avatar"
                  aria-label="Ảnh đại diện"></button>
        </div>
      </div>`;
  }

  const nutAvatar = dauTrang.querySelector(".vong-tron-avatar");
  const nguoiDung = layNguoiDung();

  if (nutAvatar && nguoiDung) {
    nutAvatar.textContent = "";

    if (nguoiDung.anhDaiDien) {
      const anh = document.createElement("img");
      anh.src = nguoiDung.anhDaiDien;
      anh.alt = "";
      anh.className = "anh-tron";
      nutAvatar.appendChild(anh);
    } else {
      nutAvatar.textContent = chuCaiDau(nguoiDung.hoTen);
    }
  }

  const nutTienIch = dauTrang.querySelector("[data-mo-tien-ich]");
  const nutThongBao = dauTrang.querySelector("[data-mo-thong-bao]")
    || dauTrang.querySelector(".dau-trang-phai > div:nth-child(2) .vong-icon-menu");
  const hopTienIch = nutTienIch && nutTienIch.parentElement;
  if (!hopTienIch) return;

  hopTienIch.classList.add("boc-menu-tien-ich");
  nutTienIch.setAttribute("aria-haspopup", "true");

  if (!hopTienIch.querySelector(".menu-tien-ich")) {
    const menu = document.createElement("div");
    menu.className = "menu-tien-ich";
    menu.innerHTML = `
      <button type="button" class="nut nut-vien nut-day-du" data-doi-giao-dien>
        Bật giao diện tối
      </button>`;

    if (nguoiDung) {
      const nutDangXuat = document.createElement("button");
      nutDangXuat.type = "button";
      nutDangXuat.className = "nut nut-vien nut-day-du";
      nutDangXuat.dataset.dangXuat = "";
      nutDangXuat.textContent = "Đăng xuất";
      menu.appendChild(nutDangXuat);
    }

    hopTienIch.appendChild(menu);
  }

  if (nutThongBao) {
    nutThongBao.dataset.moThongBao = "";
    nutThongBao.setAttribute("aria-haspopup", "true");
    nutThongBao.parentElement.classList.add("boc-menu-thong-bao");
    capNhatHuyHieuThongBao(nutThongBao);
  }

  capNhatNutGiaoDien();
}

function layThongBaoCuaNguoiDung() {
  const nguoiDung = layNguoiDung();
  if (!nguoiDung) return [];

  return KhoDuLieu.hoatDong.lay()
    .map((hoatDong, viTri) => ({ hoatDong, viTri }))
    .filter(({ hoatDong }) =>
      String(hoatDong.maChuBai) === String(nguoiDung.ma) &&
      String(hoatDong.maNguoiThucHien) !== String(nguoiDung.ma)
    )
    .sort((a, b) => Number(b.hoatDong.thoiDiem) - Number(a.hoatDong.thoiDiem));
}

function capNhatHuyHieuThongBao(nut = document.querySelector("[data-mo-thong-bao]")) {
  if (!nut) return;

  const soChuaDoc = layThongBaoCuaNguoiDung()
    .filter(({ hoatDong }) => !hoatDong.daDoc).length;
  let huyHieu = nut.querySelector(".huy-hieu-thong-bao");

  if (soChuaDoc && !huyHieu) {
    huyHieu = document.createElement("span");
    huyHieu.className = "huy-hieu-thong-bao";
    nut.appendChild(huyHieu);
  }

  if (huyHieu) {
    huyHieu.textContent = soChuaDoc > 99 ? "99+" : String(soChuaDoc);
    huyHieu.classList.toggle("an", soChuaDoc === 0);
  }

  nut.setAttribute("aria-label", soChuaDoc
    ? `Thông báo, ${soChuaDoc} chưa đọc`
    : "Thông báo");
}

function hienThiMenuThongBao(hop, nut) {
  let menu = hop.querySelector(".menu-thong-bao");
  if (!menu) {
    menu = document.createElement("section");
    menu.className = "menu-thong-bao";
    menu.setAttribute("aria-label", "Danh sách thông báo");
    hop.appendChild(menu);
  }

  const thongBao = layThongBaoCuaNguoiDung();
  const dsTaiKhoan = KhoDuLieu.taiKhoan.lay();
  const nhanHanhDong = {
    thich: "đã thích bài viết của bạn",
    binh_luan: "đã bình luận bài viết của bạn",
    dang_lai: "đã đăng lại bài viết của bạn",
    chia_se: "đã chia sẻ bài viết của bạn"
  };
  const danhSachHtml = thongBao.slice(0, 30).map(({ hoatDong, viTri }) => {
    const taiKhoan = dsTaiKhoan.find(tk =>
      String(tk.ma) === String(hoatDong.maNguoiThucHien)
    );
    const tenNguoiDung = thoatHtml(taiKhoan ? taiKhoan.hoTen : "Thành viên");
    const hanhDong = nhanHanhDong[hoatDong.loai] || "đã tương tác với bài viết của bạn";
    const thoiGian = Number.isFinite(Number(hoatDong.thoiDiem))
      ? new Date(Number(hoatDong.thoiDiem)).toLocaleString("vi-VN")
      : "";

    return `
      <button type="button"
              class="muc-thong-bao ${hoatDong.daDoc ? "" : "chua-doc"}"
              data-thong-bao-index="${viTri}"
              data-ma-bai-viet="${thoatHtml(hoatDong.maBaiViet)}">
        <span class="bieu-tuong-thong-bao" aria-hidden="true">&#128276;</span>
        <span class="noi-dung-thong-bao">
          <span><strong>${tenNguoiDung}</strong> ${hanhDong}</span>
          <span class="thoi-gian-thong-bao">${thoatHtml(thoiGian)}</span>
        </span>
      </button>`;
  }).join("");

  menu.innerHTML = `
    <div class="dau-menu-thong-bao">
      <strong>Thông báo</strong>
      <button type="button" class="nut-van-ban" data-danh-dau-thong-bao>
        Đánh dấu đã đọc tất cả
      </button>
    </div>
    <div class="danh-sach-thong-bao">
      ${danhSachHtml || '<p class="rong-thong-bao">Chưa có thông báo mới.</p>'}
    </div>`;
  capNhatHuyHieuThongBao(nut);
}

document.addEventListener("DOMContentLoaded", () => {
  taiGiaoDien();
  hienThiDauTrang();
});

document.addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;

  const nutAvatar = event.target.closest("#dauTrang .vong-tron-avatar");
  if (nutAvatar) {
    window.location.href = "my-pro5.html";
    return;
  }

  const nutDongThongKe = event.target.closest("[data-dong-thong-ke]");
  if (nutDongThongKe) {
    document.getElementById("nenThongKe")?.classList.remove("dang-mo");
    return;
  }

  if (event.target.classList.contains("nen-mo")) {
    event.target.classList.remove("dang-mo");
  }

  const nutDangXuat = event.target.closest("[data-dang-xuat]");
  if (nutDangXuat) {
    dangXuat();
    return;
  }

  const nutDoiGiaoDien = event.target.closest("[data-doi-giao-dien]");
  if (nutDoiGiaoDien) {
    const giaoDienMoi = document.documentElement.dataset.theme === "dark"
      ? "light"
      : "dark";
    document.documentElement.dataset.theme = giaoDienMoi;
    localStorage.setItem(KHOA_GIAO_DIEN, giaoDienMoi);
    capNhatNutGiaoDien();
    return;
  }

  const nutDanhDauThongBao = event.target.closest("[data-danh-dau-thong-bao]");
  if (nutDanhDauThongBao) {
    const nguoiDung = layNguoiDung();
    if (!nguoiDung) return;
    const dsHoatDong = KhoDuLieu.hoatDong.lay();
    dsHoatDong.forEach(hoatDong => {
      if (
        String(hoatDong.maChuBai) === String(nguoiDung.ma) &&
        String(hoatDong.maNguoiThucHien) !== String(nguoiDung.ma)
      ) {
        hoatDong.daDoc = true;
      }
    });
    KhoDuLieu.hoatDong.luu(dsHoatDong);
    const nutThongBao = document.querySelector("[data-mo-thong-bao]");
    if (nutThongBao) hienThiMenuThongBao(nutThongBao.parentElement, nutThongBao);
    return;
  }

  const mucThongBao = event.target.closest("[data-thong-bao-index]");
  if (mucThongBao) {
    const dsHoatDong = KhoDuLieu.hoatDong.lay();
    const viTri = Number(mucThongBao.dataset.thongBaoIndex);
    const hoatDong = dsHoatDong[viTri];
    if (!hoatDong) return;

    hoatDong.daDoc = true;
    KhoDuLieu.hoatDong.luu(dsHoatDong);
    capNhatHuyHieuThongBao();
    window.location.href = `index.html#bai-viet-${encodeURIComponent(mucThongBao.dataset.maBaiViet)}`;
    return;
  }

  const nutThongBao = event.target.closest("[data-mo-thong-bao]");
  const menuThongBao = document.querySelector(".menu-thong-bao");
  if (nutThongBao) {
    const hopThongBao = nutThongBao.parentElement;
    const dangMo = menuThongBao && hopThongBao.contains(menuThongBao)
      ? menuThongBao.classList.toggle("dang-mo")
      : true;
    hienThiMenuThongBao(hopThongBao, nutThongBao);
    hopThongBao.querySelector(".menu-thong-bao").classList.toggle("dang-mo", dangMo);
    nutThongBao.setAttribute("aria-expanded", String(dangMo));
    return;
  }

  const nutTienIch = event.target.closest("[data-mo-tien-ich]");
  const menu = document.querySelector(".menu-tien-ich");

  if (nutTienIch && menu) {
    const dangMo = menu.classList.toggle("dang-mo");
    nutTienIch.setAttribute("aria-expanded", String(dangMo));
    return;
  }

  if (menu && !menu.contains(event.target)) {
    menu.classList.remove("dang-mo");
    const nut = document.querySelector("[data-mo-tien-ich]");
    if (nut) nut.setAttribute("aria-expanded", "false");
  }
  if (menuThongBao && !menuThongBao.contains(event.target)) {
    menuThongBao.classList.remove("dang-mo");
    const nut = document.querySelector("[data-mo-thong-bao]");
    if (nut) nut.setAttribute("aria-expanded", "false");
  }
});
function moThongKe(){
  if(!yeuCauDangNhap()) return ;
  let nen = document.getElementById("nenThongKe");
  if(!nen){
    nen = document.createElement("div");
    nen.id = "nenThongKe";
    nen.className = "nen-mo";
    nen.innerHTML = `
    <section class="khung-thong-ke">
        <div class="thanh-tren-thong-ke">
          <h2 class="tieu-de-thong-ke">Thống kê hoạt động</h2>
          <div class="boc-chon-ky-thong-ke">
            <button type="button"
                    class="nut-mo-ky-thong-ke"
                    data-mo-ky-thong-ke>
              30 ngày
              <svg viewBox="0 0 24 24">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            <div class="menu-ky-thong-ke" data-menu-ky-thong-ke>
              <button type="button" class="tuy-chon-ky" data-so-ngay="7">
                <span class="tieu-de-tuy-chon-ky">7 ngày</span>
                <span class="dau-tich-ky">&#10003;</span>
              </button>
              <button type="button" class="tuy-chon-ky" data-so-ngay="14">
                <span class="tieu-de-tuy-chon-ky">14 ngày</span>
                <span class="dau-tich-ky">&#10003;</span>
              </button>
              <button type="button" class="tuy-chon-ky da-chon" data-so-ngay="30">
                <span class="tieu-de-tuy-chon-ky">30 ngày</span>
                <span class="dau-tich-ky">&#10003;</span>
              </button>
              <button type="button" class="tuy-chon-ky" data-so-ngay="90">
                <span class="tieu-de-tuy-chon-ky">90 ngày</span>
                <span class="dau-tich-ky">&#10003;</span>
              </button>
            </div>
          </div>
          <button type="button"
                  class="nut-dong-tron"
                  data-dong-thong-ke
                  aria-label="Đóng">&times;</button>
        </div>

        <div class="khung-noi-dung-thong-ke">
          <div class="luoi-tom-tat-thong-ke">
            <article class="the-chi-so">
              <span class="nhan-chi-so">Bài viết</span>
              <strong class="gia-tri-chi-so" id="thongKeBaiViet">0</strong>
            </article>
            <article class="the-chi-so">
              <span class="nhan-chi-so">Lượt thích</span>
              <strong class="gia-tri-chi-so" id="thongKeLuotThich">0</strong>
            </article>
            <article class="the-chi-so">
              <span class="nhan-chi-so">Bình luận</span>
              <strong class="gia-tri-chi-so" id="thongKeBinhLuan">0</strong>
            </article>
            <article class="the-chi-so">
              <span class="nhan-chi-so">Chia sẻ</span>
              <strong class="gia-tri-chi-so" id="thongKeChiaSe">0</strong>
            </article>
          </div>
        </div>
      </section>`;
    document.body.appendChild(nen);
  }
  nen.classList.add("dang-mo");
  const nguoiDung = layNguoiDung();
  const dsBai = KhoDuLieu.baiViet.lay();
  const dsHoatDong = KhoDuLieu.hoatDong.lay();
  const laAdmin = nguoiDung.vaiTro === "admin";
  const baiThongKe = laAdmin
    ? dsBai
    : dsBai.filter(bai => String(bai.maTacGia) === String(nguoiDung.ma));
  const hoatDongThongKe = laAdmin
    ? dsHoatDong
    : dsHoatDong.filter(hoatDong => String(hoatDong.maChuBai) === String(nguoiDung.ma));
  document.getElementById("thongKeBaiViet").textContent = baiThongKe.length;
  document.getElementById("thongKeLuotThich").textContent = hoatDongThongKe.filter(hoatDong => hoatDong.loai === "thich").length;
  document.getElementById("thongKeBinhLuan").textContent = hoatDongThongKe.filter(hoatDong => hoatDong.loai === "binh_luan").length;
  document.getElementById("thongKeChiaSe").textContent = hoatDongThongKe.filter(hoatDong => hoatDong.loai === "chia_se").length;
  
}


function guiLoiMoiKetBan(maNguoiNhan) {
  if (!yeuCauDangNhap()) return;

  const nguoiGui = layNguoiDung();

  if (String(nguoiGui.ma) === String(maNguoiNhan)) {
    alert("Bạn không thể tự gửi lời mời kết bạn.");
    return;
  } 

  const dsKetNoi = KhoDuLieu.ketNoi.lay();

  const daCoKetNoi = dsKetNoi.some(ketNoi =>
    (ketNoi.maNguoiGui === nguoiGui.ma && ketNoi.maNguoiNhan === maNguoiNhan) ||
    (ketNoi.maNguoiGui === maNguoiNhan && ketNoi.maNguoiNhan === nguoiGui.ma)
  );

  if (daCoKetNoi) {
    alert("Đã có lời mời hoặc hai người đã kết bạn.");
    return;
  }

  dsKetNoi.push({
    maNguoiGui: nguoiGui.ma,
    maNguoiNhan,
    trangThai: "cho_xu_ly"
  });

  KhoDuLieu.ketNoi.luu(dsKetNoi);
  alert("Đã gửi lời mời kết bạn.");
}

function xuLyLoiMoiKetBan(maNguoiGui, chapNhan) {
  if (!yeuCauDangNhap()) return;

  const nguoiNhan = layNguoiDung();
  const dsKetNoi = KhoDuLieu.ketNoi.lay();

  const viTri = dsKetNoi.findIndex(ketNoi =>
    String(ketNoi.maNguoiGui) === String(maNguoiGui) &&
    String(ketNoi.maNguoiNhan) === String(nguoiNhan.ma) &&
    ketNoi.trangThai === "cho_xu_ly"
  );

  if (viTri === -1) {
    alert("Không tìm thấy lời mời đang chờ.");
    return;
  }

  if (chapNhan) {
    dsKetNoi[viTri].trangThai = "da_ket_ban";
  } else {
    dsKetNoi.splice(viTri, 1);
  }

  KhoDuLieu.ketNoi.luu(dsKetNoi);
  alert(chapNhan ? "Đã chấp nhận lời mời." : "Đã từ chối lời mời.");
}

function huyLoiMoiKetBan(maNguoiNhan) {
  if (!yeuCauDangNhap()) return;

  const nguoiGui = layNguoiDung();
  const dsKetNoi = KhoDuLieu.ketNoi.lay();
  const viTri = dsKetNoi.findIndex(ketNoi =>
    String(ketNoi.maNguoiGui) === String(nguoiGui.ma) &&
    String(ketNoi.maNguoiNhan) === String(maNguoiNhan) &&
    ketNoi.trangThai === "cho_xu_ly"
  );

  if (viTri === -1) {
    alert("Không tìm thấy lời mời đã gửi đang chờ.");
    return;
  }

  dsKetNoi.splice(viTri, 1);
  KhoDuLieu.ketNoi.luu(dsKetNoi);
  alert("Đã hủy lời mời kết bạn.");
}

function huyKetBan(maBanBe) {
  if (!yeuCauDangNhap()) return;
  if (!window.confirm("Bạn có chắc muốn hủy kết bạn với người này không?")) return;

  const nguoiDung = layNguoiDung();
  const dsKetNoi = KhoDuLieu.ketNoi.lay();
  const viTri = dsKetNoi.findIndex(ketNoi =>
    ketNoi.trangThai === "da_ket_ban" &&
    (
      (String(ketNoi.maNguoiGui) === String(nguoiDung.ma)
        && String(ketNoi.maNguoiNhan) === String(maBanBe)) ||
      (String(ketNoi.maNguoiGui) === String(maBanBe)
        && String(ketNoi.maNguoiNhan) === String(nguoiDung.ma))
    )
  );

  if (viTri === -1) {
    alert("Không tìm thấy kết nối bạn bè.");
    return;
  }

  dsKetNoi.splice(viTri, 1);
  KhoDuLieu.ketNoi.luu(dsKetNoi);
  alert("Đã hủy kết bạn.");
}

document.addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;

  const nut = event.target.closest(".nut-ket-ban-noi");
  if (!nut) return;

  guiLoiMoiKetBan(nut.dataset.maNguoiNhan);
});

function dangXuat(){
    KhoDuLieu.nguoiDung.dat(null);
    window.location.href = "login.html?tab=dang-nhap";
}