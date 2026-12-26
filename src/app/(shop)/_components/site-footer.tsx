import Link from "next/link";

import { getStore } from "@/features/content/server";
import { POLICIES } from "@/features/content/policies";
import type { StoreInfo } from "@/lib/api-types";

const PAYMENT_LABELS: Record<StoreInfo["paymentMethods"][number], string> = {
  COD: "Tiền mặt khi nhận",
  BANK_TRANSFER: "Chuyển khoản QR",
  VNPAY: "VNPAY",
  MOMO: "MoMo",
  CASH: "Trả tại cửa hàng",
};

const POLICY_LINKS = POLICIES.map(({ slug, label }) => ({ href: `/chinh-sach/${slug}`, label }));

export async function SiteFooter() {
  const store = await getStore();
  return (
    <footer className="mt-4 border-t-[3px] border-primary bg-card text-[13px]">
      <div className="wrap flex flex-wrap gap-x-9 gap-y-6 pt-6 pb-5">
        <div className="flex-[1_1_300px]">
          <p className="text-xl font-black text-primary">{store.name}</p>
          <p className="mt-1 leading-relaxed">
            {store.taxCode && (
              <>
                Mã số thuế: {store.taxCode}
                <br />
              </>
            )}
            Cửa hàng: {store.address}
            <br />
            Gọi mua hàng: <a href={`tel:${store.hotline}`} className="font-bold">{store.hotline}</a>
            <br />
            Email: <a href={`mailto:${store.email}`} className="text-link hover:underline">{store.email}</a>
          </p>
        </div>
        <FooterLinks title="Mua hàng" links={[{ href: "/huong-dan", label: "Hướng dẫn mua hàng" }, { href: "/tai-khoan/bom", label: "Mua theo danh sách linh kiện" }, { href: "/tra-cuu-don", label: "Tra cứu đơn hàng" }, { href: "/ho-tro", label: "Hỏi đáp, khiếu nại" }, ...POLICY_LINKS.slice(0, 4)]} />
        <FooterLinks title="Chính sách" links={POLICY_LINKS.slice(4)} />
        <div className="flex-[1_1_240px]">
          <h2 className="mb-1.5 text-sm font-bold">Thanh toán</h2>
          <ul className="flex flex-wrap gap-1.5">
            {store.paymentMethods.map((method) => (
              <li key={method} className="rounded-md border px-2 py-1 text-xs font-medium">
                {PAYMENT_LABELS[method]}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-muted-foreground">Giá đã gồm VAT. Đặt hàng không cần tài khoản.</p>
        </div>
      </div>
      <div className="bg-background">
        <p className="wrap flex flex-wrap gap-x-3 pt-3 pb-4 text-xs text-muted-foreground max-lg:pb-20">
          <span>Website đồ án tốt nghiệp. Giá, tồn kho, lượt bán và điểm đánh giá là số minh hoạ.</span>
          <Link href="/nguon-anh" className="underline">
            Nguồn ảnh
          </Link>
        </p>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div className="flex-[1_1_150px] md:flex-[0_0_170px]">
      <h2 className="mb-1.5 text-sm font-bold">{title}</h2>
      <ul>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="inline-block py-1 hover:text-primary">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
