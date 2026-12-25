import type { Metadata } from "next";
import Image from "next/image";

import { JsonLd } from "@/components/json-ld";
import { getStore } from "@/features/content/server";
import { SITE_URL } from "@/lib/site-url";

import { About } from "./_home/about";
import { CategoryGrid } from "./_home/category-grid";
import { BoardFloor, PassiveFloor, SensorFloor } from "./_home/floors";
import { Hero } from "./_home/hero";
import { Shortcuts } from "./_home/shortcuts";
import { Suggestions } from "./_home/suggestions";

export async function generateMetadata(): Promise<Metadata> {
  const { name } = await getStore();
  return { title: { absolute: `${name}: Linh kiện điện tử, Arduino, cảm biến, module` }, alternates: { canonical: "/" } };
}

export default async function HomePage() {
  const store = await getStore();
  return (
    <>
      <Hero />
      <Shortcuts />
      <CategoryGrid />
      <BoardFloor />
      <SensorFloor />
      <PassiveFloor />
      <BulkOrder hotline={store.hotline} />
      <Suggestions />
      <About />
      <JsonLd data={{ "@type": "WebSite", name: store.name, url: SITE_URL }} />
      <JsonLd
        data={{
          "@type": "OnlineStore",
          name: store.name,
          url: SITE_URL,
          logo: `${SITE_URL}/icon.svg`,
          email: store.email,
          telephone: store.hotline,
          address: { "@type": "PostalAddress", streetAddress: store.address, addressCountry: "VN" },
        }}
      />
    </>
  );
}

function BulkOrder({ hotline }: { hotline: string }) {
  return (
    <div className="wrap pt-4">
      <a href={`tel:${hotline}`} className="relative flex min-h-[92px] items-center overflow-hidden rounded-lg bg-primary-dark text-white">
        <Image src="/banner/tu-hoa-xanh.webp" alt="" fill sizes="(max-width: 1200px) 100vw, 1180px" className="object-cover" />
        <span className="relative flex min-h-[92px] flex-col justify-center bg-primary-dark py-3.5 pr-20 pl-[22px] [clip-path:polygon(0_0,100%_0,calc(100%-54px)_100%,0_100%)]">
          <b className="font-display text-xl leading-tight sm:text-[27px]">Phòng lab, CLB, công ty mua số lượng</b>
          <span className="mt-0.5">Gọi {hotline} để hỏi giá cho cả danh sách. Có hoá đơn VAT.</span>
        </span>
      </a>
    </div>
  );
}
