import Link from "next/link";

/** Logo: ghim bản đồ có chữ H, nét ngang của chữ H cong như nhịp cầu. onDark: bản trắng để đặt trên nền tối */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 font-heading text-xl font-semibold tracking-tight whitespace-nowrap ${onDark ? "text-white" : "text-ink"}`}
    >
      <svg viewBox="0 0 32 40" className="h-9 w-auto" aria-hidden>
        <path
          className={onDark ? "fill-white" : "fill-brand"}
          d="M16 0C7.2 0 0 7 0 15.7 0 27 16 40 16 40s16-13 16-24.3C32 7 24.8 0 16 0Z"
        />
        <path
          className={`fill-none ${onDark ? "stroke-ink" : "stroke-white"}`}
          strokeWidth="3.6"
          strokeLinecap="round"
          d="M10 9v14M22 9v14M10 18q6-5.5 12 0"
        />
      </svg>
      <span>
        Hung<span className={onDark ? "" : "text-brand"}>-Booking</span>
      </span>
    </Link>
  );
}
