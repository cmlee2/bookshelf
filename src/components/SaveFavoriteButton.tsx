"use client";

import { useState, useTransition } from "react";
import { saveFavorite } from "@/app/actions";
import { StarRating } from "./StarRating";

export function SaveFavoriteButton({ title, author, coverUrl, olKey }: { title: string; author: string; coverUrl: string; olKey: string }) {
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);

  function handleSave() {
    startTransition(async () => {
      await saveFavorite({ title, author, coverUrl, olKey, rating: rating || undefined, review: review || undefined });
      setSaved(true);
    });
  }

  if (saved) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2d5a3d] fade-in">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        Saved to collection
      </span>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {showReview ? (
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#8b7355]">Rating</label>
            <StarRating rating={rating} onChange={setRating} size="md" />
          </div>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Share your thoughts..."
            className="w-full rounded-lg border border-[#c4b99a]/60 bg-[#f4f1eb] px-3 py-2 text-sm leading-relaxed text-[#1e2a1e] placeholder:text-[#a89880] focus:border-[#2d5a3d] focus:outline-none resize-none"
            rows={4}
          />
          <div className="flex gap-2">
            <button onClick={handleSave} disabled={isPending} className="rounded-lg bg-[#2d5a3d] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1e4a2e] disabled:opacity-50">
              {isPending ? "Saving..." : "Save"}
            </button>
            <button onClick={() => setShowReview(false)} className="text-xs text-[#8b7355] hover:text-[#5a4632]">Cancel</button>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <button onClick={handleSave} disabled={isPending} className="rounded-lg bg-[#2d5a3d] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1e4a2e] disabled:opacity-50">
            {isPending ? "Saving..." : "Save"}
          </button>
          <button onClick={() => setShowReview(true)} className="text-xs text-[#8b7355] hover:text-[#2d5a3d] transition-colors">+ Review</button>
        </div>
      )}
    </div>
  );
}
