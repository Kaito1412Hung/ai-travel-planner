import { Check, KeyRound, ShieldCheck, X } from "lucide-react";
import { isAdminRole, type Role } from "@/lib/roles";

/** Mã vai trò, mã quyền: viết hoa, chữ đều nhau cho dễ phân biệt với tên */
export function CodeTag({ code }: { code: string }) {
  return (
    <code className="rounded-lg border border-line bg-field px-2.5 py-1 font-mono text-sm font-semibold text-ink uppercase">
      {code}
    </code>
  );
}

/** Số quyền của vai trò, admin thì ghi "Toàn quyền". Chỉ để đọc, muốn xem là những quyền nào thì bấm tên vai trò */
export function PermissionCount({
  role,
  small = false,
}: {
  role: Role;
  /** Bản nhỏ, nằm trong ô chọn vai trò */
  small?: boolean;
}) {
  const full = isAdminRole(role);
  const Icon = full ? ShieldCheck : KeyRound;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border font-medium whitespace-nowrap ${small ? "px-2.5 py-0.5 text-sm" : "px-3.5 py-1.5"} ${full ? "border-brand bg-brand text-white" : small ? "border-line bg-white text-ink" : "border-brand-soft bg-brand-soft text-ink"}`}
    >
      <Icon
        size={small ? 14 : 17}
        aria-hidden
        className={full ? "" : "text-accent"}
      />
      {full ? "Toàn quyền" : `${role.permissions.length} quyền`}
    </span>
  );
}

/** Một dòng trong hộp Xem chi tiết: có thì dấu tích xanh, không có thì dấu x */
export function GivenItem({ name, given }: { name: string; given: boolean }) {
  const Mark = given ? Check : X;
  return (
    <li
      className={`flex items-center gap-3 rounded-xl border border-line px-4 py-3 font-medium ${given ? "text-ink" : "text-body/70"}`}
    >
      <span className="min-w-0 wrap-anywhere">{name}</span>
      <Mark
        size={18}
        strokeWidth={2.5}
        aria-label={given ? "Có" : "Không có"}
        className={`ml-auto shrink-0 ${given ? "text-green" : ""}`}
      />
    </li>
  );
}
