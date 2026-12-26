/** Món khách vừa bấm trên thẻ hàng. Khung chờ của trang sản phẩm hiện ngay tên và ảnh này thay vì ô xám. */
export type OpenedProduct = { id: number; name: string; imageSrc: string };

let opened: OpenedProduct | null = null;

export const rememberOpened = (product: OpenedProduct) => {
  opened = product;
};
export const getOpened = () => opened;
/** Gọi khi trang thật đã hiện. Không xoá thì lần sau vào món khác bằng đường khác, khung chờ hiện nhầm món cũ. */
export const forgetOpened = () => {
  opened = null;
};

/** Tên chung của ảnh trên thẻ, ảnh ở khung chờ và ảnh trang sản phẩm. Trùng tên thì trình duyệt cho ảnh nhỏ nở thành ảnh lớn. */
export const imageTransition = (productId: number) => ({ name: `anh-${productId}`, share: "anh", default: "none" }) as const;
