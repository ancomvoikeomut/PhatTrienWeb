const trangThaiBangTin = {
  cheDo: "tat_ca",
  tabCaNhan: "bai_viet",
  nguoiDungHoSo: null,
  tuKhoa: ""
};

const binhLuanDangMo = new Set();
const baiMoiTam = { anh: "", tenTep: "" };

const QUYEN_SANG_NHAN = {
  cong_khai: "Công khai",
  ban_be: "Bạn bè",
  rieng_tu: "Chỉ mình tôi"
};

const BIEU_TUONG_PHAM_VI = {
  "Công khai": "🌐 Công khai",
  "Bạn bè": "👥 Bạn bè",
  "Chỉ mình tôi": "🔒 Chỉ mình tôi"
};

const diemHuuIch = (bai) => (bai.luotThich || 0) + (bai.luotDangLai || 0);

function locBaiViet() {
  const { cheDo, tabCaNhan, nguoiDungHoSo, tuKhoa } = trangThaiBangTin;
  const tu = tuKhoa.trim().toLowerCase();

  const ketQua = KhoDuLieu.baiViet.lay().filter((bai) => {
    if (!coTheXemMuc(bai)) return false;
    if (cheDo === "trang_ca_nhan") {
      const cuaHoSo = laCuaNguoiDung(bai, nguoiDungHoSo);
      return tabCaNhan === "bai_viet" ? cuaHoSo : Boolean(bai.daDangLai) && !cuaHoSo;
    }
    if (cheDo === "huu_ich" && diemHuuIch(bai) < 15) return false;
    if (cheDo === "da_luu" && !bai.daLuu) return false;
    if (!tu) return true;
    return [bai.tieuDe, bai.noiDung, bai.chuDe, bai.tacGia, bai.tenTaiLieu]
      .filter(Boolean)
      .some((t) => t.toLowerCase().includes(tu));
  });

  return ketQua.sort(
    cheDo === "huu_ich" ? (a, b) => diemHuuIch(b) - diemHuuIch(a) : (a, b) => b.ma - a.ma
  );
}

