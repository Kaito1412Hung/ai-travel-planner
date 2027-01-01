"use client";

import { FolderPlus, Layers } from "lucide-react";
import { useState } from "react";
import { Field } from "@/components/form/Field";
import { Select } from "@/components/form/Select";
import { TextField } from "@/components/form/TextField";
import { guessGroup, OTHER_GROUP } from "@/lib/permissions";

const NEW = "+"; // dòng "Tạo nhóm mới" trong danh sách

/** Nhóm người dùng chọn. Đang tạo nhóm mới thì có thêm ô thứ hai cùng tên, nên lấy ô cuối */
export const groupIn = (data: FormData) => String(data.getAll("group").at(-1));

/**
 * Ô Nhóm của quyền: chọn nhóm đang có hoặc tạo nhóm mới.
 * Chưa tự chọn thì web đoán theo tên quyền, đoán không ra thì để "Quyền khác"
 */
export function GroupField({
  name,
  groups,
  current,
  error,
}: {
  /** Tên quyền đang gõ */
  name: string;
  groups: string[];
  /** Nhóm hiện tại khi sửa quyền */
  current?: string;
  error?: string;
}) {
  // guessed: nhóm đang đoán lúc người dùng tự chọn, giữ lại để ô chọn không bị vẽ lại từ đầu
  const [picked, setPicked] = useState<{ value: string; guessed: string }>();
  const guessed =
    picked?.guessed ?? current ?? guessGroup(name, groups) ?? OTHER_GROUP;
  const creating = picked?.value === NEW;

  return (
    <div className="space-y-3">
      <Field
        name="group-pick"
        label="Nhóm"
        error={creating ? undefined : error}
      >
        <Select
          key={guessed} // đoán ra nhóm khác thì ô chọn đổi theo
          id="group-pick"
          name="group"
          icon={Layers}
          iconColor="bg-brand/10 text-brand"
          // Hai dòng hay dùng nằm trên cùng, danh sách dài cũng không bị khuất
          options={[
            { value: NEW, label: "+ Tạo nhóm mới" },
            ...[
              OTHER_GROUP,
              ...groups.filter((group) => group !== OTHER_GROUP),
            ].map((group) => ({ value: group, label: group })),
          ]}
          defaultValue={guessed}
          onChoose={(value) => setPicked({ value, guessed })}
        />
      </Field>
      {creating && (
        <TextField
          name="group"
          label="Tên nhóm mới"
          icon={FolderPlus}
          iconColor="bg-brand/10 text-brand"
          maxLength={40}
          autoComplete="off"
          autoFocus
          placeholder="Ví dụ: Nhân viên"
          error={error}
        />
      )}
    </div>
  );
}
