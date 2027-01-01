import { CircleCheck, Lock } from "lucide-react";
import type { Account } from "@/lib/session";

const ROLE_COLORS: Record<string, string> = {
  admin: "bg-brand text-white",
  staff: "bg-accent/10 text-accent",
  user: "bg-sky/10 text-sky",
};

/** Mỗi vai trò có sẵn một màu, vai trò tự thêm dùng chung màu tím */
export function RoleBadge({ role, name }: { role: string; name: string }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-base font-medium wrap-anywhere ${ROLE_COLORS[role] ?? "bg-violet/10 text-violet"}`}
    >
      {name}
    </span>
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
