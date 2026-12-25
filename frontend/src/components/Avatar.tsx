import Image from "next/image";

/**
 * Ảnh đại diện. Chưa có ảnh thì hiện chữ cái đầu của tên gọi.
 * Tên Việt Nam gọi bằng chữ cuối: "Nguyễn Văn An" → A
 */
export function Avatar({
  name,
  url,
  large = false,
}: {
  name: string;
  url: string;
  large?: boolean;
}) {
  const size = large ? 112 : 36;
  if (url)
    return (
      // unoptimized: ảnh đã thu nhỏ sẵn, Next.js khỏi nén lại
      <Image
        src={url}
        alt=""
        width={size}
        height={size}
        unoptimized
        className={`shrink-0 rounded-full object-cover ${large ? "size-28" : "size-9"}`}
      />
    );

  const givenName = name.trim().split(/\s+/).at(-1) ?? "";
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${large ? "size-28 bg-brand text-5xl text-white" : "size-9 bg-brand-soft text-brand"}`}
    >
      {Array.from(givenName)[0]?.toLocaleUpperCase("vi")}
    </span>
  );
}
