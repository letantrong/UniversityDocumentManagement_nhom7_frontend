# DOC HUB — Frontend User & Mobile (Thành viên 4)

Giao diện ReactJS + TypeScript + Material UI (MUI) theo phạm vi Frontend User & Mobile.

## Chức năng đã dựng
- UserLayout: header, sidebar responsive, điều hướng, tài khoản, thông báo.
- Dashboard: tổng tài liệu, đã duyệt, chờ duyệt, từ chối; tài liệu mới cập nhật; biểu đồ trạng thái.
- Document Library: tìm kiếm, lọc danh mục, khoa/phòng ban, trạng thái; hiển thị dạng thẻ; xem chi tiết.
- Document Detail: thông tin tài liệu, người tạo, thời gian, phiên bản, trạng thái, lịch sử; điểm tích hợp preview/download.
- Mobile Intake: giao diện điện thoại, chọn nhiều tệp, chụp ảnh từ camera, kiểm tra định dạng/dung lượng, tiến trình upload, kết quả và gửi lại.
- Authentication foundation: login demo, JWT bearer interceptor, Zustand auth store, protected routes.
- Axios API client, TanStack React Query, SignalR dependency sẵn sàng tích hợp.

## Chạy dự án
Yêu cầu Node.js 20+.

```bash
npm install
cp .env.example .env
npm run dev
```
Mở URL Vite hiển thị trên terminal. Đăng nhập bằng thông tin mẫu được điền sẵn trong form.

## Build kiểm tra
```bash
npm run build
npm run preview
```

## Kết nối Backend
1. Sao chép `.env.example` thành `.env`.
2. Đặt `VITE_API_BASE_URL` trỏ đến ASP.NET Core Web API, `VITE_SIGNALR_URL` trỏ đến hub SignalR.
3. Đặt `VITE_DEMO_MODE=false`.
4. Điều chỉnh endpoint trong `src/api/data.ts` và endpoint đăng nhập trong `src/pages/Login.tsx` theo Swagger/API thực tế của nhóm.

## Lưu ý tích hợp
- Backend chưa được cung cấp trong yêu cầu hiện tại, vì vậy dự án mặc định dùng dữ liệu demo. Các API upload/download, refresh token, PDF preview và SignalR cần map chính xác theo endpoint/DTO do nhóm Backend triển khai.
- JWT ở bản mẫu lưu trong localStorage để minh họa luồng. Khi triển khai thật, nên thống nhất với Backend về refresh token, cookie HttpOnly hoặc cơ chế lưu token phù hợp.
- Frontend chỉ hỗ trợ hiển thị/điều hướng theo quyền; Backend phải kiểm tra quyền truy cập cho mọi API/tài liệu, không dựa vào việc ẩn trang hay nút.
- QR trên quầy tiếp nhận do module Station/Admin phụ trách; phần này cung cấp trang Mobile Intake nhận token qua URL `/intake/:token`.
