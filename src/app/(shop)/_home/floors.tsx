import Image from "next/image";
import Link from "next/link";

import { getCategories, getProduct, listProducts } from "@/features/catalog/server";

import { Floor, FloorProducts } from "./floor";
import { PriceFrom } from "./price-from";
import { type PriceTab, PriceTable } from "./price-table";
import { ResistorReader } from "./resistor-reader";

const COLORS = { board: "#0b6b4a", sensor: "#0f5c8c", passive: "#a84a00" };

const bestSellers = async (category: string, size: number) => (await listProducts({ category, sort: "bestselling", size })).data;

const childrenOf = async (slug: string) => (await getCategories()).find((category) => category.slug === slug)?.children ?? [];

/** Các phần cần có của một xe tránh vật cản, mỗi dòng dẫn tới nhóm hàng tương ứng. */
const ROBOT_PARTS = [
  { name: "Board Arduino", category: "arduino" },
  { name: "Cảm biến siêu âm", category: "khoang-cach-chuyen-dong" },
  { name: "Servo", category: "servo" },
  { name: "Breadboard", category: "breadboard" },
  { name: "Dây cắm", category: "day-cam" },
  { name: "Mạch hạ áp", category: "mach-ha-ap" },
];

export async function BoardFloor() {
  const [products, links] = await Promise.all([bestSellers("board-mach", 10), childrenOf("board-mach")]);
  return (
    <Floor title="Board mạch, kit phát triển" href="/danh-muc/board-mach" color={COLORS.board} links={links}>
      <div className="flex overflow-hidden sm:rounded-b-lg">
        <div className="ring-on-color hidden w-[232px] shrink-0 flex-col text-white lg:flex" style={{ backgroundColor: COLORS.sensor }}>
          <div className="px-4 pt-4 pb-3">
            <h3 className="font-display text-[26px] leading-[1.15] font-bold">Làm xe tránh vật cản</h3>
            <ul className="mt-1.5 text-[13px]">
              {ROBOT_PARTS.map(({ name, category }) => (
                <li key={category} className="border-b border-[#3b7ca5]">
                  <Link href={`/danh-muc/${category}`} className="flex justify-between gap-2 py-[5px] hover:underline">
                    {name}
                    <PriceFrom category={category} className="shrink-0 tabular-nums" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-h-40 flex-1">
            <Image src="/banner/robot-tranh-vat-can.webp" alt="Xe robot dùng cảm biến siêu âm và servo" fill sizes="232px" className="object-cover" />
          </div>
          <Link href="/danh-muc/bo-hoc-arduino" className="m-3 rounded-md bg-card py-3 text-center font-bold text-primary-dark hover:bg-primary-soft">
            Xem bộ học có sẵn
          </Link>
        </div>
        <FloorProducts products={products} className="min-w-0 flex-1 xl:grid-cols-5" />
      </div>
    </Floor>
  );
}

export async function SensorFloor() {
  const [products, links] = await Promise.all([bestSellers("cam-bien", 6), childrenOf("cam-bien")]);
  return (
    <Floor title="Module cảm biến" href="/danh-muc/cam-bien" color={COLORS.sensor} links={links}>
      <FloorProducts products={products} className="overflow-hidden sm:rounded-b-lg lg:grid-cols-6" />
    </Floor>
  );
}

const PASSIVES = [
  { label: "Điện trở", category: "dien-tro" },
  { label: "Tụ hoá", category: "tu-dien" },
  { label: "Diode", category: "diode" },
];
const ROWS = 6;

/** Linh kiện bán theo trị số thì hiện thành bảng, vì khách so trị số với giá chứ không nhìn ảnh. */
export async function PassiveFloor() {
  const tabs = (await Promise.all(PASSIVES.map(({ label, category }) => priceTab(label, category)))).filter((tab) => tab !== null);
  const resistors = tabs.find((tab) => tab.label === "Điện trở");
  const links = [...(await childrenOf("dien-tro-tu-dien")), ...(await childrenOf("diode-transistor"))];
  return (
    <Floor title="Điện trở, tụ, diode" href="/danh-muc/dien-tro-tu-dien" color={COLORS.passive} links={links}>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_318px]">
        {tabs.length > 0 && <PriceTable tabs={tabs} />}
        <ResistorReader links={resistors?.all.map(({ label, sku }) => ({ label, href: `/san-pham/${resistors.slug}?sku=${sku}` })) ?? []} />
      </div>
    </Floor>
  );
}

/** Lấy sản phẩm nhiều loại bán chạy nhất trong nhóm. Bỏ loại bán theo gói để mọi dòng cùng đơn vị là một con. */
async function priceTab(label: string, category: string): Promise<PriceTab | null> {
  const card = (await bestSellers(category, 5)).find((product) => product.variantCount > 1);
  const product = card && (await getProduct(card.slug));
  if (!product) return null;
  const singles = product.variants.filter((variant) => variant.packageQuantity === null && variant.optionValues.length > 0);
  // Rải đều trên dải trị số, vì sáu dòng đầu toàn trị số nhỏ
  const step = Math.max(1, Math.floor(singles.length / ROWS));
  return {
    label,
    product: product.name,
    slug: product.slug,
    rows: singles.filter((_, i) => i % step === 0).slice(0, ROWS),
    all: singles.map((variant) => ({ label: variant.optionValues[0] ?? variant.sku, sku: variant.sku })),
  };
}
