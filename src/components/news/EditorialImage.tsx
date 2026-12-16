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
  sizes?: string;
}

export function EditorialImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(priority);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[var(--bg-sunken)]",
        className
      )}
    >
      {!priority && !loaded && !failed && (
        <div aria-hidden="true" className="skeleton-shimmer absolute inset-0" />
      )}

      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex items-end p-4"
          style={{
            backgroundColor: "#1A1A18",
          }}
        >
          <span className="type-kicker text-white/70">Meridian Archive</span>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "low"}
          decoding={priority ? "sync" : "async"}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "object-cover",
            !priority && "transition-opacity duration-300 ease-out",
            priority || loaded ? "opacity-100" : "opacity-0",
            imgClassName
          )}
        />
      )}
    </div>
  );
}
