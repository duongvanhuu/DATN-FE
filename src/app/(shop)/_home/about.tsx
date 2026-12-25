import Link from "next/link";

const KEYWORDS = [
  "arduino uno r3", "esp32 devkit v1", "nodemcu", "esp32 cam", "raspberry pi pico", "stm32", "cảm biến dht11", "cảm biến dht22", "hc-sr04", "pir", "adxl345", "ds3231", "rc522",
  "lm2596", "relay", "servo sg90", "ne555", "atmega328p", "điện trở 10k", "điện trở 220", "tụ hoá", "1n4007", "2n2222", "tip122", "led ws2812b", "led 7 đoạn", "lcd 20x4", "breadboard",
  "dây cắm", "mỏ hàn", "đồng hồ vạn năng",
];

/** Phần chữ cuối trang chủ, có H1 của trang. */
export function About() {
  return (
    <section className="wrap pt-3.5 max-sm:px-0">
      <div className="bg-card px-4 pt-3.5 pb-4 text-[13px] leading-relaxed sm:rounded-lg">
        <h2 className="text-[15px] font-bold">Khách hay tìm</h2>
        <ul className="mt-1.5 flex flex-wrap gap-y-1 text-muted-foreground max-sm:leading-8">
          {KEYWORDS.map((keyword) => (
            <li key={keyword} className="mr-2.5 border-r border-[#c9d1cd] pr-2.5 last:border-0">
              <Link href={`/tim-kiem?q=${encodeURIComponent(keyword)}`} className="hover:text-primary">
                {keyword}
              </Link>
            </li>
          ))}
        </ul>
        <h1 className="mt-4 text-base font-bold">Linh kiện điện tử, module và kit cho sinh viên, thợ sửa và xưởng nhỏ</h1>
        <p className="mt-1 text-[#434b4f]">
          Cửa hàng bán lẻ từ một con điện trở đến cả bộ linh kiện cho đồ án: board Arduino, ESP32, STM32, cảm biến, IC, linh kiện thụ động, nguồn và dụng cụ hàn. Mỗi mặt hàng ghi rõ mã, thông số, số còn trong
          kho và giá theo số lượng.
        </p>
        <details className="text-[#434b4f]">
          <summary className="w-fit py-1.5 text-link">Đọc thêm</summary>
          <h2 className="font-bold">Chọn board nào cho đồ án đầu tiên?</h2>
          <p>
            Mạch chỉ đọc cảm biến và bật tắt thiết bị thì Arduino Uno R3 là đủ và dễ tìm tài liệu nhất. Cần đưa dữ liệu lên điện thoại thì chọn ESP32 hoặc ESP8266 vì đã có sẵn Wi-Fi. Cần tốc độ xử lý cao thì
            xem STM32.
          </p>
          <h2 className="mt-2 font-bold">Mua lẻ hay mua theo gói?</h2>
          <p>Điện trở, tụ, diode bán theo bội số 10 con. Từ 100 con có giá sỉ, trang sản phẩm ghi sẵn từng mốc.</p>
        </details>
      </div>
    </section>
  );
}
