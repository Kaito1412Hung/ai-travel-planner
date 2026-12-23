import Image from "next/image";
import Link from "next/link";
import { DESTINATIONS } from "@/lib/destinations";

/** 3 thẻ ảnh. Bấm vào thì quay lên khung tìm kiếm với nơi đó được chọn sẵn */
export function Destinations() {
  return (
    <section className="pt-16 md:pt-22">
      <h2 className="text-3xl md:text-[2.1rem]">Chọn một nơi để bắt đầu</h2>
      <ul className="mt-7 grid gap-6 md:grid-cols-3">
        {DESTINATIONS.map(({ slug, name, note, image, alt }) => (
          <li key={slug}>
            <Link
              href={`/?den=${slug}#len-lich`}
              className="group block rounded-2xl"
            >
              <div className="relative h-82 overflow-hidden rounded-2xl">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 520px, 160vw"
                  className="object-cover transition-transform duration-600 ease-out group-hover:scale-104 motion-reduce:transition-none"
                />
              </div>
              <h3 className="mt-4 text-xl">{name}</h3>
              <p>{note}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
