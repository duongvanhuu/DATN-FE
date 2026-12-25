import type { Metadata, Viewport } from "next";
import { Kanit, Roboto } from "next/font/google";

import { Providers } from "@/components/providers";
import { SITE_URL } from "@/lib/site-url";

import "./globals.css";

const roboto = Roboto({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "700", "900"], variable: "--font-roboto" });
const kanit = Kanit({ subsets: ["latin", "vietnamese"], weight: ["700"], style: ["normal", "italic"], variable: "--font-kanit" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Bốn Vạch - linh kiện điện tử, module, kit cho đồ án", template: "%s | Bốn Vạch" },
  description: "Bán lẻ linh kiện điện tử từ một con điện trở: board Arduino, ESP32, cảm biến, IC, nguồn, dụng cụ hàn. Có thông số, tồn kho và giá theo số lượng.",
  openGraph: { siteName: "Bốn Vạch", locale: "vi_VN", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0B6B4A" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" data-scroll-behavior="smooth" className={`${roboto.variable} ${kanit.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
