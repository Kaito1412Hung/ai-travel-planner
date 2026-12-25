"use client";

import { Check, ChevronDown, type LucideIcon } from "lucide-react";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { plain } from "@/lib/plain";
import { FIELD, fieldBorder } from "./Field";

const CLEAR = { value: "", label: "Bỏ chọn" };

interface SelectProps {
  id?: string;
  name: string;
  /** Chữ mờ khi chưa chọn, ví dụ "Ngày". Không có thì ô này lúc nào cũng phải chọn một dòng */
  empty?: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  error?: string;
  "aria-label"?: string;
  /** Hai ô dưới dành cho khung tìm kiếm: icon bên trái, chữ nhỏ nằm trên giá trị */
  icon?: LucideIcon;
  title?: string;
  /** Chạy ngay khi chọn sang dòng khác */
  onChoose?: (value: string) => void;
}

/**
 * Ô chọn tự làm, vì danh sách của thẻ <select> do trình duyệt vẽ: không chỉnh đẹp được và hay lật lên trên.
 * Danh sách luôn xổ xuống dưới. Dùng được bằng bàn phím: mũi tên, Enter, Esc, gõ chữ để nhảy tới.
 */
export function Select({
  id,
  name,
  empty,
  options,
  defaultValue = "",
  error,
  title,
  "aria-label": ariaLabel = title,
  icon: Icon,
  onChoose,
}: SelectProps) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0); // dòng đang tô nền
  const listId = useId();
  const list = useRef<HTMLUListElement>(null);
  const field = useRef<HTMLSelectElement>(null);
  const typed = useRef({ text: "", at: 0 });

  // Ô được phép để trống mà đã chọn rồi thì thêm dòng đầu để bỏ chọn
  const rows = empty && value ? [CLEAR, ...options] : options;
  const current = options.find((option) => option.value === value);

  const showRow = (index: number) =>
    list.current?.children[index]?.scrollIntoView({ block: "nearest" });

  // Vừa mở: tới dòng đang chọn, rồi trang tự cuộn nếu danh sách bị khuất
  useEffect(() => {
    if (!open) return;
    list.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
    list.current?.scrollIntoView({ block: "nearest" });
  }, [open]);

  function show() {
    setActive(
      Math.max(
        rows.findIndex((row) => row.value === value),
        0,
      ),
    );
    setOpen(true);
  }

  function moveTo(index: number) {
    const next = Math.min(Math.max(index, 0), rows.length - 1);
    setActive(next);
    showRow(next);
  }

  function choose(index: number) {
    const next = rows[index].value;
    setOpen(false);
    if (next === value) return;
    setValue(next);
    onChoose?.(next);
    // Báo cho form biết vừa có thay đổi, giống ô nhập bình thường
    field.current?.dispatchEvent(new Event("change", { bubbles: true }));
  }

  /** Gõ "da n" → tới "Đà Nẵng". Ngừng gõ 0,8 giây thì tính lại từ đầu */
  function jumpTo(key: string, now: number) {
    const { text, at } = typed.current;
    typed.current = {
      text: (now - at < 800 ? text : "") + plain(key),
      at: now,
    };
    const found = rows.findIndex((row) =>
      plain(row.label).startsWith(typed.current.text),
    );
    if (found >= 0) moveTo(found);
  }

  function onKeyDown(event: KeyboardEvent) {
    const { key } = event;
    if (event.ctrlKey || event.metaKey || event.altKey || key === "Tab") return;
    if (!open) {
      // Enter và phím cách thì nút tự mở như khi bấm chuột
      if (key !== "ArrowDown" && key !== "ArrowUp") return;
      show();
    } else if (key === "ArrowDown") moveTo(active + 1);
    else if (key === "ArrowUp") moveTo(active - 1);
    else if (key === "Home") moveTo(0);
    else if (key === "End") moveTo(rows.length - 1);
    else if (key === "Escape") setOpen(false);
    else if (key === "Enter") choose(active);
    else if (key === " " && event.timeStamp - typed.current.at >= 800)
      choose(active);
    else if (key.length === 1) jumpTo(key, event.timeStamp);
    else return;
    event.preventDefault();
  }

  return (
    <div className="relative">
      <button
        id={id}
        name={name} // để form tìm được và đưa con trỏ tới khi ô này sai
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-invalid={Boolean(error)}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
        className={`${FIELD} ${fieldBorder(error)} flex h-full cursor-pointer items-center gap-2 text-left`}
      >
        {Icon && (
          <Icon size={21} aria-hidden className="mr-1 shrink-0 text-brand" />
        )}
        <span className={`min-w-0 grow ${Icon ? "font-medium" : ""}`}>
          {title && (
            <span className="block text-sm leading-snug font-normal text-body">
              {title}
            </span>
          )}
          <span
            className={`block truncate ${title ? "leading-snug" : ""} ${current ? "" : "text-body"}`}
          >
            {current?.label ?? empty}
          </span>
        </span>
        <ChevronDown
          size={18}
          aria-hidden
          className={`shrink-0 text-body transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Ô ẩn giữ giá trị, để form gửi đi như một ô chọn bình thường */}
      <select ref={field} name={name} value={value} onChange={() => {}} hidden>
        <option value={value} />
      </select>

      {open && (
        <ul
          ref={list}
          id={listId}
          role="listbox"
          aria-label={ariaLabel ?? empty}
          onMouseDown={(event) => event.preventDefault()} // bấm trong danh sách không làm nó tự đóng
          className="absolute inset-x-0 top-full z-20 mt-2 max-h-66 scroll-mb-5 overflow-y-auto overscroll-contain rounded-xl border border-line bg-white p-1.5 shadow-xl shadow-ink/15 [scrollbar-color:var(--color-line)_transparent] [scrollbar-width:thin]"
        >
          {rows.map((row, index) => {
            const selected = row.value === value;
            return (
              <li
                key={row.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={selected}
                onMouseMove={() => setActive(index)}
                onClick={() => choose(index)}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 ${index === active ? "bg-brand-soft" : ""} ${selected ? "font-semibold text-brand" : row === CLEAR ? "text-body" : "text-ink"}`}
              >
                {row.label}
                {selected && (
                  <Check size={17} aria-hidden className="shrink-0" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
