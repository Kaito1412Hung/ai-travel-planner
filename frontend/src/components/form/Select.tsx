"use client";

import { Check, ChevronDown, type LucideIcon } from "lucide-react";
import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { plain } from "@/lib/plain";
import { FIELD, fieldBorder, ICON_TILE, TILE_FIELD } from "./Field";

interface Option {
  value: string;
  label: string;
  /** Nhãn nằm bên phải, ví dụ số quyền của vai trò. Có nhãn thì mỗi dòng có thêm nút tròn ở đầu */
  tag?: ReactNode;
}

const CLEAR: Option = { value: "", label: "Bỏ chọn" };

interface SelectProps {
  id?: string;
  name: string;
  /** Chữ mờ khi chưa chọn, ví dụ "Ngày". Không có thì ô này lúc nào cũng phải chọn một dòng */
  empty?: string;
  options: Option[];
  defaultValue?: string;
  /** Chỉ để xem, không bấm được và form không gửi ô này */
  disabled?: boolean;
  error?: string;
  "aria-label"?: string;
  icon?: LucideIcon;
  /** Màu của icon, có thì icon nằm trong ô vuông màu nhạt giống TextField */
  iconColor?: string;
  /** Đi cùng icon trong khung tìm kiếm: chữ nhỏ nằm trên giá trị */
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
  disabled,
  error,
  title,
  "aria-label": ariaLabel = title,
  icon: Icon,
  iconColor,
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
  const fancy = options.some((option) => option.tag);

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
    flushSync(() => setValue(next)); // đổi xong ngay, để form đọc được giá trị mới ở dòng dưới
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
    <div className="group relative">
      {Icon && iconColor && (
        <span className={`${ICON_TILE} top-1/2 -translate-y-1/2 ${iconColor}`}>
          <Icon size={17} aria-hidden />
        </span>
      )}
      <button
        id={id}
        name={name} // để form tìm được và đưa con trỏ tới khi ô này sai
        type="button"
        disabled={disabled}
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
        className={`${FIELD} ${fieldBorder(error)} flex h-full cursor-pointer items-center disabled:cursor-not-allowed gap-2 text-left ${iconColor ? TILE_FIELD : ""}`}
      >
        {Icon && !iconColor && (
          <Icon size={21} aria-hidden className="mr-1 shrink-0 text-brand" />
        )}
        <span
          className={`min-w-0 grow ${Icon && !iconColor ? "font-medium" : ""}`}
        >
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
        {current?.tag && <span className="-my-1 shrink-0">{current.tag}</span>}
        <ChevronDown
          size={18}
          aria-hidden
          className={`shrink-0 text-body transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Ô ẩn giữ giá trị, để form gửi đi như một ô chọn bình thường */}
      <select
        ref={field}
        name={name}
        value={value}
        onChange={() => {}}
        disabled={disabled}
        hidden
      >
        <option value={value} />
      </select>

      {open && (
        // Lớp ngoài chừa khoảng trống bên dưới, để danh sách không dính sát mép hộp nổi
        <div className="pointer-events-none absolute inset-x-0 top-full z-20 pt-2 pb-5">
          <ul
            ref={list}
            id={listId}
            role="listbox"
            aria-label={ariaLabel ?? empty}
            onMouseDown={(event) => event.preventDefault()} // bấm trong danh sách không làm nó tự đóng
            className={`pointer-events-auto max-h-76 scroll-mb-5 overflow-y-auto overscroll-contain rounded-xl border border-line bg-white shadow-xl shadow-ink/15 [scrollbar-color:var(--color-line)_transparent] [scrollbar-width:thin] ${fancy ? "space-y-1 p-2" : "p-1.5"}`}
          >
            {rows.map((row, index) => {
              const selected = row.value === value;
              const shared = {
                id: `${listId}-${index}`,
                role: "option",
                "aria-selected": selected,
                onMouseMove: () => setActive(index),
                onClick: () => choose(index),
              };
              return fancy ? (
                <li
                  key={row.value}
                  {...shared}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 font-semibold transition-colors ${selected ? "border-brand bg-brand-soft text-brand" : index === active ? "border-line bg-field text-ink" : "border-transparent text-ink"}`}
                >
                  <span
                    className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${selected ? "border-brand bg-brand text-white" : index === active ? "border-brand bg-white" : "border-line bg-white"}`}
                  >
                    {selected && (
                      <Check size={12} strokeWidth={4} aria-hidden />
                    )}
                  </span>
                  <span className="min-w-0 grow wrap-anywhere">
                    {row.label}
                  </span>
                  {row.tag}
                </li>
              ) : (
                <li
                  key={row.value}
                  {...shared}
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
        </div>
      )}
    </div>
  );
}
