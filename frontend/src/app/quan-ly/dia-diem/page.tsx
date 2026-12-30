import { CircleCheck, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeading } from "@/components/admin/AdminHeading";
import { AdminPage } from "@/components/admin/AdminPage";
import { Pager } from "@/components/admin/Pager";
import { PlaceFilters } from "@/components/admin/PlaceFilters";
import { PlaceTable } from "@/components/admin/PlaceTable";
import { filterQuery } from "@/components/explore/filter-href";
import { PLACE_TYPES, placeHref, sortByName } from "@/lib/places";
import { getCities, getPlaces, searchPlaces } from "@/lib/places-api";

export const metadata: Metadata = { title: "Quản lý địa điểm" };

const PAGE_SIZE = 20;
type SearchParams = PageProps<"/quan-ly/dia-diem">["searchParams"];

export default function PlacesPage({
  searchParams,
}: PageProps<"/quan-ly/dia-diem">) {
  return (
    <AdminPage>
      <Places searchParams={searchParams} />
    </AdminPage>
  );
}

/** Bộ lọc và số trang nằm trên địa chỉ: ?noi=da-nang&loai=bien&q=cau&trang=2. Mới thêm đứng trước */
async function Places({ searchParams }: { searchParams: SearchParams }) {
  const [params, cities] = await Promise.all([searchParams, getCities()]);
  const filter = {
    q: typeof params.q === "string" ? params.q.trim().slice(0, 100) : "",
    city: cities.find(({ slug }) => slug === params.noi)?.slug ?? "",
    type: PLACE_TYPES.find(({ slug }) => slug === params.loai)?.slug ?? "",
  };
  const query = filterQuery(filter);
  const places = (await searchPlaces(filter)).toReversed();
  const pages = Math.max(Math.ceil(places.length / PAGE_SIZE), 1);
  const page = Math.min(
    Math.max(Math.trunc(Number(params.trang)) || 1, 1),
    pages,
  );
  // Vừa thêm xong thì form đưa về đây kèm ?moi=ten-dia-diem
  const added =
    typeof params.moi === "string" &&
    (await getPlaces()).find(({ slug }) => slug === params.moi);

  return (
    <>
      <AdminHeading
        title="Quản lý địa điểm"
        count={places.length}
        note="Thêm, sửa, xoá những chỗ khách thấy trên web"
      >
        <Link href="/quan-ly/them-dia-diem" className="btn-accent gap-2">
          <Plus size={20} aria-hidden />
          Thêm địa điểm
        </Link>
      </AdminHeading>
      {added && (
        <p
          role="status"
          className="mt-5 flex items-center gap-2 rounded-xl bg-brand-soft px-4 py-3 text-ink"
        >
          <CircleCheck size={20} aria-hidden className="text-brand" />
          Đã thêm {added.name}.
          <Link
            href={placeHref(added)}
            className="font-semibold text-brand underline-offset-4 hover:underline"
          >
            Xem trên web
          </Link>
        </p>
      )}
      {/* key đổi thì React vẽ lại, nhờ vậy các ô luôn khớp với địa chỉ */}
      <PlaceFilters
        key={query.toString()}
        filter={filter}
        cities={sortByName(cities)}
      />
      {/* Sang trang khác hoặc đổi bộ lọc thì câu "Đã xoá..." cũng mất theo */}
      <PlaceTable
        key={`${query}&${params.trang}`}
        places={places.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)}
        footer={
          <Pager
            page={page}
            pageSize={PAGE_SIZE}
            total={places.length}
            hrefOf={(to) => {
              const target = new URLSearchParams(query);
              target.set("trang", String(to));
              return `/quan-ly/dia-diem?${target}`;
            }}
          />
        }
      />
    </>
  );
}
