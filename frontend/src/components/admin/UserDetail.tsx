import { CalendarDays, Lock, LockOpen, Luggage, Pencil } from "lucide-react";
import { dateText } from "@/lib/date-text";
import type { AccountWithTrips } from "@/lib/session";
import { ICON_COLORS } from "./icon-colors";
import { DIALOG_BODY, DIALOG_FOOTER } from "./DialogFrame";
import { UserDialog } from "./UserDialog";
import { UserTrips } from "./UserTrips";

/** Hộp Xem chi tiết. Số điện thoại, ngày sinh... là thông tin riêng tư nên backend không gửi cho admin */
export function UserDetail({
  user,
  isMe,
  onClose,
  onEdit,
  onLock,
}: {
  user: AccountWithTrips;
  /** Không tự khoá mình được nên không có nút Khoá */
  isMe: boolean;
  onClose: () => void;
  onEdit: () => void;
  onLock: () => void;
}) {
  const tiles = [
    {
      icon: CalendarDays,
      color: ICON_COLORS.sky,
      label: "Ngày tạo",
      value: dateText(user.createdAt),
    },
    {
      icon: Luggage,
      color: ICON_COLORS.violet,
      label: "Chuyến đi",
      value: user.tripCount,
    },
  ];
  if (user.lockedAt)
    tiles.push({
      icon: Lock,
      color: ICON_COLORS.red,
      label: "Khoá từ",
      value: dateText(user.lockedAt),
    });
  return (
    <UserDialog title="Chi tiết người dùng" user={user} onClose={onClose}>
      <div className={DIALOG_BODY}>
        <dl className="grid auto-cols-fr grid-flow-col gap-3">
          {tiles.map(({ icon: Icon, color, label, value }) => (
            <div
              key={label}
              className="relative rounded-xl border border-line py-2.5 pr-2 pl-16"
            >
              <dt className="text-sm">
                <span
                  className={`absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-white ${color}`}
                >
                  <Icon size={18} aria-hidden />
                </span>
                {label}
              </dt>
              <dd className="text-lg leading-snug font-semibold text-ink">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <h3 className="mt-6 mb-3 text-lg">Chuyến đi mới tạo</h3>
        <UserTrips userId={user.id} count={user.tripCount} />
      </div>
      <div className={DIALOG_FOOTER}>
        {!isMe && (
          <button
            type="button"
            onClick={onLock}
            className={`btn-outline mr-auto gap-2 ${user.lockedAt ? "" : "text-danger"}`}
          >
            {user.lockedAt ? (
              <LockOpen size={17} aria-hidden />
            ) : (
              <Lock size={17} aria-hidden />
            )}
            {user.lockedAt ? "Mở khoá" : "Khoá tài khoản"}
          </button>
        )}
        <button type="button" onClick={onClose} className="btn-outline">
          Đóng
        </button>
        <button type="button" onClick={onEdit} className="btn-primary gap-2">
          <Pencil size={17} aria-hidden />
          Sửa
        </button>
      </div>
    </UserDialog>
  );
}
