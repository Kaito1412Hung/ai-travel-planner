import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PreferencesForm } from "@/components/profile/PreferencesForm";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Sở thích du lịch" };

export default async function PreferencesPage() {
  const me = await getCurrentUser();
  if (!me) redirect("/dang-nhap");
  return <PreferencesForm user={me} />;
}
