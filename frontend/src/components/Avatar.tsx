/** Chữ cái đầu của tên gọi. Tên Việt Nam gọi bằng chữ cuối: "Nguyễn Văn An" → A */
export function Avatar({ name }: { name: string }) {
  const givenName = name.trim().split(/\s+/).at(-1) ?? "";
  return (
    <span
      aria-hidden
      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft font-semibold text-brand"
    >
      {Array.from(givenName)[0]?.toLocaleUpperCase("vi")}
    </span>
  );
}
