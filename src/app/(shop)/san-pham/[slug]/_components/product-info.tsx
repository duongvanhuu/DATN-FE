import Link from "next/link";

import type { BundlePart, Document, ProductDetail, SpecValue } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

/** Bộ có nhiều loại, như cơ bản và nâng cao, thì mỗi loại một danh sách. */
export function BundleContents({ product: { bundleItems, variants } }: { product: ProductDetail }) {
  const kits = variants.map((variant) => ({ ...variant, parts: bundleItems.filter((part) => part.bundleVariantId === variant.id) })).filter(({ parts }) => parts.length > 0);
  return (
    <section className="bg-card px-4 pt-4 pb-4 md:rounded-lg">
      <h2 className="text-[17px] font-bold">Trong bộ có gì</h2>
      {kits.map(({ id, name, parts }) => (
        <div key={id} className="mt-3">
          {kits.length > 1 && <h3 className="mb-1.5 font-medium">{name}</h3>}
          <table className="w-full border-t">
            <thead className="sr-only">
              <tr>
                <th scope="col">Món</th>
                <th scope="col">Số lượng</th>
              </tr>
            </thead>
            <tbody>
              {parts.map((part) => (
                <Part key={part.componentVariantId} {...part} />
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </section>
  );
}

function Part({ slug, name, variantName, quantity }: BundlePart) {
  return (
    <tr className="border-b">
      <td className="py-2 pr-3">
        {slug ? (
          <Link href={`/san-pham/${slug}`} className="hover:text-primary hover:underline">
            {name}
          </Link>
        ) : (
          name
        )}
        {variantName && <span className="block text-[13px] text-muted-foreground">{variantName}</span>}
      </td>
      <td className="py-2 text-right align-top font-medium whitespace-nowrap tabular-nums">× {formatNumber(quantity)}</td>
    </tr>
  );
}

export function Specs({ specs }: { specs: SpecValue[] }) {
  return (
    <section className="bg-card px-4 pt-4 pb-4 md:rounded-lg">
      <h2 className="text-[17px] font-bold">Thông số kỹ thuật</h2>
      <dl className="mt-3 grid border-t border-l sm:grid-cols-2 xl:grid-cols-3">
        {specs.map((spec) => (
          <div key={spec.code} className="border-r border-b px-3 py-2 max-sm:flex max-sm:justify-between max-sm:gap-3">
            <dt className="text-[13px] text-muted-foreground">{spec.name}</dt>
            <dd className="font-medium max-sm:text-right">{spec.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const DOCUMENT_TYPES: Record<Document["type"], { label: string; color: string }> = {
  DATASHEET: { label: "PDF", color: "#d0241b" },
  MANUAL: { label: "PDF", color: "#d0241b" },
  SCHEMATIC: { label: "Sơ đồ", color: "#0e7c7b" },
  SOURCE_CODE: { label: "Code", color: "#1d5fa8" },
  VIDEO: { label: "Video", color: "#7a3e9d" },
};

export function Documents({ documents }: { documents: Document[] }) {
  return (
    <section className="bg-card px-4 pt-4 pb-4 md:rounded-lg">
      <h2 className="text-[17px] font-bold">Tài liệu</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {documents.map((document) => {
          const { label, color } = DOCUMENT_TYPES[document.type];
          return (
            <li key={document.url}>
              <a href={document.url} target="_blank" rel="noopener" className="inline-flex min-h-9 items-center gap-2 rounded-md border border-line pr-3 pl-2 text-[13px] hover:border-primary hover:text-primary max-sm:min-h-11">
                <b className="rounded-sm px-1.5 text-[11px] leading-[18px] text-white" style={{ backgroundColor: color }}>
                  {label}
                </b>
                {document.title}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
