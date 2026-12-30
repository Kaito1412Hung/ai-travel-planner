/** Đầu trang quản trị: tiêu đề, số lượng, một câu nói trang này để làm gì, nút việc chính bên phải */
export function AdminHeading({
  title,
  count,
  note,
  children,
}: {
  title: string;
  count?: number;
  note: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pt-8">
      <div>
        <h1 className="flex items-center gap-2.5 text-2xl">
          {title}
          {count !== undefined && (
            <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-sans text-sm font-medium tracking-normal">
              {count}
            </span>
          )}
        </h1>
        <p className="mt-0.5 text-sm">{note}</p>
      </div>
      {children}
    </div>
  );
}
