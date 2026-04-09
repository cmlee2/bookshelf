"use server";

import { auth } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function saveFavorite(data: {
  title: string;
  author: string;
  coverUrl: string;
  olKey: string;
  rating?: number;
  review?: string;
}) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const { error } = await supabase.from("favorites").insert({
    user_id: userId,
    title: data.title,
    author: data.author,
    cover_url: data.coverUrl,
    ol_key: data.olKey,
    rating: data.rating ?? 0,
    review: data.review ?? null,
  });

  if (error) throw new Error(error.message);
  revalidatePath("/");
}

export async function removeFavorite(favoriteId: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const { error } = await supabase
    .from("favorites")
    .delete()
    .eq("id", favoriteId)
    .eq("user_id", userId);

  if (error) throw new Error(error.message);
  revalidatePath("/");
}

export async function saveReview(
  favoriteId: string,
  review: string,
  rating: number
) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const { error } = await supabase
    .from("favorites")
    .update({ review, rating })
    .eq("id", favoriteId)
    .eq("user_id", userId);

  if (error) throw new Error(error.message);
  revalidatePath("/");
}
