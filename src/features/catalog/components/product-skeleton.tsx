"use client";

import { cn } from "cn";
import { useState, ViewTransition } from "react";

import { getOpened, imageTransition } from "../opened-product";

const PULSE = "animate-pulse rounded-sm bg-muted";
const IMAGE = "aspect-square w-full md:aspect-auto md:h-[420px] lg:h-[540px]";

/** Khung chờ trang sản phẩm, xếp đúng chỗ như trang thật để không nhảy. @param layout lưới của trang thật */
export function ProductSkeleton({ layout }: { layout: string }) {
  const [opened] = useState(getOpened);
  return (
    <div aria-hidden="true" className="min-h-dvh">
      <div className="wrap pt-3 pb-2">
        <div className={cn(PULSE, "my-[3px] h-3.5 w-52")} />
      </div>
      <div className={layout}>
        <div className="max-md:order-2 max-md:-mb-3 max-md:bg-card max-md:px-4 max-md:pt-3 md:col-span-2 md:pb-3">
          {opened ? <p className="text-lg leading-snug font-bold md:text-[21px]">{opened.name}</p> : <div className={cn(PULSE, "my-1 h-5 w-3/5 md:bg-border")} />}
          <div className={cn(PULSE, "mt-2 mb-1 h-3 w-40 md:bg-border")} />
        </div>
        <div className="bg-card px-4 pt-3 pb-4 max-md:order-1 md:rounded-t-lg">
          {opened ? (
            <ViewTransition {...imageTransition(opened.id)}>
              <div className={cn(IMAGE, "bg-contain bg-center bg-no-repeat")} style={{ backgroundImage: `url("${opened.imageSrc}")` }} />
            </ViewTransition>
          ) : (
            <div className={cn(IMAGE, "animate-pulse bg-muted")} />
          )}
          <div className="mt-3 h-[66px] lg:h-[76px]" />
        </div>
        <div className="flex h-[640px] flex-col gap-4 bg-card px-4 pt-4 max-md:order-3 md:rounded-lg">
          <div className={cn(PULSE, "h-3 w-28")} />
          <div className={cn(PULSE, "h-9 w-40")} />
          <div className={cn(PULSE, "h-32")} />
          <div className={cn(PULSE, "h-11")} />
        </div>
      </div>
    </div>
  );
}
