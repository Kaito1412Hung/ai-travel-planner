import { ServerStatus } from "@/components/ServerStatus";

/** Trang tạm để kiểm tra frontend nối được với backend. Giao diện thật làm ở bước 5. */
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-4 px-4">
      <h1 className="text-4xl font-bold">Đi Đâu Đây</h1>
      <p className="text-slate-600">Lên lịch trình du lịch Việt Nam cho cả nhóm bằng AI.</p>
      <ServerStatus />
    </main>
  );
}
