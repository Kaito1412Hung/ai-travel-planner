import { PhotoTile } from "@/components/places/PhotoTile";
import { SectionTitle } from "@/components/SectionTitle";
import { byDistance, type Place, placeHref } from "@/lib/places";
import { getPlaces } from "@/lib/places-api";

const NEAR_KM = 50;

/** Cuối trang: các nơi gần đó. Chỗ nào quanh đó ít địa điểm thì gợi ý thêm nơi cùng loại */
export async function MorePlaces({ place }: { place: Place }) {
  const others = byDistance(await getPlaces(), place);
  const near = others
    .filter(({ km }) => km <= NEAR_KM)
    .slice(0, 5)
    .map(({ place: other, km }) => ({
      place: other,
      note: km < 1 ? "Cách chưa tới 1 km" : `Cách khoảng ${Math.round(km)} km`,
    }));
  const enough = near.length >= 3;
  const similar = others
    .filter(({ place: other, km }) => km > NEAR_KM && other.type === place.type)
    .map(({ place: other }) => ({
      place: other,
      note: other.cityName,
    }));
  const list = enough ? near : [...near, ...similar].slice(0, 4);
  const mosaic = list.length === 5; // 5 ô thì ô đầu to gấp đôi, ít hơn thì xếp một hàng

  return (
    <section>
      <SectionTitle
        title={enough ? "Đi tiếp chỗ nào gần đây?" : "Có thể bạn cũng thích"}
      />
      <div
        className={`grid gap-4 ${mosaic ? "md:grid-cols-[1.6fr_1fr_1fr] md:grid-rows-[12.5rem_12.5rem]" : "md:auto-cols-fr md:grid-flow-col"}`}
      >
        {list.map(({ place: other, note }, index) => (
          <PhotoTile
            key={other.slug}
            href={placeHref(other)}
            photo={other.photo}
            title={other.name}
            note={note}
            big={mosaic && index === 0}
            className={
              mosaic ? `min-h-50 ${index === 0 ? "md:row-span-2" : ""}` : "h-65"
            }
          />
        ))}
      </div>
    </section>
  );
}
