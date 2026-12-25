import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";

import { CREDITS } from "./credits";

export const metadata: Metadata = { title: "Nguồn ảnh", robots: { index: false } };

export default function CreditsPage() {
  return (
    <>
      <Breadcrumbs steps={[{ name: "Nguồn ảnh" }]} />
      <div className="wrap">
        <div className="rounded-lg bg-card px-5 pt-4 pb-6">
          <h1 className="text-xl font-bold">Nguồn ảnh</h1>
          <p className="mt-1 text-muted-foreground">Ảnh sản phẩm mẫu lấy từ Wikimedia Commons, đã cắt vuông và thu nhỏ. Bấm vào tên ảnh để xem bản gốc.</p>
          <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-[13px] md:grid-cols-2">
            {CREDITS.map(({ title, author, license, url }) => (
              <li key={url}>
                <a href={url} className="text-link hover:underline">
                  {title}
                </a>
                <span className="text-muted-foreground">
                  {" "}
                  ({author}, {license})
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
