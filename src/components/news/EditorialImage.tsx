"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[var(--bg-sunken)]",
        className
      )}
    >
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer absolute inset-0"
        />
      )}

      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex items-end p-4"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(37,99,235,0.35), transparent 55%), radial-gradient(circle at 80% 75%, rgba(124,58,237,0.35), transparent 60%), linear-gradient(135deg, #13161F 0%, #1E293B 100%)",
          }}
        >
          <span className="type-kicker text-white/70">Meridian Archive</span>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "object-cover transition-opacity duration-300 ease-out",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName
          )}
        />
      )}
    </div>
  );
}
