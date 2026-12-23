import Link from "next/link";

/** Tiêu đề một mục trên trang, có thể kèm câu phụ và link bên phải */
export function SectionTitle({
  title,
  note,
  link,
}: {
  title: string;
  note?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="mt-13.5 mb-5 flex items-end justify-between gap-5">
      <div>
        <h2 className="text-[1.65rem]">{title}</h2>
        {note && <p className="mt-0.5">{note}</p>}
      </div>
      {link && (
        <Link
          href={link.href}
          className="font-semibold whitespace-nowrap text-brand underline-offset-4 hover:underline"
        >
          {link.label}
        </Link>
      )}
    </div>
  );
}
