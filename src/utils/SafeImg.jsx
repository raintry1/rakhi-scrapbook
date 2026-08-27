import { useState } from "react";

export function SafeImg({ src, alt, className, style, fallback }) {
  const [failed, setFailed] = useState(false);
  // Log for debugging - remove later
  const displaySrc = failed
    ? fallback || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop"
    : src;
  return (
    <img
      src={displaySrc}
      alt={alt}
      className={className}
      style={style}
      onError={() => {
        console.log("Image failed to load:", src);
        setFailed(true);
      }}
      onLoad={() => console.log("Image loaded:", src)}
    />
  );
}

export const FALLBACK_SOLO = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop";
export const FALLBACK_WITH = "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400&h=300&fit=crop";
