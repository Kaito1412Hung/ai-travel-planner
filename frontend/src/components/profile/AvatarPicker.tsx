"use client";

import { Camera } from "lucide-react";
import { useRouter } from "next/navigation";
import { type ChangeEvent, useState } from "react";
import { Avatar } from "@/components/Avatar";
import { apiDelete, apiPut } from "@/lib/api";

const SIZE = 256;

/** Cắt vuông ở giữa, thu còn 256px, đổi sang JPEG. Ảnh 5MB trong điện thoại còn khoảng 20KB */
async function shrink(file: File) {
  const photo = await createImageBitmap(file);
  const side = Math.min(photo.width, photo.height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "white"; // JPEG không có nền trong suốt
  pen.fillRect(0, 0, SIZE, SIZE);
  pen.drawImage(
    photo,
    (photo.width - side) / 2,
    (photo.height - side) / 2,
    side,
    side,
    0,
    0,
    SIZE,
    SIZE,
  );
  return canvas.toDataURL("image/jpeg", 0.85).split(",")[1]; // bỏ phần đầu "data:image/jpeg;base64"
}

/** Ảnh đại diện lớn, bấm vào để chọn ảnh khác trong máy */
export function AvatarPicker({ name, url }: { name: string; url: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function run(work: () => Promise<unknown>) {
    setPending(true);
    setError("");
    try {
      await work();
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    }
    setPending(false);
  }

  function choose(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    run(async () => {
      const image = await shrink(file).catch(() => {
        throw new Error("Không đọc được ảnh này, hãy chọn ảnh JPG hoặc PNG");
      });
      await apiPut("profile/avatar", { image });
    });
    input.value = ""; // để chọn lại đúng ảnh đó vẫn được
  }

  return (
    <div className="flex flex-col items-center">
      <label
        className={`group/avatar relative cursor-pointer rounded-full ring-4 ring-white has-focus-visible:ring-brand ${pending ? "pointer-events-none opacity-60" : ""}`}
      >
        <input
          type="file"
          accept="image/*"
          onChange={choose}
          disabled={pending}
          aria-label="Đổi ảnh đại diện"
          className="sr-only"
        />
        <Avatar name={name} url={url} size="large" />
        <span className="absolute right-0 bottom-0 flex size-9 items-center justify-center rounded-full border-2 border-white bg-ink text-white transition-colors group-hover/avatar:bg-brand">
          <Camera size={17} aria-hidden />
        </span>
      </label>
      {url && (
        <button
          type="button"
          disabled={pending}
          onClick={() => run(() => apiDelete("profile/avatar"))}
          className="mt-2 cursor-pointer text-sm underline-offset-4 hover:text-ink hover:underline"
        >
          Gỡ ảnh
        </button>
      )}
      <p
        role="alert"
        className="mt-2 text-center text-sm text-danger empty:hidden"
      >
        {error}
      </p>
    </div>
  );
}
