import type { Place } from "@/lib/places";

const ZOOM = 14;
const TILE = 256; // OpenStreetMap cắt bản đồ thế giới thành các ô ảnh 256 x 256
const COLUMNS = [-2, -1, 0, 1, 2];
const ROWS = [-1, 0, 1];

/** Đổi toạ độ sang vị trí trên lưới ô ảnh của OpenStreetMap, phần lẻ là chỗ đứng bên trong ô */
function toTile(lat: number, lng: number) {
  const count = 2 ** ZOOM;
  const rad = (lat * Math.PI) / 180;
  return {
    x: ((lng + 180) / 360) * count,
    y: ((1 - Math.asinh(Math.tan(rad)) / Math.PI) / 2) * count,
  };
}

/** Bản đồ đứng yên, ghim nằm chính giữa. Bản đồ kéo được sẽ làm ở trang lịch trình */
export function PlaceMap({
  place,
  className = "h-92",
}: {
  place: Pick<Place, "name" | "lat" | "lng">;
  className?: string;
}) {
  const { x, y } = toTile(place.lat, place.lng);
  const column = Math.floor(x);
  const row = Math.floor(y);
  return (
    <div
      role="img"
      aria-label={`Bản đồ vị trí ${place.name}`}
      className={`relative overflow-hidden rounded-2xl bg-brand-soft ${className}`}
    >
      {ROWS.flatMap((dy) =>
        COLUMNS.map((dx) => (
          // Ô bản đồ đã đúng cỡ sẵn, không cần next/image nén lại
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${dx},${dy}`}
            src={`https://tile.openstreetmap.org/${ZOOM}/${column + dx}/${row + dy}.png`}
            alt=""
            width={TILE}
            height={TILE}
            loading="lazy"
            className="absolute max-w-none"
            style={{
              left: `calc(50% + ${Math.round((column + dx - x) * TILE)}px)`,
              top: `calc(50% + ${Math.round((row + dy - y) * TILE)}px)`,
            }}
          />
        )),
      )}
      <svg
        viewBox="0 0 32 40"
        aria-hidden
        className="absolute top-1/2 left-1/2 h-12 -translate-x-1/2 -translate-y-full drop-shadow-lg"
      >
        <path
          className="fill-accent"
          d="M16 0C7.2 0 0 7 0 15.7 0 27 16 40 16 40s16-13 16-24.3C32 7 24.8 0 16 0Z"
        />
        <circle cx="16" cy="15.5" r="6" className="fill-white" />
      </svg>
      <a
        href="https://www.openstreetmap.org/copyright"
        className="absolute right-0 bottom-0 bg-white/85 px-2 text-xs"
      >
        © OpenStreetMap
      </a>
    </div>
  );
}
