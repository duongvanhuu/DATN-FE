import { describe, expect, it } from "vitest";

import { parseShipAddress } from "./ship-address";

describe("parseShipAddress", () => {
  it("splits street, ward and province, keeping commas in the street", () => {
    expect(parseShipAddress("Số 5, ngõ 2 Trần Phú, Phường Ba Đình, Thành phố Hà Nội")).toEqual({
      recipientName: undefined,
      phone: undefined,
      street: "Số 5, ngõ 2 Trần Phú",
      ward: "Phường Ba Đình",
      province: "Thành phố Hà Nội",
    });
  });
  it("reads the other recipient written in front", () => {
    expect(parseShipAddress("Trần Bình, 0912345678, 1 Đường A, Phường B, Tỉnh C")).toMatchObject({ recipientName: "Trần Bình", phone: "0912345678", street: "1 Đường A" });
  });
  it("gives up on a line it did not write", () => {
    expect(parseShipAddress("Hà Nội")).toBeNull();
  });
});
