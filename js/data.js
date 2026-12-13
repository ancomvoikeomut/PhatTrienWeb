const danh_muc_luutru = {
    taiKhoan: `dt_tai_khoan`,
    nguoiDung: `dt_nguoi_dung`,
    baiViet: `dt_bai_viet`,
    baoCao:`dt_bao_cao`,
    taiLieu: `dt_tai_lieu`,
    ketNoi: "dt_ket_noi",
    hoatDong: "dt_hoat_dong"
};

const PHAM_VI = ["Công khai", "Bạn bè", "Chỉ mình tôi"];

const BAI_NEN = {
    daThich: false,
    daDangLai: false,
    daLuu: false,
    binhLuan: []
};

function layDuLieu(khoa,macDinh){
    const duLieu = localStorage.getItem(khoa);

if(duLieu === null) {
    localStorage.setItem(khoa, JSON.stringify(macDinh));
    return macDinh;
}
return JSON.parse(duLieu);
}
function luuDuLieu(khoa, duLieu){
    localStorage.setItem(khoa,JSON.stringify(duLieu));
}

const KhoDuLieu = {
    taiKhoan: {
        lay: () => layDuLieu(danh_muc_luutru.taiKhoan, [
            {
                ma: "tk_admin",
                ho: "Quản",
                ten: "Trị",
                hoTen: "Quản Trị Viên",
                lienHe: "admin@edu.vn",
                matKhau: "123",
                vaiTro: "admin",
                tieuSu: "Quản trị hệ thống"
            },
            {
                ma: "tk_an",
                ho: "Văn",
                ten: "An",
                hoTen: "Văn An",
                lienHe: "an@edu.vn",
                matKhau: "123",
                vaiTro: "user",
                tieuSu: "Thành viên cộng đồng học tập"
            }
        ]),
        luu: duLieu => luuDuLieu(danh_muc_luutru.taiKhoan, duLieu)
    },
    nguoiDung: {
        lay:()=> layDuLieu(danh_muc_luutru.nguoiDung, null),
        dat: duLieu => luuDuLieu(danh_muc_luutru.nguoiDung, duLieu)
    },
    baiViet: {
        lay:()=> layDuLieu(danh_muc_luutru.baiViet, []),
        luu: duLieu => luuDuLieu(danh_muc_luutru.baiViet, duLieu) 
    },
    baoCao: {
        lay: ()=> layDuLieu(danh_muc_luutru.baoCao, []),
        luu: duLieu =>  luuDuLieu(danh_muc_luutru.baoCao, duLieu)
       },
    taiLieu: {
        lay:() => layDuLieu(danh_muc_luutru.taiLieu, []),
        luu: duLieu => luuDuLieu(danh_muc_luutru.taiLieu, duLieu)
    },
    ketNoi: {
        lay: () => layDuLieu(danh_muc_luutru.ketNoi, []),
        luu: duLieu => luuDuLieu(danh_muc_luutru.ketNoi, duLieu)
    },
    hoatDong: {
        lay: () => layDuLieu(danh_muc_luutru.hoatDong, []),
        luu: duLieu => luuDuLieu(danh_muc_luutru.hoatDong, duLieu)
    }
};
function layNguoiDung(){
    return KhoDuLieu.nguoiDung.lay();
}