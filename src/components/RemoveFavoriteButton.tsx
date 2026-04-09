"use client";

import { useTransition } from "react";
import { removeFavorite } from "@/app/actions";

export function RemoveFavoriteButton({ favoriteId }: { favoriteId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(() => removeFavorite(favoriteId))}
      disabled={isPending}
      className="rounded-lg border border-red-300/60 px-4 py-1.5 text-xs font-medium text-red-600 transition-all hover:bg-red-50 disabled:opacity-50"
    >
      {isPending ? "Removing..." : "Remove from collection"}
    </button>
  );
}
