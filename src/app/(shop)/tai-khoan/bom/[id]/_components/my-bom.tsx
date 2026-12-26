"use client";

import { PartChooser } from "@/features/catalog/components/part-chooser";
import { BomReview } from "@/features/order/components/bom-review";

/** Danh sách thuộc khối order, ô tìm món thuộc khối catalog. order không được gọi catalog nên ghép ở đây. */
export const MyBom = ({ id }: { id: number }) => <BomReview id={id} Chooser={PartChooser} />;
