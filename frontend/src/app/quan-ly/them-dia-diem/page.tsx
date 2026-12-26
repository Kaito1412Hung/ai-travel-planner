import type { Metadata } from "next";
import { AdminPage } from "@/components/admin/AdminPage";
import { PlaceForm } from "@/components/admin/PlaceForm";
import { PlaceFormHeading } from "@/components/admin/PlaceFormHeading";
import { sortByName } from "@/lib/places";
import { getAllCities } from "@/lib/session";

export const metadata: Metadata = { title: "Thêm địa điểm" };

export default function AddPlacePage() {
  return (
    <AdminPage>
      <AddPlace />
    </AdminPage>
  );
}

async function AddPlace() {
  const cities = await getAllCities();
  return (
    <>
      <PlaceFormHeading>Thêm địa điểm</PlaceFormHeading>
      <PlaceForm cities={sortByName(cities)} />
    </>
  );
}
