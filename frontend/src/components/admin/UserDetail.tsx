import { dateText } from "@/lib/date-text";
import type { AccountWithTrips } from "@/lib/session";
import { DIALOG_BODY, DIALOG_FOOTER } from "./DialogFrame";
import { RoleBadge, StatusBadge } from "./UserBadges";
import { UserDialog } from "./UserDialog";
import { UserTrips } from "./UserTrips";

/**
 * Hộp Xem chi tiết, chỉ để xem. Sửa và khoá thì ở nút ba chấm.
 * Số điện thoại, ngày sinh... là thông tin riêng tư nên backend không gửi cho admin
 */
export function UserDetail({
  user,
  onClose,
}: {
  user: AccountWithTrips;
  onClose: () => void;
}) {
  return (
    <UserDialog
      title="Chi tiết người dùng"
      width="max-w-[52rem]"
      user={user}
      facts={[
        {
          label: "Vai trò",
          value: <RoleBadge role={user.role} name={user.roleName} />,
        },
        {
          label: user.lockedAt
            ? `Khoá từ ${dateText(user.lockedAt)}`
            : "Trạng thái",
          value: <StatusBadge lockedAt={user.lockedAt} />,
        },
        { label: "Ngày tạo", value: dateText(user.createdAt) },
        { label: "Chuyến đi", value: user.tripCount },
      ]}
      onClose={onClose}
    >
      <div className={DIALOG_BODY}>
        <h3 className="mb-3 text-lg">Chuyến đi mới tạo</h3>
        <UserTrips userId={user.id} count={user.tripCount} />
      </div>
      <div className={DIALOG_FOOTER}>
        <button type="button" onClick={onClose} className="btn-outline">
          Đóng
        </button>
      </div>
    </UserDialog>
  );
}
