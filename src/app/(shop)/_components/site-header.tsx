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
      <a href="#noi-dung" className="sr-only z-50 rounded-md bg-card px-4 py-2.5 focus:not-sr-only focus:absolute focus:top-1.5 focus:left-2.5">
        Tới nội dung chính
      </a>
      <div className="hidden bg-primary-dark text-xs text-[#d6ebe1] md:block [&_a:hover]:text-[#ffe08a] [&_button:hover]:text-[#ffe08a]">
        <div className="wrap flex min-h-[30px] items-center justify-between gap-5">
          <span className="truncate">{store.address}</span>
          <span className="flex shrink-0 items-center gap-[18px]">
            <Link href="/tai-khoan/bom">Mua theo danh sách</Link>
            <Link href="/tra-cuu-don">Tra cứu đơn</Link>
            <Link href="/chinh-sach/giao-hang">Phí ship</Link>
            <Link href="/chinh-sach/doi-tra">Đổi trả</Link>
            <Link href="/ho-tro">Hỗ trợ</Link>
            <Suspense fallback={<AccountLinks />}>
              <SignedInLinks />
            </Suspense>
          </span>
        </div>
      </div>
      <header className="bg-primary text-white">
        <div className="wrap flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-2.5 pb-2 lg:flex-nowrap lg:items-start lg:gap-x-[22px] lg:pt-3">
          <Link href="/" aria-label="Bốn Vạch, về trang chủ" className="order-3 lg:order-none lg:pt-0.5">
            <Logo />
          </Link>
          <p className="order-4 ml-auto text-right text-xs leading-tight text-[#d6ebe1] md:hidden">
            Bán lẻ từ một con
            <br />
            Giá đã gồm VAT
          </p>
          <CategoryMenu categories={categories} />
          <div className="order-1 min-w-0 flex-[1_1_calc(100%-60px)] md:basis-[calc(100%-120px)] lg:order-none lg:flex-1">
            <SearchBox />
            <p className="mt-[7px] hidden h-[18px] flex-wrap gap-x-3.5 overflow-hidden text-xs leading-[18px] text-[#d6ebe1] lg:flex">
              {QUICK_KEYWORDS.map((keyword) => (
                <Link key={keyword} href={`/tim-kiem?q=${encodeURIComponent(keyword)}`} className="hover:text-[#ffe08a]">
                  {keyword}
                </Link>
              ))}
            </p>
          </div>
          <a href={`tel:${store.hotline}`} className="hidden h-11 items-center gap-2 text-xs leading-tight whitespace-nowrap hover:text-[#ffe08a] lg:inline-flex">
            <Phone size={23} strokeWidth={1.7} aria-hidden="true" />
            <span>
              Gọi mua hàng
              <br />
              <b className="text-[13px]">{store.hotline}</b>
            </span>
          </a>
          <span className="order-2 flex items-center gap-3 lg:order-none lg:gap-4">
            <Suspense fallback={<CartLink />}>
              <VisitorLinks />
            </Suspense>
          </span>
        </div>
      </header>
    </>
  );
}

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
