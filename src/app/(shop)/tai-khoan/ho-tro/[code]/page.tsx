import type { Metadata } from "next";
import { Suspense } from "react";

import { SectionSkeleton } from "@/features/account/components/section";
import { SignedInOnly } from "@/features/account/components/signed-in-only";
import { MyTicket } from "@/features/content/components/my-ticket";

export const metadata: Metadata = { title: "Yêu cầu hỗ trợ" };

type Props = PageProps<"/tai-khoan/ho-tro/[code]">;

export default function MyTicketPage({ params }: Props) {
  return (
    <Suspense fallback={<SectionSkeleton />}>
      <Ticket params={params} />
    </Suspense>
  );
}

/** Email và chuông thông báo trỏ vào đây. Chưa đăng nhập thì đăng nhập xong quay lại đúng yêu cầu này. */
async function Ticket({ params }: Pick<Props, "params">) {
  const { code } = await params;
  return (
    <SignedInOnly path={`/tai-khoan/ho-tro/${code}`}>
      <MyTicket key={code} code={code} />
    </SignedInOnly>
  );
}