function taoHtmlBaiViet(bai, nguoiDung) {
  const coQuyenSua = Boolean(nguoiDung && (laCuaNguoiDung(bai, nguoiDung) || nguoiDung.vaiTro === "admin"));
  const dangMoBL = binhLuanDangMo.has(bai.ma);

  const chonQuyenHtml = coQuyenSua
    ? `<select class="chon-quyen-rieng-tu" onchange="capNhatPhamViBaiViet(${bai.ma}, this.value)">
        ${PHAM_VI.map((pv) => `<option value="${pv}" ${bai.phamVi === pv ? "selected" : ""}>${pv}</option>`).join("")}
      </select>
      <button type="button" class="nut nut-nguy-hiem nut-nho nut-xoa-bai" onclick="xoaBaiViet(${bai.ma})">Xóa</button>`
    : "";

  const anhHtml = bai.hinhAnh
    ? `<img class="anh-bai-viet" src="${bai.hinhAnh}" alt="Ảnh đính kèm bài viết" />`
    : "";

  const taiLieuHtml = bai.tenTaiLieu
    ? `<div class="khung-tai-lieu-bai-viet">
        <div class="thong-tin-tai-lieu-bai">
          <strong>📄 ${thoatHtml(bai.tenTaiLieu)}</strong>
          <span>Tài liệu học tập đính kèm</span>
        </div>
        <button type="button" class="nut nut-phu nut-nho" onclick="moTaiLieuBaiViet(${bai.ma})">Mở tệp</button>
      </div>`
    : "";

  const dsBinhLuanHtml = (bai.binhLuan || [])
    .map(
      (bl) => `
      <div class="muc-binh-luan">
        <div class="anh-dai-dien anh-dai-dien-nho">${thoatHtml(chuCaiDau(bl.tacGia))}</div>
        <div class="bong-bong-binh-luan">
          <strong>${thoatHtml(bl.tacGia)}</strong>
          <div class="noi-dung-binh-luan">${thoatHtml(bl.noiDung)}</div>
        </div>
      </div>`
    )
    .join("");

  return `
    <article id="bai-viet-${bai.ma}" class="the-khung the-bai-viet">
      <div class="dau-bai-viet">
        <div class="tac-gia-bai-viet">
          <div class="anh-dai-dien">${thoatHtml(chuCaiDau(bai.tacGia))}</div>
          <div class="thong-tin-tac-gia">
            ${taoHtmlTheNoiNguoiDung(bai.tacGia)}
            <div class="dong-phu-bai-viet">
              <span>${thoatHtml(bai.thoiGian)}</span>
              <span>•</span>
              <span>${BIEU_TUONG_PHAM_VI[bai.phamVi] || thoatHtml(bai.phamVi)}</span>
            </div>
          </div>
        </div>

        <div class="hanh-dong-dau-bai">
          ${chonQuyenHtml}
          <button type="button" class="nut-ba-cham" onclick="batTatMenuBaiViet(${bai.ma})">&#8943;</button>
          <div id="menu-tuy-chon-${bai.ma}" class="menu-tuy-chon-bai-viet">
            <button type="button" class="nut-menu-bai-viet" onclick="luuHoacBoLuuBaiViet(${bai.ma})">
              ${bai.daLuu ? "🔖 Bỏ lưu bài viết" : "🔖 Lưu bài viết"}
            </button>
            <button type="button" class="nut-menu-bai-viet" onclick="baoCaoBaiViet(${bai.ma})">
              🚩 Báo cáo vi phạm
            </button>
          </div>
        </div>
      </div>

      ${bai.tieuDe ? `<h3 class="tieu-de-bai-viet">${thoatHtml(bai.tieuDe)}</h3>` : ""}
      <div class="noi-dung-bai-viet">${thoatHtml(bai.noiDung)}</div>
      ${anhHtml}
      ${taiLieuHtml}

      <div class="thanh-tuong-tac">
        <button type="button" class="nut-tuong-tac ${bai.daThich ? "da-thich" : ""}" onclick="thaTimBaiViet(${bai.ma})">
          <img src="${bai.daThich ? "images/tim-do.png" : "images/tim.png"}" alt="Thích" />
          <span>${bai.luotThich || 0}</span>
        </button>

        <button type="button" class="nut-tuong-tac" onclick="batTatKhungBinhLuan(${bai.ma})">
          <img src="images/binh-luan.png" alt="Bình luận" />
          <span>${(bai.binhLuan || []).length}</span>
        </button>

        <button type="button" class="nut-tuong-tac ${bai.daDangLai ? "da-dang-lai" : ""}" onclick="dangLaiBaiViet(${bai.ma})">
          <img src="${bai.daDangLai ? "images/dang-lai-xanh.png" : "images/dang-lai.png"}" alt="Đăng lại" />
          <span>${bai.luotDangLai || 0}</span>
        </button>

        <button type="button" class="nut-tuong-tac" onclick="chiaSeBaiViet(${bai.ma})">
          <img src="images/chia-se.png" alt="Chia sẻ" />
          <span>${bai.luotChiaSe || 0}</span>
        </button>
      </div>

      <div class="hop-chua-binh-luan ${dangMoBL ? "dang-mo" : ""}">
        ${dsBinhLuanHtml}
        <form class="bieu-mau-binh-luan" onsubmit="return guiBinhLuan(${bai.ma})">
          <input type="text" id="oNhapBinhLuan-${bai.ma}" class="o-nhap-binh-luan" placeholder="Viết bình luận học tập..." />
          <button type="submit" class="nut nut-chinh nut-nho">Gửi</button>
        </form>
      </div>
    </article>
  `;
}

