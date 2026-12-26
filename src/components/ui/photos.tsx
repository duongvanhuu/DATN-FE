import Image from "next/image";

/** Ảnh khách hoặc nhân viên gửi kèm, xếp nhỏ thành hàng, bấm vào thì mở ảnh gốc ở tab mới. */
export function Photos({ urls }: { urls: string[] }) {
  if (urls.length === 0) return null;
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {urls.map((url, i) => (
        <li key={url}>
          <a href={url} target="_blank" rel="noreferrer">
            <Image src={url} alt={`Ảnh ${i + 1}, bấm để xem lớn`} width={72} height={72} unoptimized className="size-18 rounded-md border object-cover hover:border-primary" />
          </a>
        </li>
      ))}
    </ul>
  );
}
