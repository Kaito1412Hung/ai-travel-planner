"use client";

import { ImagePlus, LoaderCircle } from "lucide-react";
import Image from "next/image";
import { type ChangeEvent, useEffect, useRef, useState } from "react";
import { TextField } from "@/components/form/TextField";
import { ApiError, apiPost, apiPostForBlob } from "@/lib/api";
import { isUploaded, photoCode, photoUrl, realPhotoLink } from "@/lib/places";
import { shrinkPhoto } from "@/lib/shrink-photo";

/** Ngừng gõ chừng này mới đi lấy ảnh, để không gọi theo từng chữ */
const TYPING_DELAY = 500;

/** Lấy ảnh từ máy hoặc từ link, thu nhỏ rồi lưu lên web. Trả về mã ảnh */
async function upload(source: File | string) {
  let file: Blob;
  if (source instanceof File) file = source;
  else if (source.startsWith("data:"))
    file = await fetch(source).then((res) => res.blob()); // ảnh nằm sẵn trong link, Google Hình ảnh hay chép ra dạng này
  else
    file = await apiPostForBlob("admin/place-photos/from-link", {
      link: source,
    });
  const small = await shrinkPhoto(file).catch(() => {
    throw new ApiError("Không đọc được ảnh này, hãy chọn ảnh khác");
  });
  const body = new FormData();
  body.set("image", small, "anh.jpg");
  return (await apiPost<{ photo: string }>("admin/place-photos", body)).photo;
}

/**
 * Ảnh của địa điểm: xem thử bên trái, bên phải là ô dán địa chỉ (link ảnh của trang nào cũng được)
 * và các ô khác của khung. Chọn ảnh từ máy thì bấm nút trên ảnh.
 */
export function PhotoField({
  photo,
  onChange,
  onPending,
  error,
  children,
}: {
  /** Mã ảnh, trống là chưa có */
  photo: string;
  onChange: (photo: string) => void;
  /** Đang lấy ảnh thì form chưa lưu được */
  onPending: (pending: boolean) => void;
  error?: string;
  children: React.ReactNode;
}) {
  // Ảnh đã lưu trên web thì không có địa chỉ gốc để hiện
  const [link, setLink] = useState(
    photo && !isUploaded(photo) ? photoUrl(photo) : "",
  );
  const [pending, setPending] = useState(false);
  const [problem, setProblem] = useState("");
  const latest = useRef(0); // đổi ảnh khi ảnh trước chưa tải xong: chỉ nhận ảnh sau cùng
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      latest.current++;
    },
    [],
  );

  function busy(value: boolean) {
    setPending(value);
    onPending(value);
  }

  function load(source: File | string, delay: number) {
    const turn = ++latest.current;
    busy(true);
    timer.current = setTimeout(async () => {
      try {
        const added = await upload(source);
        if (turn === latest.current) onChange(added);
      } catch (err) {
        const { message, errors } = err as ApiError;
        if (turn === latest.current) setProblem(errors?.link ?? message);
      }
      if (turn === latest.current) busy(false);
    }, delay);
  }

  /** Bỏ ảnh đang tải dở (nếu có) và câu báo lỗi cũ */
  function reset() {
    clearTimeout(timer.current);
    latest.current++;
    busy(false);
    setProblem("");
  }

  function changeLink(text: string) {
    reset();
    const typed = realPhotoLink(text);
    // Link "data:" dài cả trăm nghìn chữ, không để nằm trong ô
    setLink(typed.startsWith("data:") ? "" : text);
    const code = photoCode(typed);
    onChange(code);
    if (typed && !code) load(typed, TYPING_DELAY);
  }

  function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    reset();
    setLink("");
    load(file, 0);
    input.value = ""; // để chọn lại đúng ảnh đó vẫn được
  }

  return (
    <div className="grid items-start gap-7 lg:grid-cols-[21rem_1fr]">
      <PhotoPreview
        key={photo}
        photo={photo}
        pending={pending}
        onChoose={chooseFile}
      />
      <div className="space-y-6">
        <TextField
          name="photo"
          label="Địa chỉ ảnh"
          placeholder="https://..."
          value={link}
          onChange={(event) => changeLink(event.target.value)}
          hint={
            isUploaded(photo) && !link
              ? "Ảnh đã lưu trên web. Muốn đổi thì dán địa chỉ ảnh khác vào đây"
              : "Bấm chuột phải vào ảnh trên trang bất kỳ, chọn Sao chép địa chỉ hình ảnh rồi dán vào đây"
          }
          error={problem || error}
        />
        {children}
      </div>
    </div>
  );
}

function PhotoPreview({
  photo,
  pending,
  onChoose,
}: {
  photo: string;
  pending: boolean;
  onChoose: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const [broken, setBroken] = useState(false);
  const shown = photo && !broken && !pending;
  return (
    <div className="relative grid aspect-3/2 place-items-center overflow-hidden rounded-xl bg-field px-6 text-center text-sm text-balance">
      {shown && (
        // Tải thử cỡ lớn nhất web dùng, để biết ảnh có đủ nét cho trang chi tiết không
        <Image
          src={photoUrl(photo, true)}
          alt="Ảnh đang chọn"
          fill
          sizes="400px"
          onError={() => setBroken(true)}
          className="object-cover"
        />
      )}
      {pending ? (
        <p role="status" className="flex items-center gap-2">
          <LoaderCircle size={18} aria-hidden className="animate-spin" />
          Đang lấy ảnh...
        </p>
      ) : (
        <div className={shown ? "absolute right-3 bottom-3" : "space-y-3"}>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 font-semibold text-ink shadow-sm transition-colors hover:border-brand hover:text-brand has-focus-visible:ring-3 has-focus-visible:ring-brand/40">
            <input
              type="file"
              accept="image/*"
              onChange={onChoose}
              className="sr-only"
            />
            <ImagePlus size={17} aria-hidden />
            {shown ? "Đổi ảnh" : "Chọn ảnh từ máy"}
          </label>
          {!shown &&
            (broken ? (
              <p className="text-danger">
                Không tải được ảnh này. Kiểm tra lại địa chỉ, ảnh Wikimedia phải
                rộng ít nhất 1920px.
              </p>
            ) : (
              <p>hoặc dán địa chỉ ảnh vào ô bên cạnh</p>
            ))}
        </div>
      )}
    </div>
  );
}
