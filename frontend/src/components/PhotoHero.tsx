"use client";

import { MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const CHANGE_MS = 6000;

export interface Slide {
  src: string;
  caption: string;
}

/** Ảnh lớn tràn ngang đầu trang, nội dung nằm đè lên. Có nhiều ảnh thì tự đổi sau mỗi 6 giây */
export function PhotoHero({
  slides,
  compact = false,
  children,
}: {
  slides: Slide[];
  compact?: boolean;
  children: React.ReactNode;
}) {
  const [current, setCurrent] = useState(0);
  const caption = slides[current]?.caption; // admin xoá hết địa điểm của nơi này thì không còn ảnh
  const [loadAll, setLoadAll] = useState(false); // ảnh đầu hiện xong mới tải các ảnh sau cho trang mở nhanh

  useEffect(() => {
    // Người dùng bật "giảm chuyển động" trong máy thì đứng yên một ảnh
    if (
      slides.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setCurrent((index) => (index + 1) % slides.length);
    }, CHANGE_MS);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className={`relative bg-ink ${compact ? "" : "md:min-h-140"}`}>
      <div className="absolute inset-0 overflow-hidden">
        {slides.map(({ src }, index) =>
          index === 0 || loadAll ? (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              onLoad={() => setLoadAll(true)}
              sizes="100vw"
              className={`object-cover transition-opacity duration-1200 ${index === current ? "" : "opacity-0"}`}
            />
          ) : null,
        )}
        {/* Lớp tối mờ để chữ trắng luôn đọc rõ dù ảnh sáng */}
        <div className="absolute inset-0 bg-linear-to-b from-ink/70 via-ink/30 to-ink/55" />
      </div>
      <div
        className={`container-page relative ${compact ? "pt-29 pb-12" : "pt-34 pb-20"}`}
      >
        {children}
      </div>
      {caption && (
        <p className="absolute right-7.5 bottom-4 flex items-center gap-1.5 text-sm text-white">
          <MapPin size={17} aria-hidden />
          {caption}
        </p>
      )}
    </section>
  );
}
