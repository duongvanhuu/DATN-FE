import { afterEach, expect, it } from "vitest";

import { cartQuery, setOrderUnsure } from "./hooks";

afterEach(() => setOrderUnsure(false));

// Query không dùng tới, chỉ cần đúng kiểu
const onFocus = () => (cartQuery.refetchOnWindowFocus as () => boolean | "always")();
const onReconnect = () => (cartQuery.refetchOnReconnect as () => boolean | "always")();

it("quay lại tab thì luôn tải lại giỏ, vì có thể vừa đặt hàng ở tab khác", () => {
  expect(onFocus()).toBe("always");
});

it("chưa biết đơn đã vào chưa thì giữ nguyên giỏ, để khách bấm lại được", () => {
  setOrderUnsure(true);
  expect(onFocus()).toBe(false);
  expect(onReconnect()).toBe(false);
});
