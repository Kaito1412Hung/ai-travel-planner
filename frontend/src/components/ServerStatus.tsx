"use client";

import { useEffect, useState } from "react";

type Status = "checking" | "ok" | "error";

const LABELS: Record<Status, string> = {
  checking: "Đang kiểm tra…",
  ok: "Backend và database đang chạy",
  error: "Chưa nối được với backend hoặc database",
};

const COLORS: Record<Status, string> = {
  checking: "bg-slate-400",
  ok: "bg-emerald-500",
  error: "bg-red-500",
};

export function ServerStatus() {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => setStatus(res.ok ? "ok" : "error"))
      .catch(() => setStatus("error"));
  }, []);

  return (
    <p role="status" className="flex items-center gap-2 text-sm">
      <span className={`h-2.5 w-2.5 rounded-full ${COLORS[status]}`} />
      {LABELS[status]}
    </p>
  );
}
