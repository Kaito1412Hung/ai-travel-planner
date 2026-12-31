import { KeyRound, Plane } from "lucide-react";

const STUB = "12rem"; // bề ngang cuống vé

/** Khoét hai nửa vòng tròn ở chỗ xé cuống vé, một ở mép trên, một ở mép dưới */
const notch = (y: string) =>
  `radial-gradient(circle 10px at calc(100% - ${STUB}) ${y}, transparent 96%, black)`;
const TICKET = {
  maskImage: `${notch("0")}, ${notch("100%")}`,
  maskComposite: "intersect",
};

/** Thanh xám giữ chỗ khi chưa gõ gì */
const Blank = ({ className }: { className: string }) => (
  <span className={`block rounded-full bg-line/70 ${className}`} />
);

/** Mã vạch trang trí, vạch dày mỏng theo mã quyền. Chưa có mã thì mờ đi */
function Barcode({ code }: { code: string }) {
  const seed = code.toUpperCase() || "HUNG-BOOKING";
  return (
    <div className="flex h-7">
      {Array.from({ length: 61 }, (_, index) => {
        const value = seed.charCodeAt(index % seed.length) * (index + 7);
        const isBar = index % 2 === 0; // xen kẽ vạch và khoảng trống
        return (
          <span
            key={index}
            style={{ flexGrow: 1 + (value % 3) }}
            className={`transition-colors ${isBar ? (code ? "bg-ink" : "bg-line") : ""}`}
          />
        );
      })}
    </div>
  );
}

/**
 * Đầu hộp Thêm / Sửa quyền: tấm vé trên nền xanh, gõ tới đâu hiện lên vé tới đó.
 * Chỉ để nhìn, máy đọc màn hình bỏ qua vì đọc lại đúng những gì có trong form
 */
export function PermissionPass({
  title,
  name,
  code,
  note,
}: {
  title: string;
  name: string;
  code: string;
  note: string;
}) {
  return (
    <div className="relative shrink-0 overflow-hidden bg-linear-to-br from-ink via-brand-hover to-brand px-7 pt-5 pb-7">
      <span className="absolute -top-28 -right-16 size-80 rounded-full bg-white/25 blur-3xl" />
      <span className="absolute -bottom-32 -left-20 size-72 rounded-full bg-white/15 blur-3xl" />
      {/* Đường bay nét đứt, máy bay đang đi về phía nút đóng */}
      <svg
        viewBox="0 0 320 60"
        aria-hidden
        className="absolute top-3 right-20 h-15 w-80 fill-none stroke-white/45"
        strokeDasharray="2 7"
        strokeLinecap="round"
        strokeWidth="2"
      >
        <path d="M4 46 C 90 -6, 190 58, 296 20" />
      </svg>
      <Plane
        size={20}
        aria-hidden
        className="absolute top-5 right-20 rotate-20 fill-white text-white"
      />
      <h2 className="relative text-[1.375rem] text-white">{title}</h2>
      <div
        aria-hidden
        className="relative mt-6 drop-shadow-2xl motion-safe:transition motion-safe:delay-75 motion-safe:duration-500 motion-safe:ease-out motion-safe:starting:translate-y-8 motion-safe:starting:opacity-0"
      >
        <div className="flex min-h-36 rounded-2xl bg-white" style={TICKET}>
          <div className="flex min-w-0 flex-1 items-center gap-5 p-6">
            <span className="grid size-18 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-accent to-accent-hover text-white shadow-lg ring-6 shadow-accent/30 ring-accent/10">
              <KeyRound size={30} />
            </span>
            <div className="min-w-0 flex-1">
              {name ? (
                <p className="line-clamp-2 font-heading text-xl leading-snug font-semibold wrap-anywhere text-ink">
                  {name}
                </p>
              ) : (
                <Blank className="h-4 w-44" />
              )}
              {note ? (
                <p className="mt-1.5 line-clamp-2 leading-snug wrap-anywhere">
                  {note}
                </p>
              ) : (
                <Blank className="mt-3 h-2.5 w-56 max-w-full" />
              )}
            </div>
          </div>
          <div
            className="flex shrink-0 flex-col border-l-2 border-dashed border-line bg-brand-soft/60 p-5"
            style={{ width: STUB }}
          >
            <p className="text-sm">Mã quyền</p>
            {code ? (
              <p className="mt-1 line-clamp-2 font-mono leading-snug font-bold break-all text-ink uppercase">
                {code}
              </p>
            ) : (
              <Blank className="mt-2 h-3 w-28" />
            )}
            <div className="mt-auto pt-2.5">
              <Barcode code={code} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
