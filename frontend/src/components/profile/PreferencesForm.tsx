"use client";

import {
  Camera,
  Coffee,
  Flame,
  Landmark,
  MountainSnow,
  Store,
  Utensils,
  Waves,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Choices } from "@/components/form/Choices";
import { TextField } from "@/components/form/TextField";
import { apiPut } from "@/lib/api";
import type { User } from "@/lib/session";
import { useApiForm } from "@/lib/use-api-form";
import { Panel } from "./Panel";

const INTERESTS = [
  { value: "bien", label: "Biển", icon: Waves },
  { value: "nui-rung", label: "Núi rừng", icon: MountainSnow },
  { value: "di-tich", label: "Di tích", icon: Landmark },
  { value: "pho-cho", label: "Phố và chợ", icon: Store },
  { value: "am-thuc", label: "Ăn uống", icon: Utensils },
  { value: "chup-anh", label: "Chụp ảnh", icon: Camera },
  { value: "nghi-duong", label: "Nghỉ dưỡng", icon: Coffee },
  { value: "mao-hiem", label: "Mạo hiểm", icon: Flame },
];
const PACES = [
  { value: "slow", label: "Thong thả", note: "1 – 2 nơi mỗi ngày" },
  { value: "normal", label: "Vừa phải", note: "3 – 4 nơi mỗi ngày" },
  { value: "fast", label: "Đi nhiều", note: "5 nơi trở lên" },
];
const BUDGETS = [
  { value: "low", label: "Tiết kiệm", note: "Hostel, quán bình dân" },
  { value: "normal", label: "Vừa phải", note: "Khách sạn 2 – 3 sao" },
  { value: "high", label: "Thoải mái", note: "Khách sạn 4 – 5 sao" },
];

/** Mục Sở thích du lịch */
export function PreferencesForm({ user }: { user: User }) {
  const router = useRouter();
  const form = useApiForm(async ({ pace, budget, diet }, element) => {
    await apiPut("profile/preferences", {
      // Chọn nhiều ô cùng tên thì phải lấy bằng getAll
      interests: new FormData(element).getAll("interests"),
      pace: pace ?? "", // chưa chọn ô nào thì form không gửi mục này
      budget: budget ?? "",
      diet,
    });
    router.refresh(); // để thanh "hoàn thiện" ở cột trái tính lại
    return "Đã lưu";
  });
  const { errors } = form;

  return (
    <Panel
      title="Sở thích du lịch"
      note="Sau này AI sẽ dựa vào đây để lên lịch trình hợp với bạn."
      button="Lưu sở thích"
      form={form}
    >
      <Choices
        name="interests"
        label="Bạn thích gì?"
        hint="Chọn bao nhiêu cũng được"
        choices={INTERESTS}
        selected={user.interests}
        many
        className="grid-cols-2 lg:grid-cols-4"
        error={errors.interests}
      />
      <Choices
        name="pace"
        label="Nhịp độ chuyến đi"
        choices={PACES}
        selected={[user.pace]}
        className="grid-cols-3"
        error={errors.pace}
      />
      <Choices
        name="budget"
        label="Mức chi tiêu"
        choices={BUDGETS}
        selected={[user.budget]}
        className="grid-cols-3"
        error={errors.budget}
      />
      <TextField
        name="diet"
        label="Lưu ý ăn uống"
        placeholder="Ví dụ: ăn chay, dị ứng tôm"
        maxLength={200}
        defaultValue={user.diet}
        error={errors.diet}
      />
    </Panel>
  );
}
