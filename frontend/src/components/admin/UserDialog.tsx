import { UserRoundPlus } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import type { Account } from "@/lib/session";
import { DialogShell } from "./DialogFrame";
import { type Fact, TicketHead } from "./TicketHead";

/** Hộp nổi về một người dùng: ở đầu là tấm vé có ảnh đại diện, tên, email và mã theo số thứ tự tài khoản */
export function UserDialog({
  title,
  width = "max-w-2xl",
  user,
  facts,
  onClose,
  children,
}: {
  title: string;
  width?: string;
  user: Account;
  /** Thông tin in thêm trên vé ở hộp Xem chi tiết. Khi đó tên, email cũng hiện đủ, không cắt bớt */
  facts?: Fact[];
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <DialogShell title={title} width={width} onClose={onClose}>
      <TicketHead
        title={title}
        // Hộp Thêm: chưa gõ tên thì chưa có chữ cái để hiện
        icon={user.name ? undefined : UserRoundPlus}
        picture={
          user.name && (
            <span className="shrink-0 rounded-full shadow-lg ring-6 shadow-brand/20 ring-brand/10">
              <Avatar name={user.name} url={user.avatarUrl} size="medium" />
            </span>
          )
        }
        codeLabel="Mã người dùng"
        name={user.name}
        code={user.id ? `HB-${String(user.id).padStart(4, "0")}` : ""}
        note={user.email}
        facts={facts}
        full={Boolean(facts)}
      />
      {children}
    </DialogShell>
  );
}