function hienThiBangTin() {
  const khung = document.getElementById("danhSachBaiViet");
  if (!khung) return;

  const nguoiDung = layNguoiDung();
  document.getElementById("theTaoBaiViet")?.classList.toggle("an", !nguoiDung);

  const danhSach = locBaiViet();
  if (!danhSach.length) {
    const laTabDangLai = trangThaiBangTin.cheDo === "trang_ca_nhan" && trangThaiBangTin.tabCaNhan === "dang_lai";
    khung.innerHTML = `
      <div class="the-khung the-trong">
        <h3>${laTabDangLai ? "Chưa đăng lại bài viết nào" : "Chưa có bài thảo luận phù hợp"}</h3>
        <p>Hãy thử đổi bộ lọc hoặc chia sẻ kiến thức mới với cộng đồng Edu.</p>
      </div>`;
    return;
  }

  khung.innerHTML = danhSach.map((bai) => taoHtmlBaiViet(bai, nguoiDung)).join("");
}

function suaBai(ma, hamSua) {
  if (!yeuCauDangNhap()) return;
  const ds = KhoDuLieu.baiViet.lay();
  const bai = ds.find((b) => b.ma === ma);
  if (!bai) return;
  hamSua(bai);
  KhoDuLieu.baiViet.luu(ds);
  hienThiBangTin();
}

