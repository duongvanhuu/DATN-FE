"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { useCan } from "@/features/account/hooks";

import { DOC_TYPE, DOC_TYPES } from "../stock-doc";

export function NewDocLinks() {
  if (!useCan("inventory.write")) return null;
  return (
    <span className="flex flex-wrap gap-2">
      {DOC_TYPES.map((type) => (
        <Link key={type} href={`/admin/phieu-kho/moi?loai=${type}`} className={buttonVariants({ variant: type === "PURCHASE" ? "default" : "plain" })}>
          {DOC_TYPE[type]}
        </Link>
      ))}
    </span>
  );
}
