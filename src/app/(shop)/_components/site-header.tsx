import { Phone } from "lucide-react";
import { cookies } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";

import { Logo } from "@/components/logo";
import { AccountLinks } from "@/features/account/components/account-links";
import { getCategories } from "@/features/catalog/server";
import { NotificationLink } from "@/features/content/components/notification-link";
import { getStore } from "@/features/content/server";
import { CartLink } from "@/features/order/components/cart-link";

import { CategoryMenu } from "./category-menu";
import { QUICK_KEYWORDS } from "./quick-keywords";
import { SearchBox } from "./search-box";

export async function SiteHeader() {
  const [store, categories] = await Promise.all([getStore(), getCategories()]);
  return (
    <>
      <a href="#noi-dung" className="sr-only z-50 rounded-md bg-card px-4 py-3 focus:not-sr-only focus:absolute focus:top-1.5 focus:left-2.5">
        Tới nội dung chính
      </a>
      <div className="ring-on-color hidden bg-primary-dark text-xs text-[#d6ebe1] md:block [&_a]:py-1.5 [&_a:hover]:text-highlight-light [&_button]:py-1.5 [&_button:hover]:text-highlight-light">
        <div className="wrap flex min-h-[30px] items-center justify-between gap-5">
          <span className="truncate">{store.address}</span>
          <span className="flex shrink-0 items-center gap-[18px]">
            <Link href="/tai-khoan/bom">Mua theo danh sách</Link>
            <Link href="/tra-cuu-don">Tra cứu đơn</Link>
            <Link href="/chinh-sach/giao-hang">Phí ship</Link>
            <Link href="/chinh-sach/doi-tra">Đổi trả</Link>
            <Link href="/huong-dan">Hướng dẫn</Link>
            <Link href="/ho-tro">Hỗ trợ</Link>
            <Suspense fallback={<AccountLinks />}>
              <SignedInLinks />
            </Suspense>
          </span>
        </div>
      </div>
      {/* Chỉ hàng có ô tìm và giỏ hàng dính lại khi cuộn. Dải bên dưới trôi đi, trả chỗ cho hàng. */}
      <header className="ring-on-color [view-transition-name:dau-trang] sticky top-0 z-30 bg-primary text-white">
        <div className="wrap flex h-14 items-center gap-3 md:h-[60px] lg:gap-[22px]">
          <HomeLink className="max-md:hidden" />
          <CategoryMenu categories={categories} />
          <div className="min-w-0 flex-1">
            <SearchBox />
          </div>
          <a href={`tel:${store.hotline}`} className="hidden h-11 items-center gap-2 text-xs leading-tight whitespace-nowrap hover:text-highlight-light lg:inline-flex">
            <Phone size={23} strokeWidth={1.7} aria-hidden="true" />
            <span>
              Gọi mua hàng
              <br />
              <b className="text-[13px]">{store.hotline}</b>
            </span>
          </a>
          <span className="flex items-center gap-3 lg:gap-4">
            <Suspense fallback={<CartLink />}>
              <VisitorLinks />
            </Suspense>
          </span>
        </div>
      </header>
      <div className="ring-on-color bg-primary text-[#d6ebe1]">
        <div className="wrap flex items-center justify-between pb-2 md:hidden">
          <HomeLink className="text-white" />
          <p className="text-right text-xs leading-tight">
            Bán lẻ từ một con
            <br />
            Giá đã gồm VAT
          </p>
        </div>
        {/* Lề trái bằng logo cộng nút Danh mục, để từ khoá thẳng hàng với ô tìm */}
        <p className="wrap hidden h-[27px] gap-x-4 pl-[340px] text-xs leading-[18px] whitespace-nowrap lg:flex">
          {QUICK_KEYWORDS.slice(0, 10).map((keyword) => (
            <Link key={keyword} href={`/tim-kiem?q=${encodeURIComponent(keyword)}`} className="hover:text-highlight-light">
              {keyword}
            </Link>
          ))}
        </p>
      </div>
    </>
  );
}

const HomeLink = ({ className }: { className: string }) => (
  <Link href="/" aria-label="Bốn Vạch, về trang chủ" className={className}>
    <Logo />
  </Link>
);

// Cookie đăng nhập là HttpOnly nên trình duyệt không đọc được, chỉ server của Next.js thấy.
async function SignedInLinks() {
  return <AccountLinks signedIn={(await cookies()).has("access_token")} />;
}

async function VisitorLinks() {
  const jar = await cookies();
  const isSignedIn = jar.has("access_token");
  return (
    <>
      {isSignedIn && <NotificationLink />}
      <CartLink hasCart={isSignedIn || jar.has("cart_token")} />
    </>
  );
}
