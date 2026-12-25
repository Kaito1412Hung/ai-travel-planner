import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import { photoUrl } from "@/lib/places";
import type { User } from "@/lib/session";
import { AvatarPicker } from "./AvatarPicker";
import { ProfileNav } from "./ProfileNav";

/** Hồ Tuyền Lâm, Đà Lạt */
const COVER = "1556161650-55f8bf3b5609";

/** Đã điền bao nhiêu phần trăm hồ sơ */
function percentDone(user: User) {
  const parts = [
    user.avatarUrl,
    user.birthday,
    user.city,
    user.bio,
    user.phone,
    user.interests.length,
    user.pace,
    user.budget,
  ];
  return Math.round((parts.filter(Boolean).length / parts.length) * 100);
}

/** Cột trái trang Hồ sơ: ảnh, tên, mức hoàn thiện, các mục */
export function ProfileSidebar({ user }: { user: User }) {
  const percent = percentDone(user);
  const joined = new Date(user.createdAt).toLocaleDateString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
  });
  return (
    <aside className="overflow-hidden rounded-2xl border border-line bg-white lg:sticky lg:top-25">
      <div className="relative h-24 bg-ink">
        <Image
          src={photoUrl(COVER)}
          alt=""
          fill
          preload
          sizes="320px"
          className="object-cover"
        />
      </div>
      <div className="relative -mt-14 px-6 pb-6 text-center">
        <AvatarPicker name={user.name} url={user.avatarUrl} />
        <p className="mt-3 truncate font-heading text-lg font-semibold text-ink">
          {user.name}
        </p>
        {user.role === "admin" && (
          <p className="mt-0.5 flex items-center justify-center gap-1.5 text-sm font-medium text-brand">
            <ShieldCheck size={16} aria-hidden />
            Quản trị viên
          </p>
        )}
        <p className="mt-0.5 text-sm">Tham gia từ {joined}</p>
        <div className="mt-5 flex justify-between text-sm">
          <span>Hồ sơ hoàn thiện</span>
          <span className="font-semibold text-ink">{percent}%</span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-field">
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
      <ProfileNav isAdmin={user.role === "admin"} />
    </aside>
  );
}
