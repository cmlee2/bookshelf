"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { BookCard, type Favorite } from "./BookCard";
import { useAuth } from "@clerk/nextjs";

export function InfiniteScrollFeed({ initialBooks, totalCount }: { initialBooks: Favorite[]; totalCount: number }) {
  const [books, setBooks] = useState(initialBooks);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const { userId } = useAuth();

  const loadMore = useCallback(async () => {
    if (loading || books.length >= totalCount) return;
    setLoading(true);
    const res = await fetch(`/api/favorites?offset=${books.length}&limit=20`);
    const { data } = await res.json();
    setBooks((prev) => [...prev, ...data]);
    setLoading(false);
  }, [books.length, totalCount, loading]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) loadMore(); },
      { rootMargin: "200px" }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore]);

  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 fade-in">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="mb-4 text-[#c4b99a]">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <p className="text-sm text-[#8b7355]">No favorites yet. Search above and save your first book.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))" }}>
        {books.map((book, i) => (
          <div key={book.id} className="card-animate" style={{ animationDelay: `${(i % 10) * 40}ms` }}>
            <BookCard favorite={book} isOwner={userId === book.user_id} />
          </div>
        ))}
      </div>
      <div ref={sentinelRef} className="h-10 w-full">
        {loading && <div className="flex justify-center py-6"><div className="spinner" /></div>}
      </div>
    </>
  );
}
