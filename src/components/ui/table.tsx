import { cn } from "cn";
import type { ComponentProps } from "react";

/** Bảng dày cho trang quản trị. Màn hẹp thì cuộn ngang trong khung, không đẩy rộng cả trang; mép có bóng mờ là còn cột bị khuất. */
export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    // `relative`: chữ `sr-only` trong bảng nằm lại trong khung cuộn, không đẩy rộng trang
    <div className="scroll-hint relative overflow-x-auto rounded-lg">
      <table
        className={cn(
          "w-full border-collapse text-left [&_td]:border-t [&_td]:px-3 [&_td]:py-2 [&_th]:px-3 [&_th]:py-2.5 [&_th]:text-[13px] [&_th]:font-medium [&_th]:whitespace-nowrap [&_th]:text-muted-foreground",
          className,
        )}
        {...props}
      />
    </div>
  );
}
