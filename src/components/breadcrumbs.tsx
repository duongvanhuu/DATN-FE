import Link from "next/link";
import { Fragment } from "react";

import { SITE_URL } from "@/lib/site-url";

import { JsonLd } from "./json-ld";

type Step = { name: string; href?: string };

/** Đường dẫn từ trang chủ. Mục cuối là trang đang xem, không có link. */
export function Breadcrumbs({ steps }: { steps: Step[] }) {
  const all: Step[] = [{ name: "Trang chủ", href: "/" }, ...steps];
  return (
    <nav aria-label="Đường dẫn" className="wrap pt-2.5 pb-2 text-[13px] text-muted-foreground">
      {all.map((step, i) => (
        <Fragment key={step.name}>
          {i > 0 && <span aria-hidden="true"> › </span>}
          {step.href ? (
            <Link href={step.href} className="text-link hover:underline">
              {step.name}
            </Link>
          ) : (
            <span aria-current="page">{step.name}</span>
          )}
        </Fragment>
      ))}
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: all.map((step, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: step.name,
            ...(step.href && { item: SITE_URL + step.href }),
          })),
        }}
      />
    </nav>
  );
}
