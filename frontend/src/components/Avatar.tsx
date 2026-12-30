import Image from "next/image";

const SIZES = {
  small: { px: 36, box: "size-9", letter: "bg-brand-soft text-brand" },
  medium: {
    px: 80,
    box: "size-20",
    letter: "bg-brand text-3xl text-white",
  },
  large: { px: 112, box: "size-28", letter: "bg-brand text-5xl text-white" },
};

/**
 * Ảnh đại diện. Chưa có ảnh thì hiện chữ cái đầu của tên gọi.
 * Tên Việt Nam gọi bằng chữ cuối: "Nguyễn Văn An" → A
 */
export function Avatar({
  name,
  url,
  size = "small",
}: {
  name: string;
  url: string;
  size?: keyof typeof SIZES;
}) {
  const { px, box, letter } = SIZES[size];
  if (url)
    return (
      // unoptimized: ảnh đã thu nhỏ sẵn, Next.js khỏi nén lại
      <Image
        src={url}
        alt=""
        width={px}
        height={px}
        unoptimized
        className={`shrink-0 rounded-full object-cover ${box}`}
      />
    );

  const givenName = name.trim().split(/\s+/).at(-1) ?? "";
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${box} ${letter}`}
    >
      {Array.from(givenName)[0]?.toLocaleUpperCase("vi")}
    </span>
  );
}
