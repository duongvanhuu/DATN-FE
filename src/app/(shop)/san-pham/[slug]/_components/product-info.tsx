import type { Document, SpecValue } from "@/lib/api-types";

export function Specs({ specs }: { specs: SpecValue[] }) {
  return (
    <section className="bg-card px-4 pt-3.5 pb-4 lg:rounded-lg">
      <h2 className="text-[17px] font-bold">Thông số kỹ thuật</h2>
      <dl className="mt-2.5 grid border-t border-l sm:grid-cols-2 xl:grid-cols-3">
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
    <section className="bg-card px-4 pt-3.5 pb-4 lg:rounded-lg">
      <h2 className="text-[17px] font-bold">Tài liệu</h2>
      <ul className="mt-2.5 flex flex-wrap gap-2">
        {documents.map((document) => {
          const { label, color } = DOCUMENT_TYPES[document.type];
          return (
            <li key={document.url}>
              <a href={document.url} target="_blank" rel="noopener" className="inline-flex min-h-9 items-center gap-2 rounded-md border border-[#c9d1cd] pr-3 pl-2 text-[13px] hover:border-primary hover:text-primary max-sm:min-h-11">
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
