import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPage } from "@/components/admin/AdminPage";
import { PlaceForm } from "@/components/admin/PlaceForm";
import { PlaceFormHeading } from "@/components/admin/PlaceFormHeading";
import { sortByName } from "@/lib/places";
import { findPlace } from "@/lib/places-api";
import { getAllCities } from "@/lib/session";

export const metadata: Metadata = { title: "Sửa địa điểm" };

export default async function EditPlacePage({
  params,
}: PageProps<"/quan-ly/dia-diem/[slug]">) {
  const { slug } = await params;
  return (
    <AdminPage>
      <EditPlace slug={slug} />
    </AdminPage>
  );
}

async function EditPlace({ slug }: { slug: string }) {
  const [place, cities] = await Promise.all([findPlace(slug), getAllCities()]);
  if (!place) notFound();
  return (
    <>
      <PlaceFormHeading>{`Sửa ${place.name}`}</PlaceFormHeading>
      <PlaceForm place={place} cities={sortByName(cities)} />
    </>
  );
}
