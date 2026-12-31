import { Headset, KeyRound, ShieldCheck, UserRound } from "lucide-react";
import { isAdminRole, type Role } from "@/lib/roles";
import { DialogFrame } from "./DialogFrame";
import { ICON_COLORS } from "./icon-colors";

const LOOKS = {
  admin: { icon: ShieldCheck, color: ICON_COLORS.violet },
  staff: { icon: Headset, color: ICON_COLORS.accent },
  user: { icon: UserRound, color: ICON_COLORS.sky },
};

/** Icon lớn ở đầu hộp, mỗi vai trò một màu */
function RoleIcon({ code }: { code: string }) {
  const { icon: Icon, color } = LOOKS[code as keyof typeof LOOKS] ?? LOOKS.user;
  return (
    <span
      className={`grid size-20 shrink-0 place-items-center rounded-2xl text-white ring-4 ring-white ${color}`}
    >
      <Icon size={34} aria-hidden />
    </span>
  );
}

/** Mã vai trò, mã quyền: viết hoa, chữ đều nhau cho dễ phân biệt với tên */
export function CodeTag({ code }: { code: string }) {
  return (
    <code className="rounded-lg border border-line bg-field px-2.5 py-1 font-mono text-sm font-semibold text-ink uppercase">
      {code}
    </code>
  );
}

/** Số quyền của vai trò, admin thì ghi "Toàn quyền". Bấm vào để xem là những quyền nào */
export function PermissionCount({
  role,
  onClick,
}: {
  role: Role;
  onClick: () => void;
}) {
  const full = isAdminRole(role);
  const Icon = full ? ShieldCheck : KeyRound;
  return (
    <button
      type="button"
      onClick={onClick}
      title="Xem các quyền"
      className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 font-medium whitespace-nowrap transition-colors ${full ? "bg-brand text-white hover:bg-brand-hover" : "bg-brand-soft text-ink hover:bg-line"}`}
    >
      <Icon size={17} aria-hidden className={full ? "" : "text-accent"} />
      {full ? "Toàn quyền" : `${role.permissions.length} quyền`}
    </button>
  );
}

/** Hộp nổi về một vai trò: ở đầu có icon, tên và mã */
export function RoleDialog({
  title,
  wide,
  role,
  onClose,
  children,
}: {
  title: string;
  wide?: boolean;
  role: Role;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <DialogFrame
      title={title}
      wide={wide}
      onClose={onClose}
      head={
        <>
          <RoleIcon code={role.code} />
          <p className="min-w-0 truncate pb-2 text-lg font-semibold text-ink">
            {role.name}
          </p>
          <span className="ml-auto shrink-0 pb-2">
            <CodeTag code={role.code} />
          </span>
        </>
      }
    >
      {children}
    </DialogFrame>
  );
}
