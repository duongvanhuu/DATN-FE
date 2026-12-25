# datn-frontend

Giao diện web bán linh kiện điện tử: Next.js 16, TypeScript, Tailwind. Backend và **toàn bộ tài liệu** ở repo `datn-backend`, đặt cạnh thư mục này.

**Trạng thái (25/12/2026):** mới có khung và phần gọi API. Giao diện đang tạm dừng.

## Chạy

Cần Node 22.12 trở lên (nên dùng 22.13, bản thấp hơn thì ESLint hiện cảnh báo).

```bash
npm install
npm run dev        # http://localhost:3000, cần backend đang chạy ở cổng 8080
```

Chưa có backend thì dùng server giả:

```bash
npm run api:mock                                  # cửa sổ 1
BACKEND_URL=http://localhost:4010 npm run dev     # cửa sổ 2
```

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

## Khi đưa lên mạng

Phải có proxy (Nginx, Caddy) đứng trước Next.js và ghi IP thật của khách vào `X-Forwarded-For`. Next.js chuyển nguyên header này sang backend nếu khách tự gửi, nên thiếu proxy thì khách giả được IP.
