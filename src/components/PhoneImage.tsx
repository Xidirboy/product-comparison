import { useState } from "react";
import type { Product } from "../types";

interface PhoneImageProps {
  product: Product;
  className?: string;
}

export function PhoneImage({
  product,
  className = "object-contain",
}: PhoneImageProps) {
  const [failed, setFailed] = useState(false);
  const showImage = product.image && !failed;

  if (showImage) {
    return (
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full items-center justify-center ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 35%, ${product.accent}22, transparent 70%)`,
      }}
      aria-label={product.name}
      role="img"
    >
      <span className="text-5xl drop-shadow-sm">{product.emoji}</span>
    </div>
  );
}
