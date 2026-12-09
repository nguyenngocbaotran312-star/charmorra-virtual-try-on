# Charmorra – Virtual Phone Case Try-On

Ứng dụng thương mại điện tử mobile-first dành cho thương hiệu ốp lưng điện thoại **Charmorra**, tích hợp **Phòng thử ốp trực tuyến** đồng bộ kích thước và cụm camera theo từng dòng điện thoại.

## Tính năng chính

- **Trang chủ**: Banner khuyến mãi (`CHARMORRA15`), 6 danh mục phong cách, danh sách sản phẩm bán chạy xem trước theo đúng dòng máy đang chọn và nút "Thử ốp ngay".
- **Chọn điện thoại**: Hỗ trợ Apple iPhone từ iPhone 11 đến iPhone 17 (Thường, Pro, Pro Max) và Samsung Galaxy S24 / S25 series, kèm tùy chọn màu thân máy thực tế.
- **Thư viện ốp lưng**: 14 mẫu ốp thuộc 6 phong cách (Trong suốt, Hồng pastel, Tím pastel, Họa tiết dễ thương, Tối giản, Y2K) với bộ lọc màu sắc, kiểu dáng, dòng máy và tìm kiếm.
- **Phòng thử ốp trực tuyến**:
  - Ghép lớp thân máy và lớp ốp theo cùng hệ tọa độ, tự động khớp cụm camera, viền bảo vệ và vòng MagSafe theo từng dòng máy.
  - Chuyển đổi góc nhìn **Mặt sau / Mặt trước**, bật/tắt **Xem máy trần**, đổi màu thân máy.
  - Chế độ **So sánh 2–3 mẫu ốp** cạnh nhau trên cùng chiếc điện thoại.
  - Xuất và tải ảnh ghép PNG độ phân giải cao bằng HTML5 Canvas.
- **Giỏ hàng & Thanh toán**: Tăng/giảm số lượng, xóa sản phẩm, áp mã giảm giá, tính phí vận chuyển và tạo đơn hàng lưu vào `localStorage`.
- **Tài khoản**: Đăng ký, đăng nhập, chỉnh sửa thông tin cá nhân, lưu mẫu yêu thích và xem lịch sử đơn hàng.

## Cách chạy ứng dụng trên máy cá nhân

1. Cài đặt thư viện:
   ```bash
   npm install
   ```
2. Chạy môi trường phát triển:
   ```bash
   npm run dev
   ```
3. Mở trình duyệt tại `http://localhost:3000`.

## Build & Triển khai trên Vercel

```bash
npm run build
```

Dự án đã cấu hình sẵn `vercel.json` cho ứng dụng React + Vite SPA. Khi đưa lên Vercel, chỉ cần kết nối repository với Framework Preset là **Vite** (Build Command: `npm run build`, Output Directory: `dist`).
