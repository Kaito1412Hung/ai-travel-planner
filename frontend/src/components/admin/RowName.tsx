/** Tên ở cột đầu của bảng, bấm vào là mở Xem chi tiết */
export function RowName({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer text-left text-lg font-medium text-ink underline-offset-4 transition-colors hover:text-brand hover:underline"
    >
      {children}
    </button>
  );
}
