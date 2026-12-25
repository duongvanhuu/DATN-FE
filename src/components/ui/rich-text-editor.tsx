"use client";

import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import { cn } from "cn";
import { Bold, Code, Heading2, Heading3, Italic, Link2, List, ListOrdered } from "lucide-react";
import { useState } from "react";

/** Bộ soạn này không có bảng và ảnh, mở ra là mất. Nội dung có chúng thì chỉ cho sửa ở dạng mã HTML. */
const UNSUPPORTED = /<(table|img)\b/i;

/** Soạn văn bản cho mô tả sản phẩm và chính sách. Backend lọc lại HTML trước khi lưu. */
export function RichTextEditor({ label, value, onChange, error }: { label: string; value: string; onChange: (html: string) => void; error?: string }) {
  const isHtmlOnly = UNSUPPORTED.test(value);
  const [isHtml, setIsHtml] = useState(isHtmlOnly);
  return (
    <div>
      <div className="mb-1 flex items-end justify-between gap-3">
        <span className="font-medium">{label}</span>
        <button type="button" disabled={isHtmlOnly} onClick={() => setIsHtml(!isHtml)} className="text-[13px] text-link hover:underline disabled:text-muted-foreground disabled:no-underline">
          {isHtmlOnly ? "Có bảng hoặc ảnh, chỉ sửa được bằng mã HTML" : isHtml ? "Soạn như văn bản" : "Sửa mã HTML"}
        </button>
      </div>
      {isHtml || isHtmlOnly ? (
        <textarea aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} rows={12} spellCheck={false} className="w-full rounded-md border border-input p-3 font-mono text-[13px]" />
      ) : (
        <VisualEditor label={label} value={value} onChange={onChange} />
      )}
      {error && <p className="mt-1 text-[13px] text-buy">{error}</p>}
    </div>
  );
}

function VisualEditor({ label, value, onChange }: { label: string; value: string; onChange: (html: string) => void }) {
  const editor = useEditor({
    extensions: [StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: false } })],
    content: value,
    immediatelyRender: false, // Trang dựng ở server trước, không có trình soạn thảo ở đó
    editorProps: { attributes: { "aria-label": label, role: "textbox", "aria-multiline": "true", class: "rich-text min-h-40 px-3 py-2 outline-none" } },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });
  const active = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor?.isActive("bold"),
      italic: editor?.isActive("italic"),
      h2: editor?.isActive("heading", { level: 2 }),
      h3: editor?.isActive("heading", { level: 3 }),
      bullet: editor?.isActive("bulletList"),
      ordered: editor?.isActive("orderedList"),
      code: editor?.isActive("codeBlock"),
      link: editor?.isActive("link"),
    }),
  });
  if (!editor) return <div className="h-52 animate-pulse rounded-md bg-muted" />;

  const run = () => editor.chain().focus();
  const setLink = () => {
    if (active?.link) return void run().unsetLink().run();
    const href = window.prompt("Đường dẫn, ví dụ https://... hoặc /chinh-sach/doi-tra");
    if (href) run().setLink({ href }).run();
  };
  const tools = [
    { label: "Đậm", icon: Bold, isActive: active?.bold, onClick: () => run().toggleBold().run() },
    { label: "Nghiêng", icon: Italic, isActive: active?.italic, onClick: () => run().toggleItalic().run() },
    { label: "Tiêu đề", icon: Heading2, isActive: active?.h2, onClick: () => run().toggleHeading({ level: 2 }).run() },
    { label: "Tiêu đề nhỏ", icon: Heading3, isActive: active?.h3, onClick: () => run().toggleHeading({ level: 3 }).run() },
    { label: "Gạch đầu dòng", icon: List, isActive: active?.bullet, onClick: () => run().toggleBulletList().run() },
    { label: "Đánh số", icon: ListOrdered, isActive: active?.ordered, onClick: () => run().toggleOrderedList().run() },
    { label: "Khối code", icon: Code, isActive: active?.code, onClick: () => run().toggleCodeBlock().run() },
    { label: active?.link ? "Bỏ link" : "Gắn link", icon: Link2, isActive: active?.link, onClick: setLink },
  ];

  return (
    <div className="rounded-md border border-input">
      <div role="toolbar" aria-label="Định dạng" className="flex flex-wrap gap-0.5 border-b bg-muted p-1">
        {tools.map(({ label, icon: Icon, isActive, onClick }) => (
          <button
            key={label}
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={isActive ?? false}
            onClick={onClick}
            className={cn("inline-flex size-8 items-center justify-center rounded-sm hover:bg-card", isActive && "bg-card text-primary shadow-[inset_0_0_0_1px_var(--primary)]")}
          >
            <Icon size={16} />
          </button>
        ))}
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
