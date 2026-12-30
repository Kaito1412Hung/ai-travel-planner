import { Luggage, MapPinned, TreePalm, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeading } from "@/components/admin/AdminHeading";
import { AdminPage } from "@/components/admin/AdminPage";
import { StatTile } from "@/components/admin/StatTile";
import { Avatar } from "@/components/Avatar";
import { dateText } from "@/lib/date-text";
import { getDashboard } from "@/lib/session";
import { tripDates } from "@/lib/trips";

export const metadata: Metadata = { title: "Tổng quan" };

export default function DashboardPage() {
  return (
    <AdminPage>
      <Dashboard />
    </AdminPage>
  );
}

/** Tách riêng để chỉ chạy khi AdminPage đã cho vào */
async function Dashboard() {
  const { totals, latestUsers, latestTrips } = await getDashboard();
  return (
    <>
      <AdminHeading
        title="Tổng quan"
        note="Số liệu chung và những gì mới có trên web"
      />
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile
          icon={MapPinned}
          color="brand"
          label="Địa điểm"
          value={totals.places}
          href="/quan-ly/dia-diem"
        />
        <StatTile
          icon={TreePalm}
          color="accent"
          label="Điểm đến"
          value={totals.cities}
        />
        <StatTile
          icon={UsersRound}
          color="sky"
          label="Tài khoản"
          value={totals.users}
          href="/quan-ly/tai-khoan"
        />
        <StatTile
          icon={Luggage}
          color="violet"
          label="Chuyến đi"
          value={totals.trips}
        />
      </ul>

      <div className="mt-4 grid items-start gap-4 md:grid-cols-2">
        <Panel title="Tài khoản mới đăng ký" href="/quan-ly/tai-khoan">
          {latestUsers.map(({ id, name, email, avatarUrl, createdAt }) => (
            <li key={id} className="flex items-center gap-3 px-6 py-3.5">
              <Avatar name={name} url={avatarUrl} />
              <div className="min-w-0 grow">
                <p className="truncate font-medium text-ink">{name}</p>
                <p className="truncate text-sm">{email}</p>
              </div>
              <span className="shrink-0 text-sm">{dateText(createdAt)}</span>
            </li>
          ))}
        </Panel>
        <Panel title="Chuyến đi vừa tạo">
          {latestTrips.map(
            ({ id, userName, cityName, startDate, endDate, people }) => (
              <li key={id} className="flex items-center gap-3 px-6 py-3.5">
                <div className="min-w-0 grow">
                  <p className="font-medium text-ink">{cityName}</p>
                  <p className="truncate text-sm">
                    {userName} · {people} người
                  </p>
                </div>
                <span className="shrink-0 text-sm">
                  {tripDates(startDate, endDate)}
                </span>
              </li>
            ),
          )}
          {latestTrips.length === 0 && (
            <li className="px-6 py-10 text-center">Chưa ai tạo chuyến đi</li>
          )}
        </Panel>
      </div>
    </>
  );
}

function Panel({
  title,
  href,
  children,
}: {
  title: string;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
        <h2 className="text-lg">{title}</h2>
        {href && (
          <Link
            href={href}
            className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
          >
            Xem tất cả
          </Link>
        )}
      </div>
      <ul className="divide-y divide-line">{children}</ul>
    </section>
  );
}
