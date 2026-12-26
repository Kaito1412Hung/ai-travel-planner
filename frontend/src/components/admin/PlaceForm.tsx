"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Field } from "@/components/form/Field";
import { FormFooter } from "@/components/form/FormFooter";
import { Select } from "@/components/form/Select";
import { TextArea } from "@/components/form/TextArea";
import { TextField } from "@/components/form/TextField";
import { PlaceMap } from "@/components/place/PlaceMap";
import { apiPost, apiPut } from "@/lib/api";
import {
  type City,
  needsLicense,
  PLACE_TYPES,
  type Place,
  photoCode,
  photoUrl,
} from "@/lib/places";
import { useApiForm } from "@/lib/use-api-form";

const TYPES = PLACE_TYPES.map(({ slug, name }) => ({
  value: slug,
  label: name,
}));

/** "16.0612, 108.2272" (Google Maps chép ra dạng này) → hai số. Gõ sai dạng thì null */
function parsePosition(text: string) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*[,\s]\s*(\d+(?:\.\d+)?)\s*$/.exec(text);
  return match && { lat: Number(match[1]), lng: Number(match[2]) };
}

const inVietnam = ({ lat, lng }: { lat: number; lng: number }) =>
  lat >= 6 && lat <= 24 && lng >= 102 && lng <= 118;

