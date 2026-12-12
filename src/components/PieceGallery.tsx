"use client";

import Image from "next/image";
import { useState } from "react";
import { isVideo } from "@/lib/supabase-browser";

export default function PieceGallery({ title, images }: { title: string; images: string[] }) {
  const [current, setCurrent] = useState(0);
  if (images.length === 0) {
    return <div className="aspect-[4/3] grid place-items-center bg-cream rounded text-ink/50">Photo coming soon</div>;
  }
  const src = images[current];
  return (
    <div>
      <div className="relative aspect-[4/3] bg-cream rounded overflow-hidden">
        {isVideo(src) ? (
          <video
            key={src}
            src={src}
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={title}
            className="absolute inset-0 h-full w-full object-contain"
          />
        ) : (
          <Image
            src={src}
            alt={title}
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-contain"
          />
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {images.map((item, i) => (
            <button
              key={item}
              onClick={() => setCurrent(i)}
              className={`relative aspect-square rounded overflow-hidden ring-2 ${i === current ? "ring-flag" : "ring-transparent"}`}
              aria-label={isVideo(item) ? `Play video ${i + 1}` : `Show photo ${i + 1}`}
            >
              {isVideo(item) ? (
                <>
                  {/* #t=0.1 makes phones show the first frame instead of a blank box. */}
                  <video src={`${item}#t=0.1`} muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute inset-0 grid place-items-center bg-black/25">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-navy">▶</span>
                  </span>
                </>
              ) : (
                <Image src={item} alt="" fill sizes="120px" className="object-cover" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
