import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export const BackToProducts = () => (
  <Link href="/admin/san-pham" className={buttonVariants({ variant: "link", size: "inline" })}>
    Về danh sách
  </Link>
);
