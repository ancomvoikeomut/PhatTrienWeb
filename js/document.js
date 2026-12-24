let tabTaiLieuHienTai = "tat_ca";

function chonTabTaiLieu(tenTab) {
  if (tenTab === "da_luu" && !yeuCauDangNhap()) return;
  tabTaiLieuHienTai = tenTab;

  document.getElementById("tabTaiLieuTatCa")?.classList.toggle("nut-chinh", tenTab === "tat_ca");
  document.getElementById("tabTaiLieuTatCa")?.classList.toggle("nut-phu", tenTab !== "tat_ca");
  document.getElementById("tabTaiLieuDaLuu")?.classList.toggle("nut-chinh", tenTab === "da_luu");
  document.getElementById("tabTaiLieuDaLuu")?.classList.toggle("nut-phu", tenTab !== "da_luu");

  hienThiKhoTaiLieu();
}

function hienThiKhoTaiLieu() {
  const khung = document.getElementById("luoiTheTaiLieu");
  if (!khung) return;

  const nguoiDung = layNguoiDung();
  const tuKhoa = (document.getElementById("oTimTaiLieu")?.value || "").trim().toLowerCase();
  const chuDe = document.getElementById("locChuDeTaiLieu")?.value || "tat_ca";
  const sapXep = document.getElementById("sapXepTaiLieu")?.value || "moi_nhat";

  let danhSach = KhoDuLieu.taiLieu.lay().filter(coTheXemMuc);

  if (tabTaiLieuHienTai === "da_luu") {
    danhSach = danhSach.filter((tl) => nguoiDung && (tl.nguoiLuu || []).includes(nguoiDung.ma));
  }

  if (tuKhoa) {
    danhSach = danhSach.filter((tl) =>
      [tl.tieuDe, tl.tacGia, tl.danhMuc].some((truong) =>
        String(truong || "").toLowerCase().includes(tuKhoa)
      )
    );
  }

  if (chuDe !== "tat_ca") {
    danhSach = danhSach.filter((tl) => tl.danhMuc === chuDe);
  }

  danhSach.sort((a, b) => {
    if (sapXep === "luot_thich") return (b.luotThich || 0) - (a.luotThich || 0);
    if (sapXep === "luot_tai") return (b.luotTai || 0) - (a.luotTai || 0);
    if (sapXep === "cu_nhat") return (a.ngayDang || a.ma) - (b.ngayDang || b.ma);
    return (b.ngayDang || b.ma) - (a.ngayDang || a.ma);
  });

  if (!danhSach.length) {
    khung.innerHTML = `<div class="the-khung the-trong"><p>Không tìm thấy tài liệu phù hợp.</p></div>`;
    return;
  }

  khung.innerHTML = danhSach
    .map((tl) => {
      const daLuu = Boolean(nguoiDung && (tl.nguoiLuu || []).includes(nguoiDung.ma));
      return `
      <article class="the-khung the-tai-lieu">
        <span class="nhan-trang-thai nhan-duyet">${thoatHtml(tl.dinhDang)} • #${thoatHtml(tl.danhMuc)}</span>
        <h3>${thoatHtml(tl.tieuDe)}</h3>
        <p>Tác giả: <strong>${thoatHtml(tl.tacGia)}</strong> • ${thoatHtml(tl.phamVi)}</p>
        <p>⬇️ ${tl.luotTai || 0} lượt tải • ❤️ ${tl.luotThich || 0} lượt thích</p>
        <div class="nhom-nut-tai-lieu">
          <button type="button" class="nut nut-chinh nut-nho" onclick="taiXuongTaiLieu(${tl.ma})">Tải</button>
          <button type="button" class="nut nut-phu nut-nho" onclick="moXemTaiLieu(${tl.ma})">Mở</button>
          <button type="button" class="nut ${tl.daThich ? "nut-chinh" : "nut-phu"} nut-nho" aria-pressed="${Boolean(tl.daThich)}" onclick="thichTaiLieu(${tl.ma})">${tl.daThich ? "Đã thích" : "Thích"}</button>
          <button type="button" class="nut ${daLuu ? "nut-xanh-la" : "nut-phu"} nut-nho" onclick="luuTaiLieu(${tl.ma})">${daLuu ? "Đã lưu" : "Lưu"}</button>
        </div>
      </article>`;
    })
    .join("");
}

function taiXuongTaiLieu(ma) {
  const ds = KhoDuLieu.taiLieu.lay();
  const tl = ds.find((item) => item.ma === ma);
  if (!tl) return;

  const link = document.createElement("a");
  if (tl.duLieuTep) {
    link.href = tl.duLieuTep;
  } else {
    const noiDung = `Tiêu đề: ${tl.tieuDe}\nTác giả: ${tl.tacGia}\nChủ đề: ${tl.danhMuc}\nĐịnh dạng: ${tl.dinhDang}`;
    const blob = new Blob([noiDung], { type: "text/plain;charset=utf-8" });
    link.href = URL.createObjectURL(blob);
  }
  link.download = tl.tenTep || "tai-lieu.txt";
  link.click();

  tl.luotTai = (tl.luotTai || 0) + 1;
  KhoDuLieu.taiLieu.luu(ds);
  hienThiKhoTaiLieu();
}

