import Link from "next/link";

/** Logo: ghim bản đồ có chữ H, nét ngang của chữ H cong như nhịp cầu. Nằm trên thanh menu trong suốt thì thành màu trắng */
export function Logo({
  href = "/",
  note,
}: {
  href?: string;
  /** Dòng chữ nhỏ dưới tên */
  note?: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 font-heading text-xl font-semibold tracking-tight whitespace-nowrap text-ink group-data-clear/header:text-white"
    >
      <svg viewBox="0 0 32 40" className="h-9 w-auto" aria-hidden>
        <path
          className="fill-brand group-data-clear/header:fill-white"
          d="M16 0C7.2 0 0 7 0 15.7 0 27 16 40 16 40s16-13 16-24.3C32 7 24.8 0 16 0Z"
        />
        <path
          className="fill-none stroke-white group-data-clear/header:stroke-brand"
          strokeWidth="3.6"
          strokeLinecap="round"
          d="M10 9v14M22 9v14M10 18q6-5.5 12 0"
        />
      </svg>
      <span>
        Hung
        <span className="text-brand group-data-clear/header:text-white">
          -Booking
        </span>
        {note && (
          <span className="block font-sans text-xs leading-tight font-normal tracking-normal opacity-80">
            {note}
          </span>
        )}
      </span>
    </Link>
  );
}
