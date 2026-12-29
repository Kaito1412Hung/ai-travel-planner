import { Luggage, MapPinned, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminPage } from "@/components/admin/AdminPage";
import { StatTile } from "@/components/admin/StatTile";
import { Avatar } from "@/components/Avatar";
import { dateText } from "@/lib/date-text";
import { getDashboard } from "@/lib/session";
import { tripDates } from "@/lib/trips";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <AdminPage>
      <Dashboard />
    </AdminPage>
  );
}

const newNote = (count: number) =>
  count > 0
    ? `${count} mới trong 7 ngày qua`
    : "Không có thêm trong 7 ngày qua";

/** Tách riêng để chỉ chạy khi AdminPage đã cho vào */
async function Dashboard() {
  const { totals, latestUsers, latestTrips } = await getDashboard();
  return (
    <>
      <h1 className="pt-10 text-3xl">Dashboard</h1>
      <ul className="mt-6 grid gap-5 md:grid-cols-3">
        <StatTile
          icon={MapPinned}
          label="Địa điểm"
          value={totals.places}
          note={`Ở ${totals.cities} điểm đến`}
          href="/quan-ly/dia-diem"
        />
        <StatTile
          icon={UsersRound}
          label="Tài khoản"
          value={totals.users}
          note={newNote(totals.newUsers)}
          href="/quan-ly/tai-khoan"
        />
        <StatTile
          icon={Luggage}
          label="Chuyến đi"
          value={totals.trips}
          note={newNote(totals.newTrips)}
        />
      </ul>

      <div className="mt-6 grid items-start gap-5 md:grid-cols-2">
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
