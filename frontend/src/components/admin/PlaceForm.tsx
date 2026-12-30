"use client";

import {
  BookOpenText,
  FilePenLine,
  Image as ImageIcon,
  type LucideIcon,
  MapPin,
  TicketCheck,
} from "lucide-react";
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
import { HoursField, readHours } from "./HoursField";
import { ICON_COLORS, type IconColor } from "./icon-colors";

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

/** Hàng có ảnh hoặc bản đồ xem thử bên trái, các ô nhập bên phải */
const WITH_PREVIEW = "grid items-start gap-7 lg:grid-cols-[21rem_1fr]";
const EMPTY_PREVIEW =
  "grid aspect-3/2 place-items-center rounded-xl bg-field px-6 text-center text-sm text-balance";

/** Form dùng chung cho thêm và sửa, xếp dọc 5 khung. Có place là đang sửa */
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
      ...readHours(values as Record<string, string>),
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
      className="mt-5 space-y-5"
    >
      <Section icon={FilePenLine} color="violet" title="Thông tin chính">
        <div className="grid gap-x-5 gap-y-6 md:grid-cols-[2fr_1fr_1fr]">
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
      </Section>

      <Section icon={ImageIcon} color="sky" title="Ảnh">
        <div className={WITH_PREVIEW}>
          <PhotoPreview key={photo} photo={photo} />
          <div className="space-y-6">
            <TextField
              name="photo"
              label="Địa chỉ ảnh"
              placeholder="https://images.unsplash.com/photo-..."
              value={photoLink}
              onChange={(event) => setPhotoLink(event.target.value)}
              hint="Mở ảnh trên Unsplash hoặc Wikimedia Commons, bấm chuột phải vào ảnh, chọn Sao chép địa chỉ hình ảnh"
              error={errors.photo}
            />
            <div className="grid gap-x-5 gap-y-6 md:grid-cols-2">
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
            </div>
          </div>
        </div>
      </Section>

      <Section icon={BookOpenText} color="accent" title="Bài giới thiệu">
        <TextArea
          name="about"
          label="Bài giới thiệu"
          hideLabel
          grow
          defaultValue={place?.about.join("\n\n")}
          hint="Mỗi lần xuống dòng là một đoạn mới"
          error={errors.about}
        />
      </Section>

      <Section icon={TicketCheck} color="brand" title="Trước khi đi">
        <div className="grid gap-x-5 gap-y-6 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <HoursField
            place={place}
            errors={errors}
            clearErrors={form.clearErrors}
          />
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
        </div>
      </Section>

      <Section icon={MapPin} color="red" title="Vị trí">
        <div className={WITH_PREVIEW}>
          {position && inVietnam(position) ? (
            <PlaceMap
              place={{ name: place?.name ?? "địa điểm mới", ...position }}
              className="aspect-3/2"
            />
          ) : (
            <p className={EMPTY_PREVIEW}>
              Dán toạ độ vào ô bên cạnh, bản đồ sẽ hiện ở đây
            </p>
          )}
          <div className="space-y-6">
            <TextField
              name="position"
              label="Toạ độ"
              placeholder="16.0612, 108.2272"
              value={positionText}
              onChange={(event) => {
                setPositionText(event.target.value);
                form.clearErrors("lat", "lng"); // backend báo lỗi theo hai tên này, không phải "position"
              }}
              hint="Trên Google Maps, bấm chuột phải vào đúng chỗ rồi bấm dòng số đầu tiên để chép"
              error={errors.lat ?? errors.lng}
            />
            <div className="grid gap-x-5 gap-y-6 md:grid-cols-[1fr_1.7fr]">
              <TextField
                name="area"
                label="Khu vực"
                placeholder="Bờ sông Hàn"
                maxLength={100}
                defaultValue={place?.area}
                error={errors.area}
              />
              <TextField
                name="address"
                label="Địa chỉ"
                placeholder="Đường Nguyễn Văn Linh, Hải Châu"
                maxLength={200}
                defaultValue={place?.address}
                hint="Chưa rõ thì để trống"
                error={errors.address}
              />
            </div>
          </div>
        </div>
      </Section>

      <FormFooter
        form={form}
        button={place ? "Lưu thay đổi" : "Thêm địa điểm"}
        className="pt-1"
      />
    </form>
  );
}

/** Một khung của form, có icon màu riêng để nhìn lướt là biết khung nào */
function Section({
  icon: Icon,
  color,
  title,
  children,
}: {
  icon: LucideIcon;
  color: IconColor;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-6 rounded-2xl border border-line bg-white p-7">
      <h2 className="flex items-center gap-3.5 text-[1.3125rem]">
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-xl text-white ${ICON_COLORS[color]}`}
        >
          <Icon size={21} aria-hidden />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Tải thử cỡ lớn nhất web dùng, để biết ảnh có đủ nét cho trang chi tiết không */
function PhotoPreview({ photo }: { photo: string }) {
  const [broken, setBroken] = useState(false);
  return (
    <div className={`relative overflow-hidden ${EMPTY_PREVIEW}`}>
      {!photo ? (
        <p>Dán địa chỉ vào ô bên cạnh, ảnh sẽ hiện ở đây</p>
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
