import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { getStore } from "@/features/content/server";
import { METHODS } from "@/features/order/components/payment-section";
import { earnText, spendText } from "@/features/promotion/point-rules";
import { formatMoney } from "@/lib/format";

export const metadata: Metadata = {
  title: "Hướng dẫn mua hàng",
  description: "Cách tìm linh kiện theo mã và trị số, đọc bảng giá theo số lượng, đặt hàng không cần tài khoản, chuyển khoản, theo dõi, huỷ và trả hàng ở Bốn Vạch.",
  alternates: { canonical: "/huong-dan" },
};

const SECTIONS = [
  { id: "tim-hang", title: "Tìm đúng linh kiện" },
  { id: "gia-so-luong", title: "Loại hàng và giá theo số lượng" },
  { id: "dat-hang", title: "Đặt hàng" },
  { id: "thanh-toan", title: "Thanh toán" },
  { id: "theo-doi", title: "Theo dõi đơn" },
  { id: "huy-tra", title: "Huỷ đơn, trả hàng" },
  { id: "danh-sach", title: "Mua theo danh sách linh kiện" },
  { id: "diem", title: "Điểm tích luỹ" },
  { id: "can-giup", title: "Cần người giúp" },
] as const;

/** Trang trợ giúp. Chỉ viết những gì web làm được thật, số liệu lấy từ cấu hình cửa hàng chứ không gõ cứng. */
export default async function GuidePage() {
  const store = await getStore();
  return (
    <>
      <Breadcrumbs steps={[{ name: "Hướng dẫn mua hàng" }]} />
      <div className="wrap">
      <h1 className="mb-3 text-xl font-bold">Hướng dẫn mua hàng</h1>
      <div className="flex flex-col divide-y rounded-lg bg-card md:flex-row md:items-start md:divide-y-0">
        <nav aria-label="Các mục hướng dẫn" className="shrink-0 py-1.5 md:sticky md:top-18 md:w-[222px]">
          {SECTIONS.map(({ id, title }) => (
            <a key={id} href={`#${id}`} className="block px-4 py-2 text-[13px] hover:text-primary">
              {title}
            </a>
          ))}
        </nav>
        <article className="min-w-0 flex-1 px-5 pt-3 pb-6 md:border-l">
          <div className="rich-text max-w-[70ch]">
            <p>Mỗi mục dưới đây trả lời một câu hỏi khách hay gặp. Không thấy câu của bạn thì xem mục cuối.</p>

            <Part id="tim-hang">
              <p>Gõ vào ô tìm ở đầu trang một trong ba thứ:</p>
              <ul>
                <li>
                  <b>Trị số:</b> <code>10k</code>, <code>4k7</code>, <code>4.7k</code>, <code>220Ω</code>. Viết kiểu nào cũng ra cùng một loại, và kết quả trỏ thẳng tới loại có trị số đó.
                </li>
                <li>
                  <b>Mã linh kiện:</b> <code>HC-SR04</code> hay <code>HCSR04</code> đều được, có hay không có gạch nối.
                </li>
                <li>
                  <b>Tên hàng:</b> <code>cảm biến siêu âm</code>, <code>arduino uno</code>. Gõ nhầm vài chữ thì web gợi ý từ gần đúng.
                </li>
              </ul>
              <p>
                Chưa biết mã thì vào <Link href="/danh-muc">danh mục</Link>, chọn nhóm hàng rồi lọc theo thông số, khoảng giá, thương hiệu, hoặc chỉ xem hàng đang giảm giá.
              </p>
            </Part>

            <Part id="gia-so-luong">
              <p>
                Một sản phẩm có thể có nhiều loại, ví dụ điện trở có hàng chục trị số. Chọn loại ở trang sản phẩm trước khi cho vào giỏ. Loại đã hết hàng bị gạch và ghi rõ &ldquo;hết hàng&rdquo;, bạn để lại email
                để được báo khi có hàng lại.
              </p>
              <p>
                Nhiều món có <b>giá theo số lượng</b>: mua càng nhiều, giá mỗi cái càng thấp. Bảng giá nằm ngay dưới giá bán, mức đang áp dụng được tô màu, và web nhắc bạn cần thêm bao nhiêu cái để xuống mức kế
                tiếp. Vài món chỉ bán theo bội số (10 cái, 100 cái); gõ số lẻ thì web tự làm tròn theo bội số đó.
              </p>
            </Part>

            <Part id="dat-hang">
              <ol>
                <li>
                  Mở <Link href="/gio-hang">giỏ hàng</Link>. Giỏ và form đặt hàng nằm chung một trang. Bỏ dấu chọn ở món nào thì món đó ở lại giỏ cho lần sau.
                </li>
                <li>Chọn giao tận nơi hoặc tới cửa hàng lấy, rồi điền người nhận. Phí giao và ngày nhận dự kiến hiện ra ngay khi bạn chọn xong tỉnh và phường.</li>
                <li>Có mã giảm giá thì nhập ở cột bên phải. Mỗi đơn dùng một mã.</li>
                <li>Cần hoá đơn VAT cho công ty thì đánh dấu &ldquo;Xuất hoá đơn công ty&rdquo; và điền mã số thuế.</li>
                <li>Bấm Đặt hàng. Bạn nhận một email có mã đơn và đường dẫn xem đơn.</li>
              </ol>
              <p>
                Đặt hàng <b>không cần tài khoản</b>. Có tài khoản thì web nhớ địa chỉ, cho xem lại mọi đơn và tích điểm.
                {store.freeShippingThreshold !== null && ` Đơn từ ${formatMoney(store.freeShippingThreshold)} được miễn phí giao hàng.`}
              </p>
            </Part>

            <Part id="thanh-toan">
              <p>Cửa hàng đang nhận các cách sau. Web chỉ bày ra cách dùng được với đơn của bạn.</p>
              <ul>
                {store.paymentMethods.map((method) => (
                  <li key={method}>
                    <b>{METHODS[method].title}:</b> {PAYMENT_NOTES[method]}
                  </li>
                ))}
              </ul>
              <p>
                Đơn phải trả trước mà quá hạn chưa trả thì tự huỷ, hàng được nhả cho người khác. Hạn trả ghi trong email và ở trang đơn. Chi tiết ở <Link href="/chinh-sach/thanh-toan">chính sách thanh toán</Link>
                .
              </p>
            </Part>

            <Part id="theo-doi">
              <ul>
                <li>
                  <b>Có tài khoản:</b> vào <Link href="/tai-khoan/don-hang">Tài khoản, Đơn hàng</Link>.
                </li>
                <li>
                  <b>Không có tài khoản:</b> bấm đường dẫn trong email đặt hàng, hoặc vào <Link href="/tra-cuu-don">Tra cứu đơn hàng</Link>, nhập mã đơn (bắt đầu bằng DH) và số điện thoại đã đặt.
                </li>
              </ul>
              <p>Trang đơn cho biết đơn đang ở bước nào, mã vận đơn khi hàng đã đi, và số tiền bạn trả lúc nhận.</p>
            </Part>

            <Part id="huy-tra">
              <p>
                Ở trang đơn có nút <b>Huỷ đơn</b> khi cửa hàng chưa xác nhận. Đã xác nhận rồi thì nút đổi thành <b>Xin huỷ đơn</b>: cửa hàng xem và trả lời qua email. Tiền đã trả được hoàn lại.
              </p>
              <p>
                Nhận hàng rồi mà muốn trả, bấm <b>Trả hàng</b> ở trang đơn, chọn món và ghi lý do. Điều kiện và thời hạn ở <Link href="/chinh-sach/doi-tra">chính sách kiểm hàng, đổi trả</Link>; hàng lỗi xem thêm{" "}
                <Link href="/chinh-sach/bao-hanh">bảo hành</Link>.
              </p>
            </Part>

            <Part id="danh-sach">
              <p>
                Làm mạch và đã có danh sách linh kiện (BOM)? Vào <Link href="/tai-khoan/bom">Danh sách linh kiện</Link>, tải lên file <code>.xlsx</code> hoặc <code>.csv</code> xuất từ KiCad, Altium, EasyEDA hay tự gõ
                bằng Excel. Web tìm món tương ứng cho từng dòng, bạn xem lại, sửa dòng nào chưa đúng rồi cho tất cả vào giỏ một lần. Việc này cần đăng nhập để danh sách được lưu lại.
              </p>
            </Part>

            <Part id="diem">
              <p>
                {earnText(store.loyalty)} {spendText(store.loyalty)} Số điểm đang có và lịch sử cộng trừ ở <Link href="/tai-khoan/diem">Tài khoản, Điểm tích luỹ</Link>.
              </p>
            </Part>

            <Part id="can-giup">
              <ul>
                <li>
                  Hỏi về một món cụ thể: dùng phần <b>Hỏi đáp</b> ở cuối trang sản phẩm, người mua sau cũng đọc được câu trả lời.
                </li>
                <li>
                  Hỏi về đơn hàng hoặc khiếu nại: gửi ở <Link href="/ho-tro">Hỏi đáp, khiếu nại</Link>, không cần đăng nhập.
                </li>
                <li>
                  Cần gấp: gọi <a href={`tel:${store.hotline}`}>{store.hotline}</a>.
                </li>
              </ul>
            </Part>
          </div>
        </article>
      </div>
      </div>
    </>
  );
}

const PAYMENT_NOTES: Record<keyof typeof METHODS, string> = {
  COD: "kiểm hàng rồi trả tiền mặt cho người giao.",
  CASH: "trả tiền mặt khi tới cửa hàng lấy hàng.",
  BANK_TRANSFER: "đặt xong web hiện mã QR, quét bằng app ngân hàng. Giữ nguyên nội dung chuyển khoản để cửa hàng biết tiền của đơn nào. Thông tin chuyển khoản cũng có trong email.",
  VNPAY: "web đưa bạn sang trang VNPAY để trả bằng thẻ ATM, Visa hoặc QR, xong thì tự quay lại.",
  MOMO: "web mở MoMo để bạn xác nhận, xong thì tự quay lại.",
};

function Part({ id, children }: { id: (typeof SECTIONS)[number]["id"]; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{SECTIONS.find((section) => section.id === id)?.title}</h2>
      {children}
    </section>
  );
}
