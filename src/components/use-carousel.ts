"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";

/** Băng chuyền Embla kèm số thứ tự ô đang hiện, để tô đậm nút tương ứng. Dùng cho banner và ảnh sản phẩm. */
export function useCarousel() {
  // Embla trượt bằng JavaScript nên quy tắc giảm chuyển động trong globals.css không chặn được, phải khai riêng
  const [ref, embla] = useEmblaCarousel({ loop: true, breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } } });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const update = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", update);
    return () => void embla.off("select", update);
  }, [embla]);

  return { ref, embla, selected };
}
