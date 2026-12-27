# Club Day MC — Minimalist Photo Portfolio

Portfolio ảnh tĩnh phong cách tối giản được tạo từ thư mục ảnh Club Day & Live Stage (`RMIT SGS Music Club`).

## Cấu trúc thư mục

- `index.html` — Trang chính (tiếng Việt, hỗ trợ Light/Dark mode, SEO/OG tags)
- `css/style.css` — Hệ thống giao diện tối giản (editorial serif + sans)
- `js/photos.js` — **Nơi chỉnh sửa tên, mô tả, email, mạng xã hội và danh sách ảnh**
- `js/app.js` — Lọc theo mục (`Tất cả`, `Chọn lọc`, `Sân khấu`, `Gian hàng`), bố cục Masonry/Lưới, Lightbox (phím mũi tên & vuốt cảm ứng)
- `images/full/` — 54 ảnh tối ưu cho web (cạnh dài tối đa 1600px)
- `images/thumb/` — 54 ảnh thumbnail tải nhanh (cạnh dài tối đa 800px)
- `vercel.json` — Cấu hình cache ảnh khi deploy lên Vercel

## Tùy chỉnh thông tin cá nhân

Mở `js/photos.js` và sửa mục `SITE_CONFIG`:
- `brand`: tên hiển thị góc trái và tiêu đề tab
- `subtitle`: dòng giới thiệu dưới tiêu đề
- `links`: Email, Instagram, Facebook của bạn
- `copyright`: dòng bản quyền ở cuối trang

## Cách push lên GitHub (trên Windows)

1. Tạo một repository mới (trống, không tích `Add a README`) tại https://github.com/new
2. Mở PowerShell ngay trong thư mục `portfolio` này và chạy:

```powershell
# Nếu lệnh git chưa có trong PATH, dùng đường dẫn đầy đủ:
$git = "C:\Program Files\Git\cmd\git.exe"

& $git init -b main
& $git add .
& $git commit -m "Initial portfolio"
& $git remote add origin https://github.com/<username>/<repo-name>.git
& $git push -u origin main
```

## Cách liên kết và deploy lên Vercel

1. Truy cập https://vercel.com → đăng nhập bằng GitHub.
2. Nhấn **Add New… → Project** → chọn repository vừa push.
3. Giữ nguyên cài đặt mặc định (**Framework Preset: Other**, không cần Build Command, Output Directory để trống).
4. Nhấn **Deploy** → sau ~20 giây sẽ có link `https://<repo-name>.vercel.app`.
5. Từ đây, mỗi lần bạn sửa ảnh/chữ và `git push`, Vercel sẽ **tự động cập nhật website**.
