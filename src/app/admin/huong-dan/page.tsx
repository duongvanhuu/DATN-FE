import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Hướng dẫn" };
export const instant = false;

const SECTIONS = [
  { id: "tinh-hinh", title: "Xem tình hình cửa hàng" },
  { id: "don-hang", title: "Xử lý một đơn từ đầu tới cuối" },
  { id: "tai-quay", title: "Bán tại quầy" },
  { id: "tien-ve", title: "Khách báo đã chuyển khoản" },
  { id: "huy-hoan", title: "Huỷ đơn và hoàn tiền" },
  { id: "tra-hang", title: "Khách trả hàng" },
  { id: "nhap-kho", title: "Nhập hàng vào kho" },
  { id: "gia", title: "Đổi giá, thêm sản phẩm" },
  { id: "ai-lam-gi", title: "Ai đã làm gì" },
] as const;

/** Trang trợ giúp cho nhân viên. Tên nút viết đúng như trên màn hình, để tìm bằng Ctrl+F cũng ra. */
export default function AdminGuidePage() {
  return (
    <>
      <AdminHeading title="Hướng dẫn" />
      <div className="flex flex-col gap-3 xl:flex-row xl:items-start">
        <nav aria-label="Các mục hướng dẫn" className="shrink-0 rounded-lg bg-card py-1.5 xl:sticky xl:top-3 xl:w-64">
          {SECTIONS.map(({ id, title }) => (
            <a key={id} href={`#${id}`} className="block px-4 py-2 text-[13px] hover:text-primary">
              {title}
            </a>
          ))}
        </nav>
        <article className="rich-text min-w-0 flex-1 rounded-lg bg-card px-5 pt-1 pb-6">
          <div className="max-w-[72ch]">
            <Part id="tinh-hinh">
              <p>
                <Link href="/admin">Tổng quan</Link> để nhìn mỗi ngày. Dải <b>Cần làm</b> chỉ nêu việc đang chờ, bấm vào là mở đúng danh sách. Bên dưới, chọn Hôm nay, Tuần này, Tháng này, Quý này, Năm nay hoặc Tuỳ
                chọn, rồi chọn so với kỳ trước hay cùng kỳ năm trước. Bấm vào một con số để vẽ biểu đồ của số đó. <b>Hàng đang lên, đang xuống</b> so lượng khách đặt của hai kỳ, <b>Sắp hết hàng</b> xếp món gấp nhất lên
                trên.
              </p>
              <p>
                <Link href="/admin/bao-cao">Phân tích</Link> để đánh giá kỹ hơn, có bốn thẻ: <b>Doanh thu</b> (theo ngày, tuần, tháng, quý, năm), <b>Sản phẩm</b>, <b>Tồn kho</b> (hàng lâu không ai đặt và tiền đang đọng
                ở đó) và <b>Đơn và khách</b>. Bảng số tải được về máy để mở bằng Excel.
              </p>
              <p>
                Số bên cạnh Đơn hàng, Trả hàng, Hỗ trợ khách, Tồn kho là số việc đang chờ. Chuông ở thanh trên báo món sắp hết vào mỗi sáng. Ở <Link href="/admin/ton-kho">Tồn kho</Link>, cột <b>Có thể bán</b> là số còn
                lại sau khi trừ hàng đã giữ cho đơn, cột <b>Bán 30 ngày</b> giúp đoán nên nhập bao nhiêu.
              </p>
            </Part>

            <Part id="don-hang">
              <p>
                Mở <Link href="/admin/don-hang">Đơn hàng</Link>. Trang đơn luôn có một nút lớn là việc phải làm tiếp theo, bấm lần lượt:
              </p>
              <ol>
                <li>
                  <b>Xác nhận đơn.</b> Hàng đã được giữ từ lúc khách đặt.
                </li>
                <li>
                  <b>Đóng gói xong.</b> In phiếu bằng nút In phiếu đóng gói. Sau bước này khách không tự xin huỷ được nữa.
                </li>
                <li>
                  <b>Tạo vận đơn</b> (đơn giao tận nơi). Cân nặng được điền sẵn theo khai báo của hàng, cân lại gói thật rồi sửa nếu lệch. Gửi qua hãng thì chép mã của hãng vào.
                </li>
                <li>
                  <b>Giao hàng đi.</b> Lúc này mới trừ tồn kho, khách nhận email kèm mã vận đơn.
                </li>
                <li>
                  <b>Đã giao xong</b>, hoặc <b>Khách đã lấy hàng</b> với đơn tới lấy. Đơn trả khi nhận thì bấm nút này cũng là xác nhận đã cầm tiền.
                </li>
              </ol>
              <p>Ở danh sách, đánh dấu nhiều đơn rồi bấm Xác nhận hoặc Đóng gói xong để làm một lượt. Ba tab đầu có số đơn đang chờ.</p>
            </Part>

            <Part id="tai-quay">
              <p>
                Vào <Link href="/admin/don-hang/moi">Đơn hàng, Tạo đơn</Link>. Gõ hoặc quét mã hàng, số lượng mặc định là 1. Chọn Lấy tại cửa hàng và Tiền mặt tại cửa hàng thì có nút <b>Tạo đơn và giao ngay</b>: dùng
                khi khách đã trả tiền và cầm hàng về, đơn được ghi là đã giao và hàng trừ kho luôn. Khách đặt qua điện thoại, lấy sau thì bấm Tạo đơn.
              </p>
            </Part>

            <Part id="tien-ve">
              <ol>
                <li>
                  Vào <Link href="/admin/thanh-toan">Thanh toán</Link>, gõ mã đơn hoặc mã giao dịch trên sao kê vào ô tìm.
                </li>
                <li>
                  Đối chiếu số tiền với sao kê ngân hàng rồi bấm <b>Ghi nhận tiền</b>, nhập mã giao dịch. Một mã giao dịch chỉ dùng được cho một đơn.
                </li>
                <li>
                  Khoản trả qua VNPAY, MoMo đang chờ thì bấm <b>Hỏi lại cổng</b>, hệ thống tự hỏi và ghi kết quả.
                </li>
              </ol>
              <p>Khách chuyển thiếu: đơn đứng yên và có cờ Kiểm tra thanh toán, khách nhận email nói còn thiếu bao nhiêu. Không ghi nhận khi chưa thấy tiền trong sao kê.</p>
            </Part>

            <Part id="huy-hoan">
              <p>
                Khách xin huỷ thì đầu trang Đơn hàng có dòng vàng báo số đơn đang chờ trả lời. Mở đơn, đồng ý hoặc từ chối kèm lý do; khách đọc được lý do trong email. Huỷ rồi thì không mở lại được.
              </p>
              <p>
                Đơn đã trả tiền mà huỷ thì có cờ Cần hoàn tiền. Vào <Link href="/admin/hoan-tien">Hoàn tiền</Link>, tạo lệnh hoàn, chuyển khoản cho khách rồi quay lại bấm <b>Đã chuyển khoản</b> và nhập mã giao dịch.
                Tạo nhầm thì bấm Bỏ lệnh trước khi chuyển tiền.
              </p>
            </Part>

            <Part id="tra-hang">
              <ol>
                <li>
                  Vào <Link href="/admin/tra-hang">Trả hàng</Link>, mở yêu cầu, đọc lý do của khách rồi bấm <b>Đồng ý nhận hàng</b> hoặc từ chối kèm lời nhắn.
                </li>
                <li>Hàng về tới nơi: đếm, ghi số nhận được và số bị hỏng. Hàng tốt cộng lại vào tồn kho ngay. Ghi rồi không sửa được, nên màn hình hỏi lại một lần trước khi lưu.</li>
                <li>
                  Hoàn tiền cho khách ở <Link href="/admin/hoan-tien">Hoàn tiền</Link>. Hoàn xong thì yêu cầu và đơn tự đóng.
                </li>
              </ol>
            </Part>

            <Part id="nhap-kho">
              <p>
                Vào <Link href="/admin/phieu-kho">Phiếu kho</Link>, tạo phiếu nhập, chọn nhà cung cấp. Thêm hàng bằng cách quét mã vạch, gõ mã, hoặc dán cả bảng từ Excel. Ghi giá nhập cho từng món: thiếu giá nhập thì báo cáo
                không tính được lãi và sẽ đánh dấu &ldquo;có món chưa có giá vốn&rdquo;.
              </p>
              <p>
                Phiếu đang soạn sửa được thoải mái. Bấm Hoàn tất thì tồn kho đổi ngay và phiếu không sửa, không huỷ được nữa. Đếm lệch thì làm phiếu điều chỉnh. Xem tồn từng món ở{" "}
                <Link href="/admin/ton-kho">Tồn kho</Link>.
              </p>
            </Part>

            <Part id="gia">
              <p>
                Sửa từng món ở <Link href="/admin/san-pham">Sản phẩm</Link>. Thêm hoặc sửa hàng loạt thì dùng <Link href="/admin/nhap-excel">Nhập Excel</Link>: tải file lên, xem trước, dòng sai được chỉ rõ, dòng đúng vẫn nhập
                được. Mỗi lần đổi giá đều vào nhật ký.
              </p>
            </Part>

            <Part id="ai-lam-gi">
              <p>
                <Link href="/admin/nhat-ky">Nhật ký</Link> ghi lại ai đổi giá, ghi nhận tiền, hoàn tiền, sửa đơn, đổi quyền, lúc nào. Bấm vào tên người hoặc tên đối tượng để chỉ xem các dòng liên quan. Nhật ký không
                sửa và không xoá được.
              </p>
              <p>
                Mục nào không thấy trong menu là do tài khoản chưa có quyền. Quản trị viên cấp quyền ở <Link href="/admin/vai-tro">Vai trò và quyền</Link>.
              </p>
            </Part>
          </div>
        </article>
      </div>
    </>
  );
}

function Part({ id, children }: { id: (typeof SECTIONS)[number]["id"]; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{SECTIONS.find((section) => section.id === id)?.title}</h2>
      {children}
    </section>
  );
}
