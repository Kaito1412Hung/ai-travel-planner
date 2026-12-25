import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Hồ sơ của tôi" };

export default async function ProfilePage() {
  const me = await getCurrentUser();
  if (!me) redirect("/dang-nhap");
  return <ProfileForm user={me} />;
}
