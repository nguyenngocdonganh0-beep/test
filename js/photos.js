/**
 * CẤU HÌNH PORTFOLIO & DANH SÁCH ẢNH
 * -----------------------------------------------------------
 * Bạn có thể dễ dàng sửa tên, mô tả, email và mạng xã hội
 * ngay trong SITE_CONFIG bên dưới mà không cần đụng code khác.
 */
window.SITE_CONFIG = {
  brand: "Club Day MC",
  eyebrow: "RMIT SGS · Music Club · 03.11.2026",
  subtitle:
    "Bộ ảnh tài liệu tối giản ghi lại một ngày của câu lạc bộ âm nhạc — từ những phiên jam buổi chiều tại gian hàng đến khoảnh khắc trình diễn dưới ánh đèn sân khấu.",
  camera: "Canon EOS 750D",
  date: "03 / 11 / 2026",
  heroFile: "IMG_1566.jpg",
  copyright: "© 2026 Club Day MC · RMIT SGS Music Club",
  links: [
    {
      label: "Email",
      display: "your.email@example.com",
      href: "mailto:your.email@example.com",
      external: false,
    },
    {
      label: "Instagram",
      display: "@yourhandle",
      href: "https://instagram.com",
      external: true,
    },
    {
      label: "Facebook",
      display: "facebook.com/yourprofile",
      href: "https://facebook.com",
      external: true,
    },
  ],
};

/**
 * 54 ảnh duy nhất:
 * - category: "stage" (24 ảnh sân khấu từ thư mục gốc)
 * - category: "booth" (6 ảnh Edited 2 + 24 ảnh bonus không trùng tên)
 * - featured: true → xuất hiện trong tab "Chọn lọc" (18 ảnh)
 */
