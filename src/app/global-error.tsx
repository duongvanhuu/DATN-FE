"use client";

/**
 * Chỉ hiện khi chính layout gốc hỏng. Lúc đó không còn CSS hay font của web, nên trang này tự mang kiểu của nó
 * và chỉ dùng thẻ HTML thường.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f0f2f1", color: "#212529" }}>
        <title>Web đang gặp lỗi | Bốn Vạch</title>
        <main style={{ maxWidth: 520, margin: "0 auto", padding: "72px 20px", textAlign: "center" }}>
          <h1 style={{ fontSize: 20, margin: 0 }}>Web đang gặp lỗi</h1>
          <p style={{ margin: "8px 0 20px", lineHeight: 1.6 }}>Không phải do máy của bạn. Thử lại sau vài giây.</p>
          <button
            type="button"
            onClick={() => retry()}
            style={{ height: 44, padding: "0 20px", border: 0, borderRadius: 6, background: "#0B6B4A", color: "#fff", font: "inherit", fontWeight: 500, cursor: "pointer" }}
          >
            Thử lại
          </button>
          <p style={{ marginTop: 16 }}>
            {/* Thẻ a thường: layout gốc đã hỏng thì phải tải lại cả trang */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ color: "#0B6B4A" }}>
              Về trang chủ
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
