import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { listProducts } from "@/features/catalog/server";
import { formatMoney } from "@/lib/format";

import type { Slide } from "./banner";
import { PriceFrom } from "./price-from";

/** Ảnh cắt nền xếp chồng lên nhau, vị trí tính theo phần trăm của banner. */
const PARTS = [
  { src: "/banner/cat-ne555.webp", width: 597, height: 555, className: "top-[4%] left-[69%] w-[11%] z-[1]" },
  { src: "/banner/cat-esp32.webp", width: 405, height: 640, className: "top-[6%] left-[87%] w-[14.5%] z-[2] rotate-[11deg]" },
  { src: "/banner/cat-hcsr04.webp", width: 537, height: 404, className: "top-[3%] left-[47%] w-[19%] z-[2]" },
  { src: "/banner/cat-uno.webp", width: 447, height: 313, className: "top-[22%] left-[56%] w-[34%] z-[3] -rotate-7" },
  { src: "/banner/cat-servo.webp", width: 640, height: 499, className: "top-[60%] left-[80%] w-[18%] z-[4]" },
  { src: "/banner/cat-pico.webp", width: 640, height: 509, className: "top-[62%] left-[42%] w-[17%] z-[4]" },
];

/** Nội dung banner đặt trong mã vì API banner thuộc giai đoạn 5. Có API rồi thì thay file này. */
export async function getSlides(): Promise<Slide[]> {
  const { data } = await listProducts({ category: "dien-tro", sort: "bestselling", size: 1 });
  const resistor = data[0];
  return [
    { id: "do-an", title: "Mùa đồ án", note: "Board, cảm biến, dây cắm", content: <ProjectSlide /> },
    { id: "arduino", title: "Arduino", note: "Uno, Nano, bộ học", content: <ArduinoSlide /> },
    {
      id: "gia-si",
      title: "Mua từ 100 con",
      note: "Giá sỉ điện trở, tụ, diode",
      content: <WholesaleSlide note={resistor?.firstTier ? `Điện trở từ ${formatMoney(resistor.priceFrom)} còn ${formatMoney(resistor.firstTier.unitPrice)} một con` : "Điện trở, tụ, diode có giá sỉ ngay trên trang"} />,
    },
  ];
}

function ProjectSlide() {
  return (
    <Link href="/danh-muc/board-mach" className="absolute inset-0 bg-highlight">
      <svg aria-hidden="true" viewBox="0 0 720 330" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <path d="M330 0h390v330H210z" fill="#FFB400" />
        <path d="M500 0h220v330H380z" fill="#F79E00" />
        <g fill="none" stroke="#fff" strokeOpacity=".42" strokeWidth="3">
          <path d="M720 46H610l-36 36H470" />
          <path d="M720 70H624l-36 36h-60v40" />
          <path d="M720 292H640l-30-30H520" />
          <path d="M380 330v-38l26-26h70" />
        </g>
      </svg>
      {PARTS.map(({ src, width, height, className }) => (
        <Image key={src} src={src} alt="" width={width} height={height} sizes="(max-width: 640px) 35vw, 260px" loading="eager" className={cn("absolute drop-shadow-[0_7px_6px_rgb(60_40_0/0.32)]", className)} />
      ))}
      <span className="absolute top-[8%] left-4 z-[5] block font-display leading-none font-bold text-primary-dark italic [text-shadow:2px_2px_0_#fff] sm:left-[26px]">
        <span className="block text-[25px] sm:text-[46px]">MÙA ĐỒ ÁN</span>
        <span className="block text-[33px] text-buy sm:text-[62px]">CUỐI KỲ</span>
      </span>
      <span className="absolute top-[48%] left-4 z-[5] bg-buy py-0.5 pr-4 pl-3 font-display text-sm font-bold text-white italic [clip-path:polygon(0_0,100%_0,calc(100%-10px)_100%,0_100%)] sm:left-[26px] sm:text-[21px]">
        Đủ board, cảm biến, dây cắm
      </span>
      <span className="absolute top-[64%] left-4 z-[5] font-medium max-sm:hidden sm:left-[26px]">Bán lẻ từ một con, mua nhiều có giá sỉ.</span>
      <span className={buttonVariants({ className: "absolute bottom-3 left-4 z-[5] bg-primary-dark max-sm:h-8 max-sm:px-3 max-sm:text-xs sm:bottom-6 sm:left-[26px]" })}>Xem board và kit</span>
    </Link>
  );
}

function ArduinoSlide() {
  return (
    <Link href="/danh-muc/arduino" className="absolute inset-0 text-white">
      <Image src="/banner/arduino-uno.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 700px" className="object-cover" />
      <span className="absolute inset-0 bg-[linear-gradient(90deg,rgb(4_40_60/0.9)_0,rgb(4_40_60/0.72)_38%,transparent_68%)]" />
      <span className="absolute top-[12%] left-4 font-display text-[28px] leading-[1.05] font-bold sm:left-7 sm:text-[44px]">
        Arduino
        <br />
        Uno, Nano
      </span>
      <span className="absolute top-[50%] left-4 leading-normal max-sm:text-xs sm:left-7 sm:text-[15px]">
        Nhiều tài liệu nhất cho người mới.
        <br />
        Cắm cáp USB, nạp code là chạy.
      </span>
      <PriceFrom category="arduino" className="absolute bottom-3 left-4 font-display text-xl font-bold text-highlight sm:bottom-7 sm:left-7 sm:text-[32px]" />
    </Link>
  );
}

function WholesaleSlide({ note }: { note: string }) {
  return (
    <Link href="/danh-muc/dien-tro-tu-dien" className="absolute inset-0 text-white">
      <Image src="/banner/tu-dien.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 700px" className="object-cover" />
      <span className="absolute top-1/2 left-0 -translate-y-1/2 bg-buy py-4 pr-14 pl-4 [clip-path:polygon(0_0,100%_0,calc(100%-34px)_100%,0_100%)] sm:py-5 sm:pl-7">
        <span className="block font-display text-2xl leading-tight font-bold italic sm:text-[40px]">MUA TỪ 100 CON</span>
        <span className="mt-1 block text-[13px] sm:text-base">{note}</span>
      </span>
    </Link>
  );
}