const PHOTOS = [
  // === SÂN KHẤU (24 ảnh) ===
  { file: "IMG_1507.jpg", title: "Bass dưới ánh đèn đỏ", category: "stage", width: 1600, height: 900, featured: true },
  { file: "IMG_1543.jpg", title: "Ngược sáng trên sân khấu", category: "stage", width: 900, height: 1600, featured: true },
  { file: "IMG_1473.jpg", title: "Giai điệu trước màn hình", category: "stage", width: 1600, height: 900, featured: true },
  { file: "IMG_1448.jpg", title: "Đơn ca trong đêm", category: "stage", width: 900, height: 1600, featured: true },
  { file: "IMG_1530.jpg", title: "Giữ nhịp", category: "stage", width: 1600, height: 900, featured: true },
  { file: "IMG_1553.jpg", title: "Keyboard & guitar", category: "stage", width: 1600, height: 900, featured: true },
  { file: "IMG_1490.jpg", title: "Phiêu cùng micro", category: "stage", width: 900, height: 1600, featured: true },
  { file: "IMG_1525.jpg", title: "R-Venture bassline", category: "stage", width: 1600, height: 1317, featured: true },
  { file: "IMG_1548.jpg", title: "Khoảnh khắc cao trào", category: "stage", width: 900, height: 1600, featured: true },
  { file: "IMG_1570.jpg", title: "Màn khép lại cùng cả band", category: "stage", width: 1600, height: 900, featured: true },
  { file: "IMG_1559.jpg", title: "Khói sân khấu & tiếng bass", category: "stage", width: 900, height: 1600, featured: true },
  { file: "IMG_1566.jpg", title: "Ánh đèn xanh & hai cây guitar", category: "stage", width: 1600, height: 1067, featured: true },
  { file: "IMG_1447.jpg", title: "Nụ cười trên nền tối", category: "stage", width: 900, height: 1600, featured: false },
  { file: "IMG_1453.jpg", title: "Riff mở màn", category: "stage", width: 1600, height: 900, featured: false },
  { file: "IMG_1481.jpg", title: "Hai thành viên trên sân khấu", category: "stage", width: 900, height: 1600, featured: false },
  { file: "IMG_1496.jpg", title: "Bass góc nghiêng", category: "stage", width: 900, height: 1600, featured: false },
  { file: "IMG_1497.jpg", title: "Sau bộ trống", category: "stage", width: 1600, height: 900, featured: false },
  { file: "IMG_1501.jpg", title: "Phím đàn đêm diễn", category: "stage", width: 1600, height: 900, featured: false },
  { file: "IMG_1504.jpg", title: "Lời hát", category: "stage", width: 900, height: 1600, featured: false },
  { file: "IMG_1514.jpg", title: "Góc máy thấp cùng guitar", category: "stage", width: 900, height: 1600, featured: false },
  { file: "IMG_1518.jpg", title: "Kết nối khán giả", category: "stage", width: 1600, height: 900, featured: false },
  { file: "IMG_1519.jpg", title: "Đối thoại trên sân khấu", category: "stage", width: 1600, height: 900, featured: false },
  { file: "IMG_1528.jpg", title: "Nhịp trống trong bóng tối", category: "stage", width: 1600, height: 900, featured: false },
  { file: "IMG_1568.jpg", title: "Tương tác dưới ánh đèn", category: "stage", width: 900, height: 1600, featured: false },

  // === GIAN HÀNG — 6 ẢNH CHỈNH MÀU MỚI (Edited 2) ===
  { file: "IMG_0830.jpg", title: "Keyboard & bass tại booth", category: "booth", width: 1600, height: 900, featured: true },
  { file: "IMG_0831.jpg", title: "Khoảnh khắc tinh nghịch", category: "booth", width: 1600, height: 900, featured: true },
  { file: "IMG_0855.jpg", title: "Nụ cười Club Day", category: "booth", width: 1600, height: 900, featured: true },
  { file: "IMG_0890.jpg", title: "Không khí náo nhiệt", category: "booth", width: 1600, height: 900, featured: true },
  { file: "IMG_0930.jpg", title: "Hát cùng nhau buổi chiều", category: "booth", width: 1600, height: 900, featured: true },
  { file: "IMG_0981.jpg", title: "Trống và bass tại gian hàng", category: "booth", width: 1600, height: 900, featured: true },

  // === GIAN HÀNG — 24 ẢNH BONUS ===
  { file: "IMG_0739.jpg", title: "Khởi động trên phím đàn", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0758.jpg", title: "Chỉnh dây trước giờ mở", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0770.jpg", title: "Hòa âm đầu ngày", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0778.jpg", title: "Góc chờ của tay trống", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0782.jpg", title: "Guitar xanh mint", category: "booth", width: 900, height: 1600, featured: false },
  { file: "IMG_0791.jpg", title: "Giao lưu cùng micro", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0802.jpg", title: "Thử giọng tại booth", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0820.jpg", title: "Cây bass đứng giữa gian hàng", category: "booth", width: 900, height: 1600, featured: false },
  { file: "IMG_0828.jpg", title: "Nhịp trống ngẫu hứng", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0836.jpg", title: "Khoảnh khắc đơn ca", category: "booth", width: 900, height: 1600, featured: false },
  { file: "IMG_0837.jpg", title: "Phối hợp hai nhạc cụ", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0843.jpg", title: "Tập trung từng hợp âm", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0851.jpg", title: "Dàn nhạc buổi trưa", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0852.jpg", title: "Nối tiếp giai điệu", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0857.jpg", title: "Hát giữa nắng chiều", category: "booth", width: 900, height: 1600, featured: false },
  { file: "IMG_0864.jpg", title: "Song ca tại gian hàng", category: "booth", width: 900, height: 1600, featured: false },
  { file: "IMG_0868.jpg", title: "Cận cảnh phím và dây", category: "booth", width: 1600, height: 1067, featured: false },
  { file: "IMG_0878.jpg", title: "Cười nói sau giờ diễn", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0906.jpg", title: "Cầm micro giữa hội trường", category: "booth", width: 900, height: 1600, featured: false },
  { file: "IMG_0913.jpg", title: "Góc chơi nhạc đông vui", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0920.jpg", title: "Trước giờ cao điểm", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0959.jpg", title: "Nhìn lại lời bài hát", category: "booth", width: 1600, height: 900, featured: false },
  { file: "IMG_0965.jpg", title: "Tập trung với bản nhạc", category: "booth", width: 900, height: 1600, featured: false },
  { file: "IMG_0985.jpg", title: "Khép lại phần jam chiều", category: "booth", width: 900, height: 1600, featured: false },
];
