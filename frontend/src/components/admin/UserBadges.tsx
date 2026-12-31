import { CircleCheck, Lock } from "lucide-react";
import type { Account } from "@/lib/session";

const BADGE =
  "inline-block rounded-full px-3 py-1 text-base font-medium whitespace-nowrap";

export function RoleBadge({ role }: Pick<Account, "role">) {
  return role === "admin" ? (
    <span className={`${BADGE} bg-brand text-white`}>Quản trị viên</span>
  ) : (
    <span className={`${BADGE} bg-brand-soft text-ink`}>Khách hàng</span>
  );
}

/** Nền màu kèm icon: xanh lá là hoạt động, đỏ là đã khoá */
export function StatusBadge({ lockedAt }: Pick<Account, "lockedAt">) {
  const Icon = lockedAt ? Lock : CircleCheck;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full py-1 pr-3 pl-2 text-base font-semibold whitespace-nowrap ${lockedAt ? "bg-danger/12 text-danger" : "bg-green/12 text-green"}`}
    >
      <Icon size={17} aria-hidden />
      {lockedAt ? "Đã khoá" : "Hoạt động"}
    </span>
  );
}