function moXemTaiLieu(ma) {
  const tl = KhoDuLieu.taiLieu.lay().find((item) => item.ma === ma);
  if (!tl) return;

  document.getElementById("xemTlTieuDe").textContent = tl.tieuDe;
  const khung = document.getElementById("xemTlNoiDung");
  const ngay = tl.ngayDang ? new Date(tl.ngayDang).toLocaleDateString("vi-VN") : "Chưa rõ";

  let xemTruoc = `<p style="margin-top:12px;">Tài liệu mẫu chưa có nội dung xem trước trực tiếp. Bấm <strong>Tải</strong> để tải tệp về máy.</p>`;
  if (tl.duLieuTep) {
    if (tl.duLieuTep.startsWith("data:image/")) {
      xemTruoc = `<img src="${tl.duLieuTep}" alt="Xem trước" style="max-width:100%;margin-top:12px;border-radius:8px;" />`;
    } else if (tl.duLieuTep.startsWith("data:application/pdf")) {
      xemTruoc = `<iframe src="${tl.duLieuTep}" style="width:100%;height:380px;border:none;margin-top:12px;"></iframe>`;
    }
  }

  khung.innerHTML = `
    <p><strong>Tác giả:</strong> ${thoatHtml(tl.tacGia)} • <strong>Chủ đề:</strong> ${thoatHtml(tl.danhMuc)}</p>
    <p><strong>Tệp:</strong> ${thoatHtml(tl.tenTep)} • <strong>Ngày đăng:</strong> ${ngay}</p>
    ${xemTruoc}
    <div class="chan-hop-thoai" style="margin-top:14px;">
      <button type="button" class="nut nut-chinh" onclick="taiXuongTaiLieu(${tl.ma})">Tải tài liệu</button>
      <button type="button" class="nut nut-phu" onclick="dongHopThoai('nenXemTaiLieu')">Đóng</button>
    </div>
  `;
  document.getElementById("nenXemTaiLieu")?.classList.add("dang-mo");
}

function thichTaiLieu(ma) {
  if (!yeuCauDangNhap()) return;
  const ds = KhoDuLieu.taiLieu.lay();
  const tl = ds.find((item) => item.ma === ma);
  if (!tl) return;

  tl.daThich = !tl.daThich;
  tl.luotThich = Math.max(0, (Number(tl.luotThich) || 0) + (tl.daThich ? 1 : -1));
  KhoDuLieu.taiLieu.luu(ds);
  hienThiKhoTaiLieu();
}

function luuTaiLieu(ma) {
  if (!yeuCauDangNhap()) return;
  const maUser = layNguoiDung().ma;
  const ds = KhoDuLieu.taiLieu.lay();
  const tl = ds.find((item) => item.ma === ma);
  if (!tl) return;

  tl.nguoiLuu = tl.nguoiLuu || [];
  const viTri = tl.nguoiLuu.indexOf(maUser);
  if (viTri === -1) tl.nguoiLuu.push(maUser);
  else tl.nguoiLuu.splice(viTri, 1);

  KhoDuLieu.taiLieu.luu(ds);
  hienThiKhoTaiLieu();
}

function moHopThoaiChiaSeTaiLieu() {
  if (!yeuCauDangNhap()) return;
  document.getElementById("nenChiaSeTaiLieu")?.classList.add("dang-mo");
}

function xuLyChiaSeTaiLieu(event) {
  event.preventDefault();
  if (!yeuCauDangNhap()) return false;

  const tieuDe = (document.getElementById("tlTieuDe")?.value || "").trim();
  const danhMuc = document.getElementById("tlDanhMuc")?.value || "Khác";
  const dinhDang = document.getElementById("tlDinhDang")?.value || "PDF";
  const phamVi = document.getElementById("tlPhamVi")?.value || "Công khai";
  const tep = document.getElementById("tlTepDinhKem")?.files?.[0];

  if (!tieuDe) {
    alert("Vui lòng nhập tiêu đề tài liệu!");
    return false;
  }

  const nguoiDung = layNguoiDung();
  const luuMoi = (duLieuTep) => {
    const ds = KhoDuLieu.taiLieu.lay();
    ds.unshift({
      ma: Date.now(),
      maTacGia: nguoiDung.ma,
      tacGia: nguoiDung.hoTen,
      laBanBe: true,
      trangThai: "da_duyet",
      tieuDe,
      danhMuc,
      dinhDang,
      tenTep: tep ? tep.name : `${tieuDe.replace(/\s+/g, "_")}.txt`,
      duLieuTep: duLieuTep || "",
      phamVi,
      luotTai: 0,
      luotThich: 0,
      ngayDang: Date.now(),
      nguoiLuu: []
    });
    KhoDuLieu.taiLieu.luu(ds);
    event.target.reset();
    dongHopThoai("nenChiaSeTaiLieu");
    hienThiKhoTaiLieu();
  };

  if (tep) {
    if (tep.size > 1024 * 1024) {
      alert("Tệp hơi lớn (tối đa 1MB để lưu được trong localStorage).");
      return false;
    }
    const reader = new FileReader();
    reader.onload = (e) => luuMoi(e.target.result);
    reader.readAsDataURL(tep);
  } else {
    luuMoi("");
  }
  return false;
}

document.addEventListener("DOMContentLoaded", hienThiKhoTaiLieu);