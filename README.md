# datn-frontend

Giao diện web bán linh kiện điện tử Bốn Vạch (đồ án tốt nghiệp): Next.js 16, TypeScript, Tailwind. Backend và **toàn bộ tài liệu** ở repo `datn-backend`, đặt cạnh thư mục này.

**Trạng thái (27/12/2026):** xong cửa hàng, tài khoản, trang quản trị tổng quan, trang phân tích (doanh thu, sản phẩm, tồn kho, đơn và khách), sản phẩm, thông số, nhập và xuất Excel, kho, phí giao hàng, nhóm khách, thuế, nhân viên, cấu hình, chính sách, nhật ký. Giỏ hàng, đặt hàng, đơn hàng, vận đơn, thanh toán, trả hàng, hoàn tiền, mã giảm giá, thông báo, hỗ trợ khách, quản lý khách hàng cũng đã xong ở cả trang của khách lẫn trang quản trị; riêng VNPAY và MoMo chưa thử với cổng thật. Phần mở rộng (giai đoạn 5) cũng xong: mua theo danh sách linh kiện, bộ kit, tích điểm, hoá đơn công ty, hàng thay thế, yêu thích, báo khi có hàng, hỏi đáp, chuyển hướng link cũ. Bài viết, banner, đánh giá, flash sale **không làm**. Đã đánh giá toàn diện và sửa hết các điểm tìm ra, thêm trang hướng dẫn cho khách (`/huong-dan`) và cho nhân viên (`/admin/huong-dan`). Sau lượt đánh giá thứ hai về độ liền mạch, cửa hàng đã về một khuôn (một màu thương hiệu, một kiểu tiêu đề mục, một kiểu lưới hàng) và trang quản trị có Tổng quan ba tầng, số việc chờ trên menu, chuông thông báo. Chi tiết ở `datn-backend/docs/24-ke-hoach-7.md`, `29-ke-hoach-12.md`, `32-danh-gia-toan-dien.md`, `33-sua-sau-danh-gia.md`, `34-danh-gia-giao-dien-lan-hai.md` và `35-ke-hoach-14.md`.

## Chạy

Cần Node 22.12 trở lên (nên dùng 22.13, bản thấp hơn thì ESLint hiện cảnh báo).

```bash
npm install
npm run dev        # http://localhost:3000, cần backend đang chạy ở cổng 8080
```

Database mới tạo chưa có hàng. Nạp dữ liệu mẫu theo mục "Dữ liệu mẫu" trong README của `datn-backend`; ảnh của dữ liệu đó nằm sẵn ở `public/mau`. Trang quản trị ở `/admin`, cách tạo tài khoản đầu tiên cũng ở README đó.

Chưa có backend thì dùng server giả. Mọi API trả về ví dụ trong `api/openapi.yaml`, nên xem được cả trang giỏ hàng, nhưng bấm sửa thì số không đổi theo:

```bash
npm run api:mock                                  # cửa sổ 1
BACKEND_URL=http://localhost:4010 npm run dev     # cửa sổ 2
```

## Code nằm ở đâu

```
src/
├── app/          đường dẫn: (shop) cửa hàng, (auth) đăng nhập, admin quản trị
├── features/     account  catalog  content  inventory  order  promotion  report, trùng tên khối của backend
├── components/   nút, ô nhập, bảng dùng chung
└── lib/          gọi API, kiểu dữ liệu, định dạng tiền và ngày
```

Trong mỗi khối: `server.ts` đọc dữ liệu ở server, `hooks.ts` đọc và ghi ở trình duyệt, `schemas.ts` là luật kiểm tra form, `components/` là giao diện, `admin/` là phần quản trị. Lý do chọn thư viện và quy tắc viết code ở `datn-backend/docs/21-trien-khai-frontend.md`; giải thích từng luồng ở `datn-backend/docs/luong`, các file 09, 10, 12, 13, 14, 19 và 22 tới 36.

## Gọi API

Trình duyệt luôn gọi `/api/v1/...` ở cổng 3000, Next.js chuyển tiếp sang backend ([next.config.ts](next.config.ts)). Không gọi thẳng sang cổng 8080, vì cookie đăng nhập sẽ không đi kèm.

```ts
import { api, unwrap, ApiError } from "@/lib/api-client";

const { data: products, meta } = await unwrap(api.GET("/products", { params: { query: { page: 2 } } }));

try {
  await unwrap(api.POST("/cart/items", { body: { variantId: 15, quantity: 100 } }));
} catch (e) {
  if (e instanceof ApiError && e.code === "OUT_OF_STOCK") {
    // e.details.available là số còn lại, e.message hiện thẳng cho khách được
  }
}
```

- Đường dẫn, tham số và kết quả đều có kiểu. Gõ sai là TypeScript báo.
- Hết hạn đăng nhập thì tự refresh và gọi lại. Vẫn nhận `UNAUTHENTICATED` nghĩa là khách chưa đăng nhập.
- Không gọi được backend thì `code` là `NETWORK_ERROR`.
- Nút Google, Facebook phải **chuyển trang** (`window.location.href = "/api/v1/auth/oauth/google?returnTo=/gio-hang"`), không gọi bằng `fetch`.
- Từng API có ví dụ ở `datn-backend/docs/api/`, danh sách ở `datn-backend/docs/13-danh-sach-api.md`.

## Tải ảnh, tài liệu

```ts
import { uploadFile } from "@/lib/upload";

const url = await uploadFile(file, "PRODUCT_IMAGE"); // file lấy từ <input type="file">
```

Hàm tự xin chữ ký ở backend, gửi thẳng file lên Cloudinary rồi trả về đường dẫn để lưu. Backend chưa điền mã Cloudinary thì ném `SERVICE_UNAVAILABLE`; Cloudinary không nhận file thì ném `UPLOAD_FAILED`, lý do nằm ở `error.details.reason`.

## Khi backend đổi API

```bash
npm run api:sync   # chép openapi.yaml từ ../datn-backend và sinh lại src/lib/api-types.ts
```

TypeScript báo đỏ ở chỗ nào không còn khớp thì sửa chỗ đó. Hai file `api/openapi.yaml` và `src/lib/api-types.ts` không sửa tay.

## Các lệnh khác

`npm test`, `npm run lint`, `npm run build`.

`npm run build` cần gọi được API, vì trang chủ và menu được dựng sẵn lúc build: bật backend hoặc server giả trước.

## Khi đưa lên mạng

Điền `BACKEND_URL` và `SITE_URL` theo [.env.example](.env.example).

Phải có proxy (Nginx, Caddy) đứng trước Next.js và ghi IP thật của khách vào `X-Forwarded-For`. Next.js chuyển nguyên header này sang backend nếu khách tự gửi, nên thiếu proxy thì khách giả được IP.