function ghiNhanHoatDong(loai, bai) {
  const nguoiDung = layNguoiDung();
  if (!nguoiDung || !KhoDuLieu.hoatDong) return;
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

const capNhatPhamViBaiViet = (ma, phamVi) => suaBai(ma, (b) => { b.phamVi = phamVi; });
const luuHoacBoLuuBaiViet = (ma) => suaBai(ma, (b) => { b.daLuu = !b.daLuu; });
const thaTimBaiViet = (ma) =>
  suaBai(ma, (b) => {
    b.daThich = !b.daThich;
    b.luotThich = Math.max(0, (b.luotThich || 0) + (b.daThich ? 1 : -1));
    if (b.daThich) ghiNhanHoatDong("thich", b);
  });
const dangLaiBaiViet = (ma) =>
  suaBai(ma, (b) => {
    b.daDangLai = !b.daDangLai;
    b.luotDangLai = Math.max(0, (b.luotDangLai || 0) + (b.daDangLai ? 1 : -1));
    if (b.daDangLai) ghiNhanHoatDong("dang_lai", b);
  });

function chiaSeBaiViet(ma) {
  let tieuDe = "";
  suaBai(ma, (b) => {
    b.luotChiaSe = (b.luotChiaSe || 0) + 1;
    tieuDe = b.tieuDe || "Bài thảo luận Edu";
    ghiNhanHoatDong("chia_se", b);
  });
  if (tieuDe) alert(`Đã sao chép liên kết chia sẻ "${tieuDe}"!`);
}

function xoaBaiViet(ma) {
  if (!yeuCauDangNhap()) return;
  KhoDuLieu.baiViet.luu(KhoDuLieu.baiViet.lay().filter((b) => b.ma !== ma));
  hienThiBangTin();
}

function moTaiLieuBaiViet(ma) {
  const bai = KhoDuLieu.baiViet.lay().find((b) => b.ma === ma);
  if (bai?.tenTaiLieu) alert(`Đang mở tài liệu: ${bai.tenTaiLieu}`);
}

function batTatKhungBinhLuan(ma) {
  if (!yeuCauDangNhap()) return;
  if (!binhLuanDangMo.delete(ma)) binhLuanDangMo.add(ma);
  hienThiBangTin();
  document.getElementById(`oNhapBinhLuan-${ma}`)?.focus();
}

function guiBinhLuan(ma) {
  if (!yeuCauDangNhap()) return false;
  const oNhap = document.getElementById(`oNhapBinhLuan-${ma}`);
  const noiDung = (oNhap?.value || "").trim();
  if (!noiDung) return false;
  binhLuanDangMo.add(ma);
  suaBai(ma, (b) => {
    b.binhLuan = b.binhLuan || [];
    b.binhLuan.push({ ma: Date.now(), tacGia: layNguoiDung().hoTen, noiDung });
  });
  return false;
}

function baoCaoBaiViet(ma) {
  if (!yeuCauDangNhap()) return;
  const lyDo = prompt("Nhập lý do báo cáo bài thảo luận này:", "Nội dung không phù hợp");
  if (!lyDo) return;
  const bai = KhoDuLieu.baiViet.lay().find((b) => b.ma === ma);
  const ds = KhoDuLieu.baoCao.lay();
  ds.unshift({
    ma: Date.now(),
    loaiMucTieu: "Bài thảo luận",
    maMucTieu: ma,
    tieuDe: bai ? bai.tieuDe || bai.noiDung.slice(0, 50) : `Bài viết #${ma}`,
    tacGia: bai ? bai.tacGia : "Thành viên",
    lyDo,
    nguoiBaoCao: layNguoiDung().hoTen,
    mucUuTien: "Cao",
    trangThai: "cho_xu_ly"
  });
  KhoDuLieu.baoCao.luu(ds);
  alert("Đã gửi báo cáo tới Quản trị viên kiểm duyệt!");
}

function chonBoLocBangTin(cheDo) {
  if (cheDo === "da_luu" && !yeuCauDangNhap()) return;
  trangThaiBangTin.cheDo = cheDo;
  document.getElementById("mucTrangChu")?.classList.toggle("dang-chon", cheDo === "tat_ca");
  document.getElementById("mucHuuIch")?.classList.toggle("dang-chon", cheDo === "huu_ich");
  document.getElementById("mucDaLuu")?.classList.toggle("dang-chon", cheDo === "da_luu");
  hienThiBangTin();
}

function batTatMenuBaiViet(ma) {
  const menu = document.getElementById(`menu-tuy-chon-${ma}`);
  if (!menu) return;
  const seMo = !menu.classList.contains("dang-mo");
  document.querySelectorAll(".menu-tuy-chon-bai-viet").forEach((m) => m.classList.remove("dang-mo"));
  if (seMo) menu.classList.add("dang-mo");
}

function moHopThoaiDangBai() {
  if (!yeuCauDangNhap()) return;
  const nguoiDung = layNguoiDung();
  const tenTacGia = document.getElementById("tenTacGiaDangBai");
  if (tenTacGia) tenTacGia.textContent = nguoiDung.hoTen;
  document.getElementById("nenDangBai")?.classList.add("dang-mo");
  document.getElementById("oNhapNoiDungBai")?.focus();
}

function xuLyChonAnhBaiViet() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.onchange = () => {
    const tep = input.files?.[0];
    if (!tep) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      baiMoiTam.anh = e.target.result;
      const img = document.getElementById("anhXemTruoc");
      if (img) img.src = baiMoiTam.anh;
      document.getElementById("hopXemTruocAnh")?.classList.remove("an");
    };
    reader.readAsDataURL(tep);
  };
  input.click();
}

function xoaAnhDinhKem() {
  baiMoiTam.anh = "";
  const img = document.getElementById("anhXemTruoc");
  if (img) img.src = "";
  document.getElementById("hopXemTruocAnh")?.classList.add("an");
}

function xuLyChonTepDinhKem() {
  const input = document.getElementById("chonTepDinhKem");
  const tep = input?.files?.[0];
  if (!tep) return;
  baiMoiTam.tenTep = tep.name;
  const tenEl = document.getElementById("tenTepDinhKem");
  if (tenEl) tenEl.textContent = `📄 ${tep.name}`;
  document.getElementById("theTepDinhKem")?.classList.remove("an");
}

function xoaTepDinhKem() {
  baiMoiTam.tenTep = "";
  const input = document.getElementById("chonTepDinhKem");
  if (input) input.value = "";
  document.getElementById("theTepDinhKem")?.classList.add("an");
}

