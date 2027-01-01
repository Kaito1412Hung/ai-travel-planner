"use client";

import { Check, Minus } from "lucide-react";
import { useState } from "react";
import {
  groupPermissions,
  matchesPermission,
  type Permission,
} from "@/lib/permissions";
import {
  CHIP,
  PermissionRow,
  PermissionRows,
  PermissionSearch,
} from "./PermissionRows";

/**
 * Chọn quyền cho vai trò: mỗi nhóm một hàng, bấm ô vuông cạnh tên nhóm là chọn cả nhóm, có ô tìm.
 * Quyền bị ô tìm giấu đi vẫn nằm trong form nên lưu không bị mất
 */
export function PermissionGroups({
  permissions,
  selected,
  locked = false,
  note,
  error,
}: {
  permissions: Permission[];
  selected: string[];
  /** Chỉ để xem */
  locked?: boolean;
  /** Câu nhắc dưới tiêu đề */
  note?: string;
  error?: string;
}) {
  const [chosen, setChosen] = useState(selected);
  const [q, setQ] = useState("");
  const found = permissions.filter((item) => matchesPermission(item, q));

  const pick = (codes: string[], on: boolean) =>
    setChosen((now) => [
      ...now.filter((code) => !codes.includes(code)),
      ...(on ? codes : []),
    ]);

  return (
    <>
      <div>
        <h3 className="font-sans font-semibold">
          Quyền được gán ({chosen.length}/{permissions.length})
        </h3>
        {note && <p className="mt-0.5 text-sm">{note}</p>}
        <div className="mt-3">
          <PermissionSearch value={q} onChange={setQ} />
        </div>
        {error && <p className="mt-2 text-sm text-danger">{error}</p>}
      </div>
      <fieldset disabled={locked} className="mt-3">
        <legend className="sr-only">Các quyền</legend>
        <PermissionRows
          empty={found.length ? undefined : `Không có quyền nào khớp "${q}"`}
        >
          {groupPermissions(permissions).map(({ group, items }) => {
            const shown = items.filter((item) => found.includes(item));
            const given = items.filter(({ code }) => chosen.includes(code));
            return (
              <PermissionRow
                key={group}
                hidden={!shown.length}
                count={`${given.length}/${items.length}`}
                head={
                  <GroupCheck
                    group={group}
                    on={given.length === items.length}
                    some={given.length > 0}
                    // Đang tìm thì chỉ chọn những quyền đang thấy
                    onPick={() => {
                      const codes = shown.map(({ code }) => code);
                      pick(
                        codes,
                        !codes.every((code) => chosen.includes(code)),
                      );
                    }}
                  />
                }
              >
                {items.map((item) => (
                  <label
                    key={item.code}
                    hidden={!shown.includes(item)}
                    title={item.note}
                    className={`${CHIP} group cursor-pointer border-line text-body transition-colors select-none hover:border-body/50 has-checked:border-brand has-checked:bg-brand-soft has-checked:text-brand has-focus-visible:ring-3 has-focus-visible:ring-brand/25 has-disabled:cursor-default has-disabled:hover:border-line has-disabled:has-checked:hover:border-brand`}
                  >
                    <input
                      type="checkbox"
                      name="permissions"
                      value={item.code}
                      checked={chosen.includes(item.code)}
                      onChange={(event) =>
                        pick([item.code], event.target.checked)
                      }
                      className="sr-only"
                    />
                    <CheckBox className="border-body/40 bg-white group-has-checked:border-brand group-has-checked:bg-brand">
                      <Check size={11} strokeWidth={4} aria-hidden />
                    </CheckBox>
                    {item.name}
                  </label>
                ))}
              </PermissionRow>
            );
          })}
        </PermissionRows>
      </fieldset>
    </>
  );
}

const CheckBox = ({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) => (
  <span
    className={`grid size-4.5 shrink-0 place-items-center rounded border text-white transition-colors ${className}`}
  >
    {children}
  </span>
);

/** Ô vuông của cả nhóm: đủ thì dấu tích, có vài quyền thì dấu gạch ngang */
function GroupCheck({
  group,
  on,
  some,
  onPick,
}: {
  group: string;
  on: boolean;
  some: boolean;
  onPick: () => void;
}) {
  const Mark = on ? Check : Minus;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on ? true : some ? "mixed" : false}
      title={on ? "Bỏ chọn cả nhóm" : "Chọn cả nhóm"}
      onClick={onPick}
      className="flex cursor-pointer items-center gap-2 text-left hover:text-brand disabled:cursor-default disabled:text-ink"
    >
      <CheckBox
        className={some ? "border-brand bg-brand" : "border-body/40 bg-white"}
      >
        {some && <Mark size={11} strokeWidth={4} aria-hidden />}
      </CheckBox>
      {group}
    </button>
  );
}
