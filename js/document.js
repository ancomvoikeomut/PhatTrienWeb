const layTaiLieu = ma => KhoDuLieu.taiLieu.lay().find(tl => tl.ma === ma);

function hienThiKhoTaiLieu() {
  document.getElementById("luoiTaiLieu").innerHTML = KhoDuLieu.taiLieu.lay().filter(coTheXemMuc).map(tl => `
    <div class="the-noi-dung the-tai-lieu">
      <span class="huy-hieu huy-hieu-chu-de">${tl.dinhDang} &bull; #${tl.danhMuc}</span>
      <h3>${thoatHtml(tl.tieuDe)}</h3>
      <p>Tác giả: <strong>${thoatHtml(tl.tacGia)}</strong> &bull; Phạm vi: ${tl.phamVi}</p>
      <div class="nhom-hanh-dong">
        <button type="button" class="nut nut-nho nut-chinh" onclick="alert('Mở tài liệu: ' + layTaiLieu(${tl.ma}).tenTep)">Mở xem (${tl.luotTai})</button>
        <button type="button"
                class="nut nut-nho ${tl.daThich ? "nut-chinh" : "nut-vien"}"
                data-thich-tai-lieu="${thoatHtml(tl.ma)}"
                aria-pressed="${Boolean(tl.daThich)}">
          &#128077; ${tl.daThich ? "Đã thích" : "Thích"} (${Number(tl.luotThich) || 0})
        </button>
        <button type="button" class="nut nut-nho nut-vien" onclick="yeuCauDangNhap() && alert('Đã chia sẻ tài liệu!')">&#128257; Chia sẻ</button>
      </div>
    </div>`).join("");
}

document.addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;
  const nutThich = event.target.closest("[data-thich-tai-lieu]");
  if (!nutThich || !yeuCauDangNhap()) return;

  const dsTaiLieu = KhoDuLieu.taiLieu.lay();
  const taiLieu = dsTaiLieu.find(tl =>
    String(tl.ma) === nutThich.dataset.thichTaiLieu
  );
  if (!taiLieu) return;

  taiLieu.daThich = !taiLieu.daThich;
  taiLieu.luotThich = Math.max(0, Number(taiLieu.luotThich) || 0)
    + (taiLieu.daThich ? 1 : -1);
  KhoDuLieu.taiLieu.luu(dsTaiLieu);
  hienThiKhoTaiLieu();
});

document.addEventListener("DOMContentLoaded", hienThiKhoTaiLieu);