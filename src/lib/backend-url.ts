/** Chỉ dùng ở phía server của Next.js. Trình duyệt luôn gọi /api/v1. */
export const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8080/api/v1";
