"use client";
import { useState } from "react";

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);

  if (!images.length) {
    return (
      <div className="flex aspect-[3/4] items-center justify-center rounded-3xl bg-gradient-to-br from-[#f7c5d3] to-[#f2dcae] font-serif text-5xl text-white/80">
        LR
      </div>
    );
  }

  return (
    <div>
      <div className="aspect-[3/4] overflow-hidden rounded-3xl bg-blush shadow-[0_12px_32px_rgba(217,112,143,0.2)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[active]} alt={name} className="h-full w-full object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              className={`aspect-square overflow-hidden rounded-xl border-2 ${
                i === active ? "border-rose" : "border-transparent"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}