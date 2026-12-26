import type { Metadata } from "next";
import { Suspense } from "react";

import { movedOrNotFound } from "@/features/content/server";

type Props = PageProps<"/[...path]">;

export const generateMetadata = (props: Props): Promise<Metadata> => findNewPlace(props);

/** Mọi địa chỉ không khớp trang nào. Link từ web cũ hoặc trang đã xoá thì chuyển sang chỗ mới, xem trang quản trị "Chuyển hướng link cũ". */
export default function UnknownPage(props: Props) {
  return (
    <Suspense>
      <NewPlace {...props} />
    </Suspense>
  );
}

const NewPlace = (props: Props) => findNewPlace(props);

const findNewPlace = async ({ params, searchParams }: Props) => movedOrNotFound(`/${(await params).path.join("/")}`, searchParams);
