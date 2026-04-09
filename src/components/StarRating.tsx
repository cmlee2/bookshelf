"use client";

import { useState } from "react";

export function StarRating({
  rating,
  onChange,
  size = "sm",
}: {
  rating: number;
  onChange?: (rating: number) => void;
  size?: "sm" | "md";
}) {
  const [hovered, setHovered] = useState(0);
  const dim = size === "md" ? 22 : 16;
  const interactive = !!onChange;
  const display = interactive && hovered > 0 ? hovered : rating;

  return (
    <div
      className={`inline-flex gap-1 ${interactive ? "cursor-pointer" : ""}`}
      onMouseLeave={interactive ? () => setHovered(0) : undefined}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= display;
        return (
          <svg
            key={star}
            width={dim}
            height={dim}
            viewBox="0 0 24 24"
            className={interactive ? "transition-transform duration-150 hover:scale-125" : ""}
            onMouseEnter={interactive ? () => setHovered(star) : undefined}
            onClick={interactive ? () => onChange(star) : undefined}
          >
            <polygon
              points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
              fill={filled ? "#e59500" : "transparent"}
              stroke={filled ? "#e59500" : "#c4b5a0"}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      })}
    </div>
  );
}

export function StarRatingDisplay({ rating }: { rating: number }) {
  if (!rating) return null;
  return (
    <div className="flex items-center gap-1.5">
      <StarRating rating={rating} size="sm" />
      <span className="text-xs font-medium text-stone-500">{rating}/5</span>
    </div>
  );
}
