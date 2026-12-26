/** Còn đủ bán bao nhiêu ngày nếu giữ sức bán của 30 ngày qua. `null` khi không tính được: đã hết, hoặc 30 ngày qua không bán được cái nào. */
export function daysLeft(available: number, soldLast30Days: number): number | null {
  return available > 0 && soldLast30Days > 0 ? (available * 30) / soldLast30Days : null;
}

/** "đủ khoảng 8 ngày". Dưới một ngày thì không làm tròn thành 0. */
export function describeDaysLeft(days: number) {
  return days < 1 ? "đủ chưa tới 1 ngày" : `đủ khoảng ${Math.round(days).toLocaleString("vi-VN")} ngày`;
}
