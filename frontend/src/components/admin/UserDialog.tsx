import { Avatar } from "@/components/Avatar";
import type { Account } from "@/lib/session";
import { DialogFrame } from "./DialogFrame";
import { RoleBadge, StatusBadge } from "./UserBadges";

/** Hộp nổi về một người dùng: ở đầu có ảnh đại diện, tên, vai trò, trạng thái */
export function UserDialog({
  title,
  user,
  onClose,
  children,
}: {
  title: string;
  user: Account;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <DialogFrame
      title={title}
      onClose={onClose}
      head={
        <>
          <span className="shrink-0 rounded-full ring-4 ring-white">
            <Avatar name={user.name} url={user.avatarUrl} size="medium" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-lg leading-snug font-semibold text-ink">
              {user.name}
            </p>
            <p className="truncate text-sm">{user.email}</p>
          </div>
          <div className="ml-auto flex shrink-0 gap-2 pb-1.5">
            <RoleBadge role={user.role} />
            <StatusBadge lockedAt={user.lockedAt} />
          </div>
        </>
      }
    >
      {children}
    </DialogFrame>
  );
}
