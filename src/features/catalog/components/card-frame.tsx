"use client";

import type { MouseEvent, ReactNode } from "react";

import { rememberOpened } from "../opened-product";

/** Khung ngoài của thẻ hàng: bấm vào link trong thẻ thì nhớ lại món đó cho khung chờ của trang sản phẩm. */
export function CardFrame({ id, name, className, children }: { id: number; name: string; className: string; children: ReactNode }) {
  const remember = (event: MouseEvent<HTMLElement>) => {
    const isNewTab = event.metaKey || event.ctrlKey || event.shiftKey;
    const imageSrc = event.currentTarget.querySelector("img")?.currentSrc;
    if (!isNewTab && imageSrc && event.target instanceof Element && event.target.closest("a")) rememberOpened({ id, name, imageSrc });
  };
  return (
    <article onClickCapture={remember} className={className}>
      {children}
    </article>
  );
}
