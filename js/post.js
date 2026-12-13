/* Bảng tin, đăng bài & tương tác (thả tim, bình luận, đăng lại, chia sẻ) */
const trangThaiBangTin = {
  cheDo: "tat_ca",        // tat_ca | huu_ich | da_luu | trang_ca_nhan
  tabCaNhan: "bai_viet",  // bai_viet | dang_lai
  nguoiDungHoSo: null,    // dùng cho my-profile.html
  tuKhoa: ""
};
const binhLuanDangMo = new Set();

const HUY_HIEU_PHAM_VI = {
  "Công khai": ["cong-khai", "&#127760;"],
  "Bạn bè": ["ban-be", "&#128101;"],
  "Chỉ mình tôi": ["rieng-tu", "&#128274;"]
};

const BIEU_TUONG = {
  tim: '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>',
  binhLuan: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  dangLai: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  chiaSe: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>'
};

const diemHuuIch = bai => (bai.luotThich || 0) + (bai.luotDangLai || 0);
function ghiNhanHoatDong(loai, bai) {
  const nguoiDung = layNguoiDung();
  if (!nguoiDung) return;
  const dsHoatDong = KhoDuLieu.hoatDong.lay();
  dsHoatDong.push({
    loai,
    maBaiViet: bai.ma,
    maChuBai: bai.maTacGia,
    maNguoiThucHien: nguoiDung.ma,
    thoiDiem: Date.now(),
    daDoc: false
  });
  KhoDuLieu.hoatDong.luu(dsHoatDong);
}
/* Lọc & hiển thị bảng tin */
function locBaiViet() {
  const { cheDo, tabCaNhan, nguoiDungHoSo, tuKhoa } = trangThaiBangTin;
  const tu = tuKhoa.trim().toLowerCase();

  const ketQua = KhoDuLieu.baiViet.lay().filter(bai => {
    if (bai.trangThai === "da_xoa") return false;
    if (!coTheXemMuc(bai)) return false;
    if (cheDo === "trang_ca_nhan") {
      const cuaHoSo = laCuaNguoiDung(bai, nguoiDungHoSo);
      return tabCaNhan === "bai_viet" ? cuaHoSo : bai.daDangLai && !cuaHoSo;
    }
    if (cheDo === "huu_ich" && diemHuuIch(bai) < 15) return false;
    if (cheDo === "da_luu" && !bai.daLuu) return false;
    return !tu || [bai.tieuDe, bai.noiDung, bai.chuDe].some(t => t.toLowerCase().includes(tu));
  });

  return ketQua.sort(cheDo === "huu_ich" ? (a, b) => diemHuuIch(b) - diemHuuIch(a) : (a, b) => b.ma - a.ma);
}

const nutTuongTac = (ham, ma, tieuDe, bieuTuong, soLuong, lop = "") => `
  <button type="button" class="nut-tuong-tac ${lop}" onclick="${ham}(${ma})" title="${tieuDe}">
    <svg viewBox="0 0 24 24">${bieuTuong}</svg><span>${soLuong}</span>
  </button>`;

