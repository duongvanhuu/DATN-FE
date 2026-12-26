import Image from "next/image";
import Link from "next/link";

import { getCategories, getProduct, listProducts } from "@/features/catalog/server";
import { formatMoney } from "@/lib/format";

import { Floor, FloorProducts } from "./floor";
import { PriceFrom } from "./price-from";
import { type PriceTab, PriceTable } from "./price-table";
import { ResistorReader } from "./resistor-reader";

const bestSellers = async (category: string, size: number) => (await listProducts({ category, sort: "bestselling", size })).data;

const childrenOf = async (slug: string) => (await getCategories()).find((category) => category.slug === slug)?.children ?? [];

/**
 * Đúng các món để lắp một xe tránh vật cản. Món nào cửa hàng ẩn hoặc ngừng bán thì dòng đó trỏ về nhóm hàng.
 * Bộ linh kiện của bài hướng dẫn nên ghi thẳng trong mã, giống banner.
 */
const ROBOT_PARTS = [
  { name: "Arduino Uno R3", slug: "arduino-uno-r3-chip-cam-dip-atmega328p", category: "arduino" },
  { name: "Siêu âm HC-SR04", slug: "cam-bien-sieu-am-do-khoang-cach-hc-sr04", category: "khoang-cach-chuyen-dong" },
  { name: "Servo SG90", slug: "dong-co-servo-sg90-kem-canh-tay-nhua-va-oc", category: "servo" },
  { name: "Breadboard 830 lỗ", slug: "breadboard-830-lo-mb-102-nhua-trong", category: "breadboard" },
  { name: "Dây cắm 40 sợi", slug: "day-cam-breadboard-20-cm-bo-40-soi", category: "day-cam" },
  { name: "Hạ áp LM2596", slug: "mach-ha-ap-lm2596-3-a-chinh-ap-ra-bang-bien-tro", category: "mach-ha-ap" },
];

const robotParts = () =>
  Promise.all(
    ROBOT_PARTS.map(async (part) => {
      const product = await getProduct(part.slug);
      return { ...part, product: product?.status === "ACTIVE" ? product : null };
    }),
  );

/** Mã các món đã hiện ở ba tầng, để "Gợi ý hôm nay" không lặp lại. Các câu hỏi này đã có trong cache của từng tầng. */
export async function shownOnFloors(): Promise<Set<number>> {
  const [boards, sensors, passives, parts] = await Promise.all([
    bestSellers("board-mach", BOARDS),
    bestSellers("cam-bien", SENSORS),
    Promise.all(PASSIVES.map(({ category }) => tabProduct(category))),
    robotParts(),
  ]);
  return new Set([...boards, ...sensors, ...passives, ...parts.map(({ product }) => product)].flatMap((product) => (product ? [product.id] : [])));
}

export async function BoardFloor() {
  const [products, links, parts] = await Promise.all([bestSellers("board-mach", BOARDS), childrenOf("board-mach"), robotParts()]);
  return (
    <Floor title="Board mạch, kit phát triển" href="/danh-muc/board-mach" links={links}>
      <div className="flex">
        <div className="ring-on-color hidden w-[232px] shrink-0 flex-col bg-primary-dark text-white lg:flex">
          <div className="px-4 pt-4 pb-3">
            <h3 className="font-display text-[26px] leading-[1.15] font-bold">Làm xe tránh vật cản</h3>
            <ul className="mt-1.5 text-[13px]">
              {parts.map(({ name, slug, category, product }) => (
                <li key={slug} className="border-b border-white/20">
                  <Link href={product ? `/san-pham/${slug}` : `/danh-muc/${category}`} className="flex justify-between gap-2 py-[5px] hover:underline">
                    {name}
                    {product ? (
                      <span className="shrink-0 tabular-nums">
                        {product.variants.length > 1 && "từ "}
                        {formatMoney(Math.min(...product.variants.map((variant) => variant.price)))}
                      </span>
                    ) : (
                      <PriceFrom category={category} className="shrink-0 tabular-nums" />
                    )}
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
  const [products, links] = await Promise.all([bestSellers("cam-bien", SENSORS), childrenOf("cam-bien")]);
  return (
    <Floor title="Module cảm biến" href="/danh-muc/cam-bien" links={links}>
      <FloorProducts products={products} className="lg:grid-cols-6" />
    </Floor>
  );
}

const PASSIVES = [
  { label: "Điện trở", category: "dien-tro" },
  { label: "Tụ hoá", category: "tu-dien" },
  { label: "Diode", category: "diode" },
];
const ROWS = 6;
const BOARDS = 10;
const SENSORS = 6;

/** Sản phẩm của một mục trong bảng giá: bán chạy nhất có nhiều loại. */
const tabProduct = async (category: string) => (await bestSellers(category, 5)).find((product) => product.variantCount > 1);

/** Linh kiện bán theo trị số thì hiện thành bảng, vì khách so trị số với giá chứ không nhìn ảnh. */
export async function PassiveFloor() {
  const tabs = (await Promise.all(PASSIVES.map(({ label, category }) => priceTab(label, category)))).filter((tab) => tab !== null);
  const resistors = tabs.find((tab) => tab.label === "Điện trở");
  const links = [...(await childrenOf("dien-tro-tu-dien")), ...(await childrenOf("diode-transistor"))];
  return (
    <Floor title="Điện trở, tụ, diode" href="/danh-muc/dien-tro-tu-dien" links={links}>
      <div className="grid divide-y lg:grid-cols-[minmax(0,1fr)_318px] lg:divide-x lg:divide-y-0">
        {tabs.length > 0 && <PriceTable tabs={tabs} />}
        <ResistorReader links={resistors?.all.map(({ label, sku }) => ({ label, href: `/san-pham/${resistors.slug}?sku=${sku}` })) ?? []} />
      </div>
    </Floor>
  );
}

/** Bỏ loại bán theo gói để mọi dòng cùng đơn vị là một con. */
async function priceTab(label: string, category: string): Promise<PriceTab | null> {
  const card = await tabProduct(category);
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
