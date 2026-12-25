import Image from "next/image";
import Link from "next/link";

import { getCategories } from "@/features/catalog/server";

/** Hai loại đầu của mỗi nhóm, đủ hai hàng mười ô. Điện thoại thì vuốt ngang. */
export async function CategoryGrid() {
  const tiles = (await getCategories()).flatMap((category) => category.children.slice(0, 2)).slice(0, 20);
  return (
    <section aria-labelledby="danh-muc" className="wrap pt-2.5 max-sm:px-0">
      <div className="overflow-hidden bg-card sm:rounded-lg">
        <h2 id="danh-muc" className="px-3.5 py-2.5 text-[15px] font-medium text-muted-foreground uppercase">
          Danh mục
        </h2>
        <ul className="no-scrollbar grid auto-cols-[84px] grid-flow-col grid-rows-2 overflow-x-auto lg:grid-flow-row lg:grid-cols-10 lg:grid-rows-none">
          {tiles.map((category) => (
            <li key={category.id} className="shadow-[0_0_0_0.5px_var(--border)]">
              <Link href={`/danh-muc/${category.slug}`} className="flex h-full flex-col items-center gap-1.5 px-1 py-2.5 text-center text-xs leading-tight hover:text-primary lg:text-[13px]">
                {category.imageUrl && <Image src={category.imageUrl} alt="" width={82} height={82} className="size-14 object-cover lg:size-[82px]" />}
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
