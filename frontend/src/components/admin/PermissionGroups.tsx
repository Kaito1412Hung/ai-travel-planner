"use client";

import { useState } from "react";
import { Choices } from "@/components/form/Choices";
import { groupPermissions, type Permission } from "@/lib/permissions";

/** Các quyền chia theo nhóm, có nút chọn hoặc bỏ cả nhóm. Form tự gửi các ô được chọn với tên "permissions" */
export function PermissionGroups({
  permissions,
  selected,
  locked,
}: {
  permissions: Permission[];
  selected: string[];
  /** Chỉ để xem */
  locked: boolean;
}) {
  const [chosen, setChosen] = useState(selected);

  const pick = (codes: string[], on: boolean) =>
    setChosen((now) => [
      ...now.filter((code) => !codes.includes(code)),
      ...(on ? codes : []),
    ]);

  return (
    <>
      <h3 className="text-lg">
        Quyền được gán ({chosen.length}/{permissions.length})
      </h3>
      {locked && (
        <p className="mt-0.5 text-sm">Quản trị viên luôn có đủ quyền</p>
      )}
      <div className="mt-4 space-y-5">
        {groupPermissions(permissions).map(({ group, items }) => {
          const codes = items.map(({ code }) => code);
          const full = codes.every((code) => chosen.includes(code));
          return (
            <div key={group}>
              <div className="flex items-center justify-between gap-4">
                <h4 className="font-semibold text-ink">{group}</h4>
                {!locked && items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => pick(codes, !full)}
                    aria-label={`${full ? "Bỏ chọn" : "Chọn"} cả nhóm ${group}`}
                    className="cursor-pointer font-medium text-brand hover:underline"
                  >
                    {full ? "Bỏ chọn cả nhóm" : "Chọn cả nhóm"}
                  </button>
                )}
              </div>
              <Choices
                name="permissions"
                label={group}
                hideLabel
                choices={items.map(({ code, name }) => ({
                  value: code,
                  label: name,
                }))}
                selected={chosen}
                onPick={(code, on) => pick([code], on)}
                many
                mark
                disabled={locked}
                className="grid-cols-2"
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
