import Image from "next/image";
import Link from "next/link";

import { getCategories } from "@/features/catalog/server";

import { Banner } from "./banner";
import { HeroMenu } from "./hero-menu";
import { PriceFrom } from "./price-from";
import { Shortcuts } from "./shortcuts";
import { getSlides } from "./slides";

/** Màn hình đầu tiên: cột danh mục, banner kèm dải lối tắt, hai ô ảnh. Điện thoại chỉ còn banner và lối tắt. */
export async function Hero() {
  const [categories, slides] = await Promise.all([getCategories(), getSlides()]);
  return (
    <div className="wrap pt-3">
      <HeroMenu categories={categories}>
        <div className="flex min-w-0 flex-1 flex-col">
          <Banner slides={slides} />
          <Shortcuts />
        </div>
        <div className="hidden w-[232px] shrink-0 flex-col gap-3 xl:flex">
          <Link href="/danh-muc/mo-han" className="group relative flex-1 overflow-hidden rounded-lg text-white">
            <Image src="/banner/han-mach.webp" alt="" fill sizes="232px" className="object-cover transition-transform group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-black/85 px-3 pt-8 pb-3 leading-snug">
              <b className="block text-base">Mỏ hàn cho người mới</b>
              <PriceFrom category="mo-han" />
            </span>
          </Link>
          <Link href="/danh-muc/dong-ho-do" className="relative flex-1 overflow-hidden rounded-lg ring-on-color bg-primary-dark text-white">
            <Image src="/banner/cat-dong-ho.webp" alt="" width={318} height={640} sizes="104px" className="absolute -right-1 -bottom-8 w-[104px] rotate-9" />
            <span className="absolute top-3.5 left-3 w-32 leading-snug">
              <b className="block text-base">Đồng hồ vạn năng</b>
              Đo áp, dòng, thông mạch
              <PriceFrom category="dong-ho-do" className="mt-1 block font-display text-[21px] font-bold" />
            </span>
          </Link>
        </div>
      </HeroMenu>
    </div>
  );
}
