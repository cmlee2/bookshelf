"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useAuth } from "@clerk/nextjs";
import { getCoverUrl, type OLDoc } from "@/lib/openlibrary";
import { SaveFavoriteButton } from "./SaveFavoriteButton";
import { SearchDetailModal } from "./SearchDetailModal";

function SearchResultCard({ doc, isSignedIn }: { doc: OLDoc; isSignedIn: boolean }) {
  const [showDetail, setShowDetail] = useState(false);
  const coverUrl = getCoverUrl(doc.cover_i);
  const author = doc.author_name?.[0] ?? "Unknown";

  return (
    <>
      <div
        className="book-cover group flex flex-col rounded-xl border border-[#c4b99a]/60 bg-[#faf8f3] overflow-hidden cursor-pointer"
        onClick={() => setShowDetail(true)}
      >
        <div className="relative aspect-[2/3] overflow-hidden bg-[#e8e3da]">
          <img
            src={coverUrl}
            alt={doc.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col gap-0.5 p-3 border-t border-[#c4b99a]/30">
          <h3 className="text-sm font-semibold leading-snug text-[#1e2a1e] line-clamp-1">
            {doc.title}
          </h3>
          <p className="text-xs text-[#8b7355]">{author}</p>
          {doc.first_publish_year && (
            <p className="text-[11px] text-[#a89880]">{doc.first_publish_year}</p>
          )}
          {isSignedIn && (
            <div className="mt-2" onClick={(e) => e.stopPropagation()}>
              <SaveFavoriteButton title={doc.title} author={author} coverUrl={coverUrl} olKey={doc.key} />
            </div>
          )}
        </div>
      </div>
      {showDetail && <SearchDetailModal doc={doc} onClose={() => setShowDetail(false)} />}
    </>
  );
}

export function SearchBooks() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<OLDoc[]>([]);
  const [numFound, setNumFound] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const { isSignedIn } = useAuth();

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!query.trim()) { setResults([]); setNumFound(0); setSearched(false); return; }
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      setSearched(true);
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&limit=20&offset=0`);
      const data = await res.json();
      setResults(data.docs);
      setNumFound(data.numFound);
      setLoading(false);
    }, 300);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [query]);

  const loadMore = useCallback(async () => {
    if (loading || results.length >= numFound) return;
    setLoading(true);
    const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&limit=20&offset=${results.length}`);
    const data = await res.json();
    setResults((prev) => [...prev, ...data.docs]);
    setLoading(false);
  }, [query, results.length, numFound, loading]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !searched) return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) loadMore(); },
      { rootMargin: "200px" }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore, searched]);

  return (
    <div className="flex flex-col gap-5">
      <div className="relative">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b7355]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, author, or ISBN..."
          className="search-glow w-full rounded-xl border border-[#c4b99a]/60 bg-[#faf8f3] py-3.5 pl-11 pr-4 text-[#1e2a1e] placeholder:text-[#a89880] shadow-sm transition-all focus:border-[#2d5a3d] focus:outline-none"
        />
        {loading && results.length === 0 && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2"><div className="spinner" /></div>
        )}
      </div>

      {searched && !loading && results.length > 0 && (
        <p className="text-xs text-[#8b7355] fade-in">{numFound.toLocaleString()} results</p>
      )}
      {searched && results.length === 0 && !loading && (
        <p className="py-8 text-center text-sm text-[#8b7355] fade-in">No books found. Try a different search.</p>
      )}

      {results.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {results.map((doc, i) => (
            <div key={doc.key} className="card-animate" style={{ animationDelay: `${(i % 8) * 40}ms` }}>
              <SearchResultCard doc={doc} isSignedIn={isSignedIn ?? false} />
            </div>
          ))}
        </div>
      )}

      {searched && (
        <div ref={sentinelRef} className="h-10 w-full">
          {loading && results.length > 0 && (
            <div className="flex justify-center py-4"><div className="spinner" /></div>
          )}
        </div>
      )}
    </div>
  );
}
