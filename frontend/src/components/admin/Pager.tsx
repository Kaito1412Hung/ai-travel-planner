import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import Link from "next/link";

const BUTTON =
  "grid h-10 min-w-10 place-items-center rounded-xl border px-2 text-sm font-medium";

/** Chân bảng: đang xem dòng mấy trên tổng số, và các nút chuyển trang */
export function Pager({
  page,
  pageSize,
  total,
  hrefOf,
}: {
  page: number;
  pageSize: number;
  total: number;
  hrefOf: (page: number) => string;
}) {
  const pages = Math.ceil(total / pageSize);
  // Hiện tối đa 5 số, trang đang mở nằm giữa khi có thể
  const first = Math.max(1, Math.min(page - 2, pages - 4));
  const numbers = Array.from(
    { length: Math.min(5, pages) },
    (_, index) => first + index,
  );
  const step = (label: string, to: number, icon: React.ReactNode) =>
    to < 1 || to > pages || to === page ? (
      <span aria-hidden className={`${BUTTON} border-line opacity-40`}>
        {icon}
      </span>
    ) : (
      <Link
        href={hrefOf(to)}
        aria-label={label}
        className={`${BUTTON} border-line text-ink transition-colors hover:bg-field`}
      >
        {icon}
      </Link>
    );

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3">
      <p>
        Hiển thị {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)}{" "}
        trên {total}
      </p>
      {pages > 1 && (
        <nav aria-label="Chuyển trang" className="flex gap-2">
          {step("Trang đầu", 1, <ChevronsLeft size={16} aria-hidden />)}
          {step("Trang trước", page - 1, <ChevronLeft size={16} aria-hidden />)}
          {numbers.map((number) => (
            <Link
              key={number}
              href={hrefOf(number)}
              aria-label={`Trang ${number}`}
              aria-current={number === page ? "page" : undefined}
              className={`${BUTTON} transition-colors ${number === page ? "border-brand bg-brand text-white" : "border-line text-ink hover:bg-field"}`}
            >
              {number}
            </Link>
          ))}
          {step("Trang sau", page + 1, <ChevronRight size={16} aria-hidden />)}
          {step("Trang cuối", pages, <ChevronsRight size={16} aria-hidden />)}
        </nav>
      )}
    </div>
  );
}
