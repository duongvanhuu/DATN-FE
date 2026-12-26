/** Khung chờ hai cột như giỏ thật. */
export const CartSkeleton = () => (
  <div aria-hidden="true" className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
    <div className="h-[70dvh] animate-pulse rounded-lg bg-card" />
    <div className="h-80 animate-pulse rounded-lg bg-card max-lg:hidden" />
  </div>
);
