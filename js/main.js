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

  capNhatNutGiaoDien();
}

document.addEventListener("DOMContentLoaded", () => {
  taiGiaoDien();
  hienThiDauTrang();
});

document.addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;
  const nutAvatar = event.target.closest("#dauTrang .vong-tron-avatar");
  if(nutAvatar){
    window.location.href = "my-pro5.html"
    return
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
});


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