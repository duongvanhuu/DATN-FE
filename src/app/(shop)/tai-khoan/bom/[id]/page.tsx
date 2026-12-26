import type { Metadata } from "next";
import { Suspense } from "react";

import { SectionSkeleton } from "@/features/account/components/section";
import { SignedInOnly } from "@/features/account/components/signed-in-only";

import { MyBom } from "./_components/my-bom";

export const metadata: Metadata = { title: "Xem lại danh sách linh kiện" };

type Props = PageProps<"/tai-khoan/bom/[id]">;

export default function BomPage({ params }: Props) {
  return (
    <Suspense fallback={<SectionSkeleton />}>
      <Review params={params} />
    </Suspense>
  );
}

async function Review({ params }: Pick<Props, "params">) {
  const { id } = await params;
  return (
    <SignedInOnly path={`/tai-khoan/bom/${id}`}>
      <MyBom key={id} id={Number(id)} />
    </SignedInOnly>
  );
}
