"use client";

import { useRouter } from "next/navigation";
import { Field } from "@/components/form/Field";
import { Select } from "@/components/form/Select";
import { TextArea } from "@/components/form/TextArea";
import { TextField } from "@/components/form/TextField";
import { apiPut } from "@/lib/api";
import { PROVINCES } from "@/lib/provinces";
import type { User } from "@/lib/session";
import { useApiForm } from "@/lib/use-api-form";
import { Panel } from "./Panel";

const GENDERS = [
  { value: "male", label: "Nam" },
  { value: "female", label: "Nữ" },
  { value: "other", label: "Khác" },
];

/** Dãy số từ from tới to, viết đủ 2 chữ số cho khớp dạng 2004-05-20 */
const numbers = (from: number, to: number) =>
  Array.from({ length: Math.abs(to - from) + 1 }, (_, index) => {
    const number = from + (to > from ? index : -index);
    return { value: String(number).padStart(2, "0"), label: String(number) };
  });
const DAYS = numbers(1, 31);
const MONTHS = numbers(1, 12);
const YEARS = numbers(new Date().getFullYear(), 1930);
const CITIES = PROVINCES.map((name) => ({ value: name, label: name }));

/** Mục Thông tin cá nhân. Email dùng để đăng nhập nên chỉ xem */
export function ProfileForm({ user }: { user: User }) {
  const router = useRouter();
  const form = useApiForm(async ({ day, month, year, ...values }, element) => {
    // Ba ô ngày, tháng, năm ghép lại. Mới chọn một phần thì backend báo "Ngày sinh chưa đúng"
    const birthday = day || month || year ? `${year}-${month}-${day}` : "";
    const saved = await apiPut<{ user: User }>("profile", {
      ...values,
      birthday,
    });
    // Backend dọn lại cho gọn ("+84 912..." → "0912..."), hiện đúng cái đã lưu
    for (const name of ["name", "phone", "bio"] as const)
      element.querySelector<HTMLInputElement>(`[name="${name}"]`)!.value =
        saved.user[name];
    router.refresh(); // để tên trên menu và cột trái đổi theo
    return "Đã lưu";
  });
  const { errors } = form;
  const [year = "", month = "", day = ""] = user.birthday?.split("-") ?? [];

  return (
    <Panel
      title="Thông tin cá nhân"
      note="Số điện thoại và ngày sinh chỉ mình bạn thấy."
      button="Lưu thay đổi"
      form={form}
    >
      <div className="grid gap-x-5 gap-y-6 md:grid-cols-2">
        <TextField
          name="name"
          label="Họ và tên"
          defaultValue={user.name}
          autoComplete="name"
          error={errors.name}
        />
        <Field name="city" label="Nơi đang sống" error={errors.city}>
          <Select
            id="city"
            name="city"
            empty="Chọn tỉnh, thành phố"
            options={CITIES}
            defaultValue={user.city}
            error={errors.city}
          />
        </Field>
        <Field name="gender" label="Giới tính" error={errors.gender}>
          <Select
            id="gender"
            name="gender"
            empty="Chọn giới tính"
            options={GENDERS}
            defaultValue={user.gender}
            error={errors.gender}
          />
        </Field>
        <Field name="day" label="Ngày sinh" error={errors.birthday}>
          <div className="grid grid-cols-3 gap-2.5">
            <Select
              id="day"
              name="day"
              empty="Ngày"
              options={DAYS}
              defaultValue={day}
              error={errors.birthday}
            />
            <Select
              name="month"
              aria-label="Tháng sinh"
              empty="Tháng"
              options={MONTHS}
              defaultValue={month}
              error={errors.birthday}
            />
            <Select
              name="year"
              aria-label="Năm sinh"
              empty="Năm"
              options={YEARS}
              defaultValue={year}
              error={errors.birthday}
            />
          </div>
        </Field>
      </div>
      <TextArea
        name="bio"
        label="Giới thiệu về bạn"
        placeholder="Ví dụ: Thích biển, mê hải sản, đi đâu cũng phải có cà phê sáng."
        maxLength={300}
        defaultValue={user.bio}
        hint="Tối đa 300 ký tự"
        error={errors.bio}
      />
      <div className="grid gap-x-5 gap-y-6 border-t border-line pt-6 md:grid-cols-2">
        <TextField
          name="phone"
          type="tel"
          label="Số điện thoại"
          placeholder="0912345678"
          defaultValue={user.phone}
          autoComplete="tel"
          error={errors.phone}
        />
        <TextField
          name="email"
          type="email"
          label="Email"
          value={user.email}
          hint="Dùng để đăng nhập nên không đổi được"
          disabled
        />
      </div>
    </Panel>
  );
}
