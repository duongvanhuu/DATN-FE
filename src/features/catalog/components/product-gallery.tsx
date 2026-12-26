"use client";

import { cn } from "cn";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { type ReactNode, useEffect, ViewTransition } from "react";

import { useCarousel } from "@/components/use-carousel";
import type { Image as ProductImage, Variant } from "@/lib/api-types";

import { forgetOpened, imageTransition } from "../opened-product";
import { useVariant } from "../use-variant";

export function ProductGallery({ productId, name, images, variants }: { productId: number; name: string; images: ProductImage[]; variants: Variant[] }) {
  const { ref, embla, selected } = useCarousel();
  const { variant } = useVariant(variants);

  useEffect(forgetOpened, []);

  // Đổi sang loại có ảnh riêng thì lật tới ảnh đó
  useEffect(() => {
    const index = images.findIndex((image) => image.variantId !== null && image.variantId === variant?.id);
    if (index >= 0) embla?.scrollTo(index);
  }, [embla, images, variant]);

  if (images.length === 0) return <div className="flex h-[300px] items-center justify-center bg-card text-muted-foreground md:rounded-lg">Chưa có ảnh</div>;
  return (
    <section aria-label="Ảnh sản phẩm" className="bg-card px-3.5 pt-3 pb-4 md:rounded-lg">
      <div className="relative">
        <div ref={ref} className="overflow-hidden">
          <div className="flex">
            {images.map((image, i) => {
              const picture = (
                <Image
                  src={image.url}
                  alt={`${image.alt ?? name}${i > 0 ? `, ảnh ${i + 1}` : ""}`}
                  width={800}
                  height={800}
                  sizes="(max-width: 767px) 100vw, 760px"
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  className="aspect-square h-auto w-full object-contain md:aspect-auto md:h-[380px] lg:h-[430px]"
                />
              );
              return (
                <div key={image.url} className="flex min-w-0 flex-[0_0_100%] justify-center" inert={i !== selected}>
                  {i === 0 ? <ViewTransition {...imageTransition(productId)}>{picture}</ViewTransition> : picture}
                </div>
              );
            })}
          </div>
        </div>
        {images.length > 1 && (
          <>
            <Arrow label="Ảnh trước" className="left-2.5" onClick={() => embla?.scrollPrev()}>
              <ChevronLeft size={22} />
            </Arrow>
            <Arrow label="Ảnh sau" className="right-2.5" onClick={() => embla?.scrollNext()}>
              <ChevronRight size={22} />
            </Arrow>
            <span className="absolute right-2.5 bottom-2 rounded-full bg-foreground/70 px-2.5 text-xs leading-[22px] text-white">
              {selected + 1}/{images.length}
            </span>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto p-0.5 md:justify-center">
          {images.map((image, i) => (
            <button
              key={image.url}
              type="button"
              aria-label={`Xem ảnh ${i + 1}`}
              aria-pressed={i === selected}
              onClick={() => embla?.scrollTo(i)}
              className={cn("shrink-0 rounded-md border bg-card p-0.5 hover:border-primary", i === selected && "border-primary shadow-[0_0_0_1px_var(--primary)]")}
            >
              <Image src={image.url} alt="" width={72} height={72} className="size-[62px] object-cover lg:size-[72px]" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

function Arrow({ label, className, onClick, children }: { label: string; className: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn("absolute top-1/2 hidden h-12 w-10 -translate-y-1/2 items-center justify-center rounded-md bg-foreground/50 text-white hover:bg-foreground/70 md:flex", className)}
    >
      {children}
    </button>
  );
}