/** Form dùng chung cho thêm và sửa. Có place là đang sửa */
export function PlaceForm({
  place,
  cities,
}: {
  place?: Place;
  cities: Pick<City, "slug" | "name">[];
}) {
  const router = useRouter();
  const [photoLink, setPhotoLink] = useState(
    place ? photoUrl(place.photo) : "",
  );
  const [positionText, setPositionText] = useState(
    place ? `${place.lat}, ${place.lng}` : "",
  );
  const photo = photoCode(photoLink);
  const position = parsePosition(positionText);

  const form = useApiForm(async ({ about, ...values }) => {
    const data = {
      ...values,
      photo: photo || photoLink, // không nhận ra thì gửi nguyên để backend báo lỗi
      about: String(about).split("\n"),
      lat: position?.lat,
      lng: position?.lng,
    };
    if (place) {
      await apiPut(`admin/places/${place.slug}`, data);
      router.refresh(); // để tên ở đầu trang đổi theo
      return "Đã lưu";
    }
    const added = await apiPost<{ place: Place }>("admin/places", data);
    router.push(`/quan-ly/dia-diem?moi=${added.place.slug}`);
    return "Đã thêm";
  });
  const { errors } = form;

  return (
    <form
      onSubmit={form.onSubmit}
      onChange={form.onChange}
      method="post"
      noValidate
      className="mt-6"
    >
      <div className="grid items-start gap-6 lg:grid-cols-[1.7fr_1fr]">
        <div className="space-y-6">
          <Section title="Thông tin chính">
            <TextField
              name="name"
              label="Tên địa điểm"
              placeholder="Cầu Rồng"
              maxLength={100}
              defaultValue={place?.name}
              hint={
                place && `Đổi tên thì địa chỉ /dia-diem/${place.slug} vẫn giữ`
              }
              error={errors.name}
            />
            <div className="grid gap-x-5 gap-y-6 md:grid-cols-2">
              <Field name="city" label="Điểm đến" error={errors.city}>
                <Select
                  id="city"
                  name="city"
                  empty="Chọn điểm đến"
                  options={cities.map(({ slug, name }) => ({
                    value: slug,
                    label: name,
                  }))}
                  defaultValue={place?.city}
                  error={errors.city}
                />
              </Field>
              <Field name="type" label="Loại" error={errors.type}>
                <Select
                  id="type"
                  name="type"
                  empty="Chọn loại"
                  options={TYPES}
                  defaultValue={place?.type}
                  error={errors.type}
                />
              </Field>
            </div>
            <TextField
              name="note"
              label="Mô tả ngắn"
              placeholder="Cầu hình rồng bắc qua sông Hàn"
              maxLength={150}
              defaultValue={place?.note}
              hint="Một câu, hiện trên thẻ địa điểm"
              error={errors.note}
            />
            <TextArea
              name="about"
              label="Bài giới thiệu"
              rows={9}
              defaultValue={place?.about.join("\n\n")}
              hint="Mỗi lần xuống dòng là một đoạn mới"
              error={errors.about}
            />
          </Section>
          <Section title="Trước khi đi">
            <div className="grid gap-x-5 gap-y-6 md:grid-cols-2">
              <TextField
                name="best"
                label="Nên đi lúc"
                placeholder="Buổi tối"
                maxLength={100}
                defaultValue={place?.best}
                error={errors.best}
              />
              <TextField
                name="stay"
                label="Chơi khoảng"
                placeholder="1 tiếng"
                maxLength={60}
                defaultValue={place?.stay}
                error={errors.stay}
              />
              <TextField
                name="ticket"
                label="Giá vé"
                placeholder="Miễn phí"
                maxLength={100}
                defaultValue={place?.ticket}
                hint="Chưa chắc giá thì ghi: Xem giá tại cổng"
                error={errors.ticket}
              />
              <TextField
                name="area"
                label="Khu vực"
                placeholder="Bờ sông Hàn"
                maxLength={100}
                defaultValue={place?.area}
                error={errors.area}
              />
            </div>
          </Section>
        </div>

        <div className="space-y-6">
          <Section title="Ảnh">
            <PhotoPreview key={photo} photo={photo} />
            <TextField
              name="photo"
              label="Địa chỉ ảnh"
              placeholder="https://images.unsplash.com/photo-..."
              value={photoLink}
              onChange={(event) => setPhotoLink(event.target.value)}
              hint="Mở ảnh trên Unsplash hoặc Wikimedia Commons, bấm chuột phải vào ảnh, chọn Sao chép địa chỉ hình ảnh"
              error={errors.photo}
            />
            <TextField
              name="photoBy"
              label="Người chụp"
              maxLength={100}
              defaultValue={place?.photoBy}
              error={errors.photoBy}
            />
            {needsLicense(photo) && (
              <TextField
                name="license"
                label="Giấy phép"
                placeholder="CC BY-SA 4.0"
                maxLength={50}
                defaultValue={place?.license}
                hint="Ghi ngay dưới ảnh trên Wikimedia Commons"
                error={errors.license}
              />
            )}
          </Section>
          <Section title="Vị trí">
            {position && inVietnam(position) && (
              <PlaceMap
                place={{ name: place?.name ?? "địa điểm mới", ...position }}
                className="h-52"
              />
            )}
            <TextField
              name="position"
              label="Toạ độ"
              placeholder="16.0612, 108.2272"
              value={positionText}
              onChange={(event) => setPositionText(event.target.value)}
              hint="Trên Google Maps, bấm chuột phải vào đúng chỗ rồi bấm dòng số đầu tiên để chép"
              error={errors.lat ?? errors.lng}
            />
          </Section>
        </div>
      </div>
      <FormFooter
        form={form}
        button={place ? "Lưu thay đổi" : "Thêm địa điểm"}
        className="sticky bottom-4 z-10 mt-6 rounded-2xl border shadow-lg shadow-ink/10"
      />
    </form>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-6 rounded-2xl border border-line bg-white p-7">
      <h2 className="text-xl">{title}</h2>
      {children}
    </section>
  );
}

/** Tải thử cỡ lớn nhất web dùng, để biết ảnh có đủ nét cho trang chi tiết không */
function PhotoPreview({ photo }: { photo: string }) {
  const [broken, setBroken] = useState(false);
  return (
    <div className="relative grid aspect-3/2 place-items-center overflow-hidden rounded-xl bg-field px-6 text-center text-sm">
      {!photo ? (
        <p>Dán địa chỉ ảnh bên dưới, ảnh sẽ hiện ở đây</p>
      ) : broken ? (
        <p className="text-danger">
          Không tải được ảnh này. Kiểm tra lại địa chỉ, ảnh Wikimedia phải rộng
          ít nhất 1920px.
        </p>
      ) : (
        <Image
          src={photoUrl(photo, true)}
          alt="Ảnh đang chọn"
          fill
          sizes="400px"
          onError={() => setBroken(true)}
          className="object-cover"
        />
      )}
    </div>
  );
}
