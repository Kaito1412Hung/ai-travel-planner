import Image from "next/image";
import Link from "next/link";
import { photoUrl } from "@/lib/places";

/** Ô ảnh có chữ nằm ở góc dưới, bấm được. className: chiều cao, vị trí trong lưới. big: ô to thì chữ cũng to */
export function PhotoTile({
  href,
  photo,
  title,
  note,
  big = false,
  className = "",
}: {
  href: string;
  photo: string;
  title: string;
  note: string;
  big?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden rounded-2xl bg-brand-soft text-white ${className}`}
    >
      <Image
        src={photoUrl(photo)}
        alt=""
        fill
        sizes={
          big
            ? "(min-width: 768px) 800px, 100vw"
            : "(min-width: 768px) 480px, 100vw"
        }
        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
      />
      <span className="absolute inset-x-0 top-2/5 bottom-0 bg-linear-to-b from-transparent to-ink/85" />
      <span className="absolute inset-x-4 bottom-3.5">
        <span
          className={`block font-heading font-semibold tracking-tight ${big ? "text-2xl" : "text-lg"}`}
        >
          {title}
        </span>
        <span className="text-sm">{note}</span>
      </span>
    </Link>
  );
}
