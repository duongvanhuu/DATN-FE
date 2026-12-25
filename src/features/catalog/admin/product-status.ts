import type { AdminProduct } from "@/lib/api-types";

export type ProductStatus = AdminProduct["status"];

export const PRODUCT_STATUS: Record<ProductStatus, string> = { DRAFT: "Nháp", ACTIVE: "Đang bán", DISCONTINUED: "Ngừng bán" };

export const STATUS_STYLE: Record<ProductStatus, string> = {
  DRAFT: "bg-muted text-muted-foreground",
  ACTIVE: "bg-primary-soft text-primary",
  DISCONTINUED: "bg-buy-soft text-buy",
};
