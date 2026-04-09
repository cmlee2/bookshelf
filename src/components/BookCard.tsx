"use client";

import { useState } from "react";
import { BookDetailModal } from "./BookDetailModal";
import { StarRatingDisplay } from "./StarRating";

export type Favorite = {
  id: string;
  user_id: string;
  title: string;
  author: string | null;
  cover_url: string | null;
  ol_key: string | null;
  review: string | null;
  rating: number;
  created_at: string;
};

export function BookCard({
  favorite,
  isOwner = false,
}: {
  favorite: Favorite;
  isOwner?: boolean;
}) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <>
      <div
        className="book-cover group flex flex-col rounded-xl border border-[#c4b99a]/60 bg-[#faf8f3] overflow-hidden cursor-pointer"
        onClick={() => setShowDetail(true)}
      >
        <div className="relative aspect-[2/3] overflow-hidden bg-[#e8e3da]">
          <img
            src={favorite.cover_url || "/placeholder-book.svg"}
            alt={favorite.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {favorite.rating > 0 && (
            <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-sm px-2 py-0.5 shadow-sm">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="#e59500" stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span className="text-[11px] font-bold text-[#5a4632]">{favorite.rating}</span>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-0.5 p-3 border-t border-[#c4b99a]/30">
          <h3 className="text-sm font-semibold leading-snug text-[#1e2a1e] line-clamp-1">
            {favorite.title}
          </h3>
          {favorite.author && (
            <p className="text-xs text-[#8b7355]">{favorite.author}</p>
          )}
          {favorite.rating > 0 && (
            <div className="mt-1">
              <StarRatingDisplay rating={favorite.rating} />
            </div>
          )}
        </div>
      </div>

      {showDetail && (
        <BookDetailModal
          favorite={favorite}
          isOwner={isOwner}
          onClose={() => setShowDetail(false)}
        />
      )}
    </>
  );
}
