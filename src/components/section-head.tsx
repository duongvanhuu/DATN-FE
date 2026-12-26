import { cn } from "cn";
import Link from "next/link";
import type { ReactNode } from "react";

/*
 * Cả web chỉ có hai kiểu tiêu đề mục, và kiểu nào cũng nằm trong mặt trắng cùng nội dung của nó.
 * Tiêu đề trang (h1) không dùng hai kiểu này: nó luôn đứng ngoài, trên nền xám, ngay dưới đường dẫn.
 */

type RailProps = {
  title: string;
  /** Bấm vào nhãn thì tới đâu */
  href?: string;
  /** Lớp cho phần bên phải nhãn, ví dụ để điện thoại đẩy các tab xuống dòng riêng */
  className?: string;
  children?: ReactNode;
};

/** Cho mọi dãy hàng: nhãn cắt xiên, kẻ dưới, bên phải là link hoặc tab. */
export function RailHead({ title, href, className, children }: RailProps) {
  return (
    <div className="flex flex-wrap items-end border-b-2 border-primary">
      <h2 className="ring-on-color bg-primary py-[7px] pr-[34px] pl-4 text-[17px] leading-[22px] font-bold text-white [clip-path:polygon(0_0,calc(100%-20px)_0,100%_100%,0_100%)]">
        {href ? <Link href={href}>{title}</Link> : title}
      </h2>
      {/* Không có gì bên phải thì khỏi dựng ô: nhãn dài ở điện thoại sẽ đẩy ô trống xuống thành một dải trắng */}
      {children && <div className={cn("flex h-9 min-w-0 flex-1 items-center justify-end gap-4 overflow-hidden px-3 text-[13px] whitespace-nowrap", className)}>{children}</div>}
    </div>
  );
}

type Props = { title: ReactNode; id?: string; description?: ReactNode; action?: ReactNode; className?: string };

/**
 * Cho mục nội dung: thông số, mô tả, hỏi đáp, các mục ở tài khoản.
 * Trang quản trị cũng dùng `Section` của tài khoản, nên đường kẻ và cỡ chữ lớn chỉ áp ở cửa hàng (`shop:`).
 */
export function SectionHead({ title, id, description, action, className }: Props) {
  return (
    // Mục chỉ có tiêu đề, bên dưới không còn gì thì khỏi kẻ
    <div className={cn("flex flex-wrap items-start justify-between gap-x-4 gap-y-2 shop:border-b shop:pb-2.5 shop:has-[+div:empty]:border-b-0 shop:has-[+div:empty]:pb-0", className)}>
      <div className="min-w-0 flex-1 basis-56">
        <h2 id={id} className="text-base font-bold shop:text-[17px] shop:leading-6">
          {title}
        </h2>
        {description && <p className="mt-0.5 max-w-xl text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}
