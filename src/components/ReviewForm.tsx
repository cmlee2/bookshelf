"use client";

import { useState, useTransition } from "react";
import { saveReview } from "@/app/actions";
import { StarRating } from "./StarRating";

export function ReviewForm({ favoriteId, existingReview, existingRating }: { favoriteId: string; existingReview?: string; existingRating?: number }) {
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const [review, setReview] = useState(existingReview ?? "");
  const [rating, setRating] = useState(existingRating ?? 0);

  function handleSubmit() {
    startTransition(async () => {
      await saveReview(favoriteId, review, rating);
      setOpen(false);
    });
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="text-xs text-[#8b7355] hover:text-[#2d5a3d] transition-colors">
        {existingReview ? "Edit review" : "Add review"}
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] font-bold uppercase tracking-widest text-[#8b7355]">Rating</label>
        <StarRating rating={rating} onChange={setRating} size="md" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] font-bold uppercase tracking-widest text-[#8b7355]">Review</label>
        <textarea
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="What did you think of this book?"
          className="w-full rounded-lg border border-[#c4b99a]/60 bg-[#f4f1eb] px-3 py-2.5 text-sm leading-relaxed text-[#1e2a1e] placeholder:text-[#a89880] focus:border-[#2d5a3d] focus:outline-none resize-none"
          rows={5}
        />
      </div>
      <div className="flex gap-2">
        <button onClick={handleSubmit} disabled={isPending} className="rounded-lg bg-[#2d5a3d] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1e4a2e] disabled:opacity-50">
          {isPending ? "Saving..." : "Save review"}
        </button>
        <button onClick={() => setOpen(false)} className="text-xs text-[#8b7355] hover:text-[#5a4632]">Cancel</button>
      </div>
    </div>
  );
}
