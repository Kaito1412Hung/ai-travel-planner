import { CircleCheck, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminPage } from "@/components/admin/AdminPage";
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
      <div className="flex flex-wrap items-center justify-between gap-4 pt-10">
        <h1 className="text-3xl">Quản lý địa điểm</h1>
        <Link href="/quan-ly/them-dia-diem" className="btn-accent gap-2">
          <Plus size={20} aria-hidden />
          Thêm địa điểm
        </Link>
      </div>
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
      <p className="mt-5 mb-2.5">{places.length} địa điểm</p>
      {/* Sang trang khác hoặc đổi bộ lọc thì câu "Đã xoá..." cũng mất theo */}
      <PlaceTable
        key={`${query}&${params.trang}`}
        places={places.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)}
      />
      {pages > 1 && (
        <nav
          aria-label="Chuyển trang"
          className="mt-5 flex items-center justify-center gap-5"
        >
          <PageLink query={query} page={page - 1} pages={pages}>
            Trang trước
          </PageLink>
          <span>
            Trang {page} / {pages}
          </span>
          <PageLink query={query} page={page + 1} pages={pages}>
            Trang sau
          </PageLink>
        </nav>
      )}
    </>
  );
}

/** Hết trang thì chỉ còn chữ mờ, không bấm được */
function PageLink({
  query,
  page,
  pages,
  children,
}: {
  query: URLSearchParams;
  page: number;
  pages: number;
  children: string;
}) {
  if (page < 1 || page > pages)
    return <span className="font-semibold opacity-40">{children}</span>;
  const params = new URLSearchParams(query);
  params.set("trang", String(page));
  return (
    <Link
      href={`/quan-ly/dia-diem?${params}`}
      className="font-semibold text-brand underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}
