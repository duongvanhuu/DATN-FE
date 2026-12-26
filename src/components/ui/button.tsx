import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const variants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-transparent font-medium whitespace-nowrap transition-[color,background-color,border-color,scale] duration-150 select-none active:scale-[0.97] motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-45 data-disabled:cursor-not-allowed data-disabled:opacity-45 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-white hover:bg-primary-dark",
        buy: "bg-buy text-white hover:bg-buy-dark",
        highlight: "bg-highlight text-foreground hover:bg-highlight-dark",
        outline: "border-primary bg-card text-primary hover:bg-primary hover:text-white",
        plain: "border-input bg-card hover:border-primary hover:text-primary",
        link: "text-link hover:underline",
      },
      size: {
        sm: "h-8 px-3 text-[13px]",
        default: "h-10 px-4",
        lg: "h-12 px-5 text-base",
        icon: "size-10",
        // Dùng trong dòng chữ, không có khung
        inline: "h-auto p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonStyle = VariantProps<typeof variants> & { className?: string };

/** Kiểu nút cho thẻ khác, như `<Link className={buttonVariants({ variant: "buy" })}>`. Lớp truyền vào thắng lớp có sẵn. */
export const buttonVariants = ({ className, ...style }: ButtonStyle = {}) => cn(variants(style), className);

/**
 * Nút bị khoá trong lúc chờ máy chủ thì thêm `focusableWhenDisabled`: nút thường bị khoá là mất tiêu điểm, người dùng bàn phím
 * bấm Enter xong phải Tab lại từ đầu trang.
 */
export function Button({ className, variant, size, ...props }: Omit<ButtonPrimitive.Props, "className"> & ButtonStyle) {
  return <ButtonPrimitive className={buttonVariants({ variant, size, className })} {...props} />;
}
