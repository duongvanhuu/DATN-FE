import type { DashboardTodo } from "@/lib/api-types";

/**
 * Số việc đang chờ cạnh mục menu. Đơn hàng chỉ cộng ba loại không trùng nhau được (chờ xác nhận, chờ đóng gói, khách xin huỷ),
 * vì một đơn có thể vừa giao lỗi vừa cần hoàn tiền.
 */
export function menuCounts(todo: DashboardTodo): Partial<Record<string, number>> {
  return {
    "/admin/don-hang": todo.toConfirm + todo.toPack + todo.cancelRequests,
    "/admin/tra-hang": todo.returns,
    "/admin/ho-tro": todo.openTickets,
    "/admin/ton-kho": todo.lowStock,
  };
}