function xuLyGuiBaiVietMoi() {
  if (!yeuCauDangNhap()) return false;
  const oNoiDung = document.getElementById("oNhapNoiDungBai");
  const noiDung = (oNoiDung?.value || "").trim();
  if (!noiDung && !baiMoiTam.anh && !baiMoiTam.tenTep) {
    alert("Vui lòng nhập nội dung hoặc đính kèm ảnh/tài liệu trước khi đăng.");
    return false;
  }

  const nguoiDung = layNguoiDung();
  const maQuyen = document.getElementById("chonQuyenDangBai")?.value || "cong_khai";
  const ds = KhoDuLieu.baiViet.lay();

  ds.unshift({
    ...BAI_NEN,
    huuIch: false,
    ma: Date.now(),
    maTacGia: nguoiDung.ma,
    tacGia: nguoiDung.hoTen,
    thoiGian: "Vừa xong",
    tieuDe: "",
    noiDung,
    chuDe: "Thảo luận",
    phamVi: QUYEN_SANG_NHAN[maQuyen] || "Công khai",
    luotThich: 0,
    luotDangLai: 0,
    luotChiaSe: 0,
    tenTaiLieu: baiMoiTam.tenTep,
    hinhAnh: baiMoiTam.anh,
    binhLuan: []
  });

  KhoDuLieu.baiViet.luu(ds);
  if (oNoiDung) oNoiDung.value = "";
  xoaAnhDinhKem();
  xoaTepDinhKem();
  dongHopThoai("nenDangBai");
  hienThiBangTin();
  return false;
}

function xuLyTimKiemTrucTiep() {
  const oTimKiem = document.getElementById("oTimKiemDauTrang");
  trangThaiBangTin.tuKhoa = oTimKiem?.value || "";
  hienThiBangTin();
}

document.addEventListener("click", (e) => {
  if (!e.target.closest(".hanh-dong-dau-bai")) {
    document.querySelectorAll(".menu-tuy-chon-bai-viet").forEach((m) => m.classList.remove("dang-mo"));
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const oTimKiem = document.getElementById("oTimKiemDauTrang");
  const tuKhoaUrl = new URLSearchParams(location.search).get("tuKhoa") || "";
  if (oTimKiem && tuKhoaUrl) oTimKiem.value = tuKhoaUrl;
  trangThaiBangTin.tuKhoa = tuKhoaUrl;
  hienThiBangTin();
}); function guiDuyetLaiBaiViet(ma) {
  if (!yeuCauDangNhap()) return;
  const dsBai = KhoDuLieu.baiViet.lay();
  const bai = dsBai.find((b) => b.ma === ma);
  if (!bai) return;

  const noiDungMoi = prompt("Chỉnh sửa nội dung bài viết trước khi gửi duyệt lại:", bai.noiDung);
  if (!noiDungMoi || !noiDungMoi.trim()) return;

  bai.noiDung = noiDungMoi.trim();
  bai.trangThai = "cho_duyet_lai";
  bai.ghiChuKiemDuyet = "";
  KhoDuLieu.baiViet.luu(dsBai);

  const dsBaoCao = KhoDuLieu.baoCao.lay();
  dsBaoCao.unshift({
    ma: Date.now(),
    loaiMucTieu: "Bài thảo luận",
    maMucTieu: bai.ma,
    tieuDe: bai.tieuDe || bai.noiDung.slice(0, 50),
    tacGia: bai.tacGia,
    lyDo: "Tác giả đã chỉnh sửa và gửi duyệt lại",
    nguoiBaoCao: layNguoiDung().hoTen,
    mucUuTien: "Trung bình",
    trangThai: "cho_duyet_lai"
  });
  KhoDuLieu.baoCao.luu(dsBaoCao);

  hienThiBangTin();
  alert("Đã gửi duyệt lại bài viết tới Quản trị viên!");
}