import { describe, expect, it } from "vitest";

import { ApiError } from "@/lib/api-client";
import type { StockItem } from "@/lib/api-types";

import { checkLines, itemsOf, lineErrorsOf, type NewOrder, newOrderSchema, type NewOrderValues, type OrderLine, toCreateRequest } from "./new-order";

const item = (variantId: number, available = 100): StockItem => ({ variantId, sku: `SKU-${variantId}`, barcode: null, productName: "Trở", variantName: null, onHand: available, available, binLocation: null, minOrderQty: 1 });
const line = (variantId: number, quantity: string, available?: number): OrderLine => ({ item: item(variantId, available), quantity });

const values: NewOrderValues = {
  fulfillmentType: "DELIVERY",
  customerName: " Trần Thị B ",
  customerPhone: "0912345678",
  customerEmail: "",
  shippingAddress: { provinceId: 1, wardId: 4, street: "1 Lê Lợi" },
  warehouseId: 1,
  couponCode: "",
  channelNote: "Zalo",
  internalNote: "",
};

describe("checkLines", () => {
  it("explains what is wrong with each line", () => {
    expect(checkLines([line(1, "10"), line(2, ""), line(3, "1,5"), line(4, "0"), line(5, "11", 10), line(6, "1", 0)])).toEqual({
      2: "Nhập số lượng",
      3: "Phải là số nguyên lớn hơn 0",
      4: "Phải là số nguyên lớn hơn 0",
      5: "Kho này chỉ còn 10",
      6: "Kho này đã hết",
    });
  });
});

describe("lineErrorsOf", () => {
  it("puts a backend error under the line that was sent, ignoring other fields", () => {
    const fields = [
      { field: "items[1].quantity", message: "Chỉ còn 3" },
      { field: "customerPhone", message: "Sai số" },
    ];
    expect(lineErrorsOf(new ApiError(409, "OUT_OF_STOCK", "Không đủ hàng", fields), [{ variantId: 8, quantity: 1 }, { variantId: 9, quantity: 5 }])).toEqual({ 9: "Chỉ còn 3" });
  });
});

describe("itemsOf", () => {
  it("skips lines that are still being typed", () => {
    expect(itemsOf([line(1, "1.000", 5000), line(2, "")])).toEqual([{ variantId: 1, quantity: 1000 }]);
  });
});

describe("toCreateRequest", () => {
  it("uses the customer as the receiver and leaves out empty fields", () => {
    const body = toCreateRequest(newOrderSchema.parse(values), [line(1, "10")], "COD");
    expect(body).toEqual({
      items: [{ variantId: 1, quantity: 10 }],
      customerName: "Trần Thị B",
      customerPhone: "0912345678",
      warehouseId: 1,
      paymentMethod: "COD",
      fulfillmentType: "DELIVERY",
      shippingAddress: { recipientName: "Trần Thị B", phone: "0912345678", provinceId: 1, wardId: 4, street: "1 Lê Lợi" },
      channelNote: "Zalo",
    });
  });

  it("does not ask for an address when the customer picks up", () => {
    const pickup: NewOrder = newOrderSchema.parse({ ...values, fulfillmentType: "PICKUP", shippingAddress: { provinceId: 0, wardId: 0, street: "" } });
    expect(toCreateRequest(pickup, [line(1, "1")], "CASH")).not.toHaveProperty("shippingAddress");
  });
});
