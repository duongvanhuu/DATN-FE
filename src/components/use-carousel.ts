"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";

/** Băng chuyền Embla kèm số thứ tự ô đang hiện, để tô đậm nút tương ứng. Dùng cho banner và ảnh sản phẩm. */
export function useCarousel() {
  const [ref, embla] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const update = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", update);
    return () => void embla.off("select", update);
  }, [embla]);

  return { ref, embla, selected };
}
