import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { getCategories } from "@/features/catalog/server";

export const metadata: Metadata = {
  title: "Tất cả danh mục linh kiện",
  description: "Danh mục linh kiện điện tử: board mạch, cảm biến, IC, điện trở, tụ, LED, relay, nguồn, breadboard, dụng cụ hàn.",
  alternates: { canonical: "/danh-muc" },
};

export default async function CategoriesPage() {
  const categories = await getCategories();
  return (
    <>
      <Breadcrumbs steps={[{ name: "Danh mục" }]} />
      <div className="wrap">
        <h1 className="mb-2.5 text-xl font-bold">Tất cả danh mục</h1>
        <div className="grid gap-2.5 md:grid-cols-2">
          {categories.map((category, i) => (
            <section key={category.id} className="rounded-lg bg-card p-3.5">
              <h2 className="text-[15px] font-bold">
                <Link href={`/danh-muc/${category.slug}`} className="hover:text-primary">
                  {category.name}
                </Link>
              </h2>
              <ul className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {category.children.map((child) => (
                  <li key={child.id}>
                    <Link href={`/danh-muc/${child.slug}`} className="flex flex-col items-center gap-1 text-center text-xs leading-tight hover:text-primary">
                      {child.imageUrl && <Image src={child.imageUrl} alt="" width={76} height={76} loading={i < 2 ? "eager" : "lazy"} className="size-[76px] rounded-md object-cover" />}
                      {child.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