function htmlBaiViet(bai, nguoiDung) {
  const [lopHuyHieu, bieuTuongPhamVi] = HUY_HIEU_PHAM_VI[bai.phamVi] || HUY_HIEU_PHAM_VI["Chỉ mình tôi"];
  const coQuyenSua = nguoiDung && (laCuaNguoiDung(bai, nguoiDung) || nguoiDung.vaiTro === "admin");

  return `
    <article class="the-bai-viet" id="bai-viet-${bai.ma}">
      <div class="dau-bai-viet">
        <div class="hop-tac-gia">
          <div class="anh-dai-dien">${chuCaiDau(bai.tacGia)}</div>
          <div>
            ${taoTheNoiNguoiDung(bai.tacGia)}
            <div class="thong-tin-phu-bai-viet">
              <span>${bai.thoiGian}</span><span>&bull;</span>
              <span class="huy-hieu huy-hieu-${lopHuyHieu}" title="${bai.phamVi}">${bieuTuongPhamVi}</span>
            </div>
          </div>
        </div>

        <div class="nhom-hanh-dong">
          ${coQuyenSua ? `
            <select class="nut nut-nho nut-vien" onchange="capNhatPhamViBaiViet(${bai.ma}, this.value)">
              ${PHAM_VI.map(pv => `<option value="${pv}" ${bai.phamVi === pv ? "selected" : ""}>${pv}</option>`).join("")}
            </select>
            <button type="button" class="nut nut-nho nut-nguy-hiem" onclick="xoaBaiViet(${bai.ma})" title="Xóa bài">&#128465;</button>` : ""}
          <button type="button" class="nut-ba-cham" onclick="batTatMenuBaiViet(${bai.ma})" title="Tùy chọn">&#8943;</button>
          <div id="menu-tuy-chon-${bai.ma}" class="menu-tuy-chon-bai-viet an">
            <ul>
              <li onclick="luuHoacBoLuuBaiViet(${bai.ma})"><span>${bai.daLuu ? "Bỏ lưu" : "Lưu"}</span><span>&#128278;</span></li>
              <li class="nguy-hiem" onclick="baoCaoBaiViet(${bai.ma})"><span>Báo cáo</span><span>&#9888;</span></li>
            </ul>
          </div>
        </div>
      </div>

      <h2 class="tieu-de-bai-viet">${thoatHtml(bai.tieuDe)}</h2>
      <p class="noi-dung-bai-viet">${thoatHtml(bai.noiDung)}</p>
      ${bai.hinhAnh ? `<img src="${bai.hinhAnh}" class="anh-dinh-kem-bai-viet" alt="Ảnh đính kèm" />` : ""}
      ${bai.tenTaiLieu ? `
        <div class="tep-dinh-kem-bai-viet">
          <span><strong>&#128196; Tài liệu:</strong> ${thoatHtml(bai.tenTaiLieu)}</span>
          <button type="button" class="nut nut-nho nut-vien" onclick="moTaiLieuBaiViet(${bai.ma})">Mở xem</button>
        </div>` : ""}

      <div class="thanh-tuong-tac-bai-viet">
        ${nutTuongTac("thaTimBaiViet", bai.ma, "Thả tim", BIEU_TUONG.tim, bai.luotThich || 0, bai.daThich ? "da-thich" : "")}
        ${nutTuongTac("batTatKhungBinhLuan", bai.ma, "Bình luận", BIEU_TUONG.binhLuan, bai.binhLuan.length)}
        ${nutTuongTac("dangLaiBaiViet", bai.ma, "Đăng lại", BIEU_TUONG.dangLai, bai.luotDangLai || 0, bai.daDangLai ? "da-dang-lai" : "")}
        ${nutTuongTac("chiaSeBaiViet", bai.ma, "Chia sẻ", BIEU_TUONG.chiaSe, bai.luotChiaSe || 0)}
      </div>

      <div class="khu-vuc-binh-luan ${binhLuanDangMo.has(bai.ma) ? "" : "an"}">
        ${bai.binhLuan.map(bl => `<div class="muc-binh-luan"><strong>${thoatHtml(bl.tacGia)}:</strong> ${thoatHtml(bl.noiDung)}</div>`).join("")}
        <form class="hang-bieu-mau" onsubmit="guiBinhLuan(event, ${bai.ma})">
          <input type="text" id="oNhapBinhLuan-${bai.ma}" class="o-nhap-lieu" placeholder="Viết bình luận..." />
          <button type="submit" class="nut nut-chinh nut-nho">Gửi</button>
        </form>
      </div>
    </article>`;
}

function hienThiBangTin() {
  const khung = document.getElementById("danhSachBaiViet");
  if (!khung) return;

  const nguoiDung = layNguoiDung();
  document.getElementById("theTaoBaiViet")?.classList.toggle("an", !nguoiDung);

  const danhSach = locBaiViet();
  const chuaCoBaiNao = KhoDuLieu.baiViet.lay().length === 0;
  const dangXemBangTinChinh =
    trangThaiBangTin.cheDo === "tat_ca" &&
    !trangThaiBangTin.tuKhoa.trim();
  const laTabDangLai = trangThaiBangTin.cheDo === "trang_ca_nhan" && trangThaiBangTin.tabCaNhan === "dang_lai";
  const noiDungRong = laTabDangLai
    ? `<div class="the-noi-dung chu-giua chu-mo">Chưa đăng lại bài viết nào.</div>`
    : chuaCoBaiNao && dangXemBangTinChinh
      ? `<section class="the-noi-dung trang-thai-rong chu-giua" aria-live="polite">
          <div class="bieu-tuong-trang-thai-rong" aria-hidden="true">&#128161;</div>
          <h2>Chưa có bài thảo luận nào</h2>
          <p>Hãy là người đầu tiên chia sẻ điều thú vị với cộng đồng nhé!</p>
        </section>`
      : `<div class="the-noi-dung chu-giua chu-mo">Không có bài thảo luận nào phù hợp.</div>`;

  khung.innerHTML = danhSach.length
    ? danhSach.map(bai => htmlBaiViet(bai, nguoiDung)).join("")
    : noiDungRong;
}

/* Tương tác với bài viết */
function suaBai(ma, hamSua) {
  if (!yeuCauDangNhap()) return;
  const ds = KhoDuLieu.baiViet.lay();
  const bai = ds.find(b => b.ma === ma);
  if (!bai) return;
  hamSua(bai);
  KhoDuLieu.baiViet.luu(ds);
  hienThiBangTin();
}

const capNhatPhamViBaiViet = (ma, phamVi) => suaBai(ma, b => { b.phamVi = phamVi; });
const luuHoacBoLuuBaiViet = ma => suaBai(ma, b => { b.daLuu = !b.daLuu; });
const thaTimBaiViet = ma => suaBai(ma, b => {
  b.daThich = !b.daThich;
  if (b.daThich) {
  ghiNhanHoatDong("thich", b);
  }
  b.luotThich = (b.luotThich || 0) + (b.daThich ? 1 : -1);
});
const dangLaiBaiViet = ma => suaBai(ma, b => {
  b.daDangLai = !b.daDangLai;
  if (b.daDangLai) {
  ghiNhanHoatDong("dang_lai", b);
}
  b.luotDangLai = (b.luotDangLai || 0) + (b.daDangLai ? 1 : -1);
});

function chiaSeBaiViet(ma) {
  let tieuDe;
  suaBai(ma, b => {
    b.luotChiaSe = (b.luotChiaSe || 0) + 1;
    tieuDe = b.tieuDe;
    ghiNhanHoatDong("chia_se", b);
  });
  if (tieuDe) alert(`Đã sao chép liên kết chia sẻ bài viết "${tieuDe}"!`);
}

function xoaBaiViet(ma) {
  if (!yeuCauDangNhap()) return;
  KhoDuLieu.baiViet.luu(KhoDuLieu.baiViet.lay().filter(b => b.ma !== ma));
  hienThiBangTin();
}

function moTaiLieuBaiViet(ma) {
  alert("Mở tài liệu: " + KhoDuLieu.baiViet.lay().find(b => b.ma === ma)?.tenTaiLieu);
}

function batTatKhungBinhLuan(ma) {
  if (!yeuCauDangNhap()) return;
  if (!binhLuanDangMo.delete(ma)) binhLuanDangMo.add(ma);
  hienThiBangTin();
  document.getElementById(`oNhapBinhLuan-${ma}`)?.focus();
}

function guiBinhLuan(event, ma) {
  event.preventDefault();
  const noiDung = document.getElementById(`oNhapBinhLuan-${ma}`).value.trim();
  if (!noiDung) {
    alert("Vui lòng nhập nội dung bình luận.");
    return;
  }
  binhLuanDangMo.add(ma);
  suaBai(ma, b => {
    b.binhLuan.push({ ma: Date.now(), tacGia: layNguoiDung().hoTen, noiDung });
    ghiNhanHoatDong("binh_luan", b);
  });
}

function baoCaoBaiViet(ma) {
  if (!yeuCauDangNhap()) return;
  const lyDo = prompt("Nhập lý do báo cáo bài thảo luận này:", "Nội dung không phù hợp");
  if (!lyDo) return;
  const bai = KhoDuLieu.baiViet.lay().find(b => b.ma === ma);
  const ds = KhoDuLieu.baoCao.lay();
  ds.unshift({
    ma: Date.now(), loaiMucTieu: "Bài thảo luận", maMucTieu: ma,
    tieuDe: bai ? bai.tieuDe : "Bài viết #" + ma, tacGia: bai ? bai.tacGia : "Thành viên",
    lyDo, nguoiBaoCao: layNguoiDung().hoTen, mucUuTien: "Cao", trangThai: "cho_xu_ly"
  });
  KhoDuLieu.baoCao.luu(ds);
  alert("Đã gửi báo cáo tới Người kiểm duyệt!");
}

function locBangTinTheoCheDo(cheDo) {
  if (cheDo === "da_luu" && !yeuCauDangNhap()) return;
  trangThaiBangTin.cheDo = cheDo;
  hienThiBangTin();
}

/*  Menu ba chấm của bài viết */
function dongMenuBaiViet() {
  document.querySelectorAll(".menu-tuy-chon-bai-viet").forEach(menu => menu.classList.add("an"));
}

function batTatMenuBaiViet(ma) {
  const menu = document.getElementById(`menu-tuy-chon-${ma}`);
  const seMo = menu.classList.contains("an");
  dongMenuBaiViet();
  menu.classList.toggle("an", !seMo);
}

/* Đăng bài mới */
const baiMoi = { phamVi: "Công khai", anh: "", tenTep: "" };

function moHopThoaiDangBai() {
  if (!yeuCauDangNhap()) return;
  document.getElementById("nenDangBai").classList.add("dang-mo");
  document.getElementById("oNhapNoiDungBai").focus();
}

const dongHopThoaiDangBai = () => document.getElementById("nenDangBai").classList.remove("dang-mo");

function batTatMenuDoiTuong() {
  document.getElementById("menuChonDoiTuong").classList.toggle("an");
}

function chonDoiTuongBaiViet(phamVi) {
  baiMoi.phamVi = phamVi;
  document.getElementById("nutChonDoiTuong").textContent = phamVi;
}

function veXemTruocTep() {
  const { anh, tenTep } = baiMoi;
  document.getElementById("khungXemTruocTep").classList.toggle("an", !anh && !tenTep);
  document.getElementById("hopXemTruocAnh").classList.toggle("an", !anh);
  document.getElementById("hopXemTruocTaiLieu").classList.toggle("an", !tenTep);
  document.getElementById("anhXemTruoc").src = anh;
  document.getElementById("tenTepXemTruoc").textContent = tenTep;
}

/* Mỗi bài chỉ đính kèm một ảnh hoặc một tài liệu */
function xuLyTaiTepDinhKem(event, loai) {
  const tep = event.target.files[0];
  event.target.value = "";
  if (!tep) return;
  baiMoi.anh = "";
  baiMoi.tenTep = loai === "tep" ? tep.name : "";
  veXemTruocTep();
  if (loai === "anh") {
    const boDoc = new FileReader();
    boDoc.onload = e => { baiMoi.anh = e.target.result; veXemTruocTep(); };
    boDoc.readAsDataURL(tep);
  }
}

function xoaTepDinhKem() {
  baiMoi.anh = baiMoi.tenTep = "";
  veXemTruocTep();
}

function xuLyGuiBaiVietMoi(event) {
  event.preventDefault();
  if (!yeuCauDangNhap()) return;
  const noiDung = event.target.oNhapNoiDungBai.value.trim();
  if (!noiDung) {
    alert("Vui lòng nhập nội dung bài viết.");
    return;
  }
  const nguoiDung = layNguoiDung();
  const ds = KhoDuLieu.baiViet.lay();
  const thoiDiemTao = Date.now();

  ds.unshift({
    ...BAI_NEN, huuIch: false, ma: thoiDiemTao, maTacGia: nguoiDung.ma, tacGia: nguoiDung.hoTen,
    thoiGian: "Vừa xong", ngayTao:thoiDiemTao, tieuDe: "Bài viết mới", noiDung,
    chuDe: "Khác", phamVi: baiMoi.phamVi, luotThich: 0, luotDangLai: 0, luotChiaSe: 0,
    tenTaiLieu: baiMoi.tenTep, hinhAnh: baiMoi.anh, binhLuan: []
  });
  KhoDuLieu.baiViet.luu(ds);

  event.target.reset();
  xoaTepDinhKem();
  chonDoiTuongBaiViet("Công khai");
  dongHopThoaiDangBai();
  hienThiBangTin();
}

document.addEventListener("click", e => {
  if (!e.target.closest(".nut-ba-cham")) dongMenuBaiViet();
  if (!e.target.closest("#nutChonDoiTuong")) document.getElementById("menuChonDoiTuong")?.classList.add("an");
});

document.addEventListener("DOMContentLoaded", () => {
  const oTimKiem = document.getElementById("oTimKiemDauTrang");
  if (oTimKiem) {
    trangThaiBangTin.tuKhoa = oTimKiem.value = new URLSearchParams(location.search).get("tuKhoa") || "";
    oTimKiem.oninput = e => { trangThaiBangTin.tuKhoa = e.target.value; hienThiBangTin(); };
  }
  hienThiBangTin();
  const maBaiVietTuUrl = decodeURIComponent(location.hash.slice(1));
  if (maBaiVietTuUrl.startsWith("bai-viet-")) {
    document.getElementById(maBaiVietTuUrl)?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
});
