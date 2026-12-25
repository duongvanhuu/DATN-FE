"use client";

import { cn } from "cn";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";

export type Slide = { id: string; title: string; note: string; content: ReactNode };

/** Banner vuốt được, có mục lục ở dưới. Không tự chạy, vì banner tự chạy hay bị bỏ qua và làm khách bấm nhầm. */
export function Banner({ slides }: { slides: Slide[] }) {
  const [ref, embla] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const update = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", update);
    return () => void embla.off("select", update);
  }, [embla]);

  return (
    <section aria-label="Nổi bật" aria-roledescription="băng chuyền" className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg bg-card">
      <div className="relative flex-1">
        <div ref={ref} className="h-full overflow-hidden">
          <div className="flex h-[186px] sm:h-[336px] lg:h-full lg:min-h-[336px]">
            {slides.map((slide, i) => (
              <div key={slide.id} role="group" aria-label={slide.title} inert={i !== selected} className="relative min-w-0 flex-[0_0_100%] overflow-hidden">
                {slide.content}
              </div>
            ))}
          </div>
        </div>
        <Arrow label="Banner trước" className="left-0 rounded-r-lg" onClick={() => embla?.scrollPrev()}>
          <ChevronLeft size={18} strokeWidth={2.4} />
        </Arrow>
        <Arrow label="Banner sau" className="right-0 rounded-l-lg" onClick={() => embla?.scrollNext()}>
          <ChevronRight size={18} strokeWidth={2.4} />
        </Arrow>
      </div>
      <div className="flex">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-pressed={i === selected}
            onClick={() => embla?.scrollTo(i)}
            className={cn(
              "min-h-11 min-w-0 flex-1 border-b-3 border-transparent px-2 py-1 text-xs leading-[1.35] text-[#434b4f] hover:text-primary",
              i === selected && "border-primary text-primary",
            )}
          >
            <b className="block truncate">{slide.title}</b>
            <span className="hidden truncate sm:block">{slide.note}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Arrow({ label, className, onClick, children }: { label: string; className: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn("absolute top-1/2 z-10 hidden h-[52px] w-[30px] -translate-y-1/2 items-center justify-center bg-black/35 text-white hover:bg-black/55 sm:flex", className)}
    >
      {children}
    </button>
  );
}
