/** Đầu trang quản trị: tiêu đề, số lượng, nút việc chính bên phải */
export function AdminHeading({
  title,
  count,
  children,
}: {
  title: string;
  count?: number;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pt-8">
      <h1 className="flex items-center gap-2.5 text-2xl">
        {title}
        {count !== undefined && (
          <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-sans text-sm font-medium tracking-normal">
            {count}
          </span>
        )}
      </h1>
      {children}
    </div>
  );
}
