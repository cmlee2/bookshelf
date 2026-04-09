"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { RemoveFavoriteButton } from "./RemoveFavoriteButton";
import { ReviewForm } from "./ReviewForm";
import { StarRatingDisplay } from "./StarRating";
import type { Favorite } from "./BookCard";

type BookDetail = {
  description?: string | { value: string };
  subjects?: string[];
  first_publish_date?: string;
};

export function BookDetailModal({
  favorite,
  isOwner,
  onClose,
}: {
  favorite: Favorite;
  isOwner: boolean;
  onClose: () => void;
}) {
  const [detail, setDetail] = useState<BookDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    if (!favorite.ol_key) { setLoading(false); return; }
    fetch(`https://openlibrary.org${favorite.ol_key}.json`)
      .then((r) => r.json())
      .then((data) => { setDetail(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [favorite.ol_key]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const description = detail?.description
    ? typeof detail.description === "string" ? detail.description : detail.description.value
    : null;
  const subjects = detail?.subjects?.slice(0, 6) ?? [];

  if (!mounted) return null;

  const modal = (
    <div
      style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}
      onClick={onClose}
    >
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} />
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ position: "relative", width: "100%", maxWidth: "640px", maxHeight: "85vh", overflowY: "auto", borderRadius: "16px", background: "#fff", boxShadow: "0 25px 60px rgba(0,0,0,0.3)" }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          style={{ position: "absolute", right: "16px", top: "16px", zIndex: 10, width: "36px", height: "36px", borderRadius: "50%", background: "#f3f0ea", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div style={{ display: "flex", gap: "24px", padding: "32px 32px 24px" }}>
          <img
            src={favorite.cover_url || "/placeholder-book.svg"}
            alt={favorite.title}
            style={{ width: "160px", flexShrink: 0, borderRadius: "8px", objectFit: "cover", aspectRatio: "2/3", boxShadow: "0 4px 16px rgba(0,0,0,0.15)" }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: 0, paddingTop: "4px" }}>
            <h2 className="font-[family-name:var(--font-playfair)]" style={{ fontSize: "24px", fontWeight: 700, lineHeight: 1.3, color: "#1a1a1a", margin: 0 }}>
              {favorite.title}
            </h2>
            {favorite.author && (
              <p style={{ fontSize: "15px", fontWeight: 500, color: "#2d5a3d", margin: 0 }}>{favorite.author}</p>
            )}
            {favorite.rating > 0 && (
              <div style={{ marginTop: "4px" }}><StarRatingDisplay rating={favorite.rating} /></div>
            )}
            {detail?.first_publish_date && (
              <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>Published: {detail.first_publish_date}</p>
            )}
            {subjects.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "8px" }}>
                {subjects.map((s) => (
                  <span key={s} style={{ borderRadius: "999px", border: "1px solid #e0e0e0", padding: "2px 10px", fontSize: "11px", color: "#666" }}>
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: "24px" }}><div className="spinner" /></div>
        ) : description ? (
          <div style={{ borderTop: "1px solid #eee", padding: "24px 32px" }}>
            <h3 style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "12px" }}>About this book</h3>
            <p style={{ fontSize: "14px", lineHeight: 1.8, color: "#333", margin: 0 }}>{description}</p>
          </div>
        ) : null}

        {/* Review */}
        {favorite.review && (
          <div style={{ borderTop: "1px solid #eee", padding: "24px 32px" }}>
            <h3 style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "12px" }}>Review</h3>
            {favorite.rating > 0 && <div style={{ marginBottom: "8px" }}><StarRatingDisplay rating={favorite.rating} /></div>}
            <p style={{ fontSize: "14px", lineHeight: 1.8, color: "#333", margin: 0, whiteSpace: "pre-wrap" }}>{favorite.review}</p>
          </div>
        )}

        {/* Actions */}
        {isOwner && (
          <div style={{ borderTop: "1px solid #eee", padding: "20px 32px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <ReviewForm favoriteId={favorite.id} existingReview={favorite.review ?? undefined} existingRating={favorite.rating ?? undefined} />
            <RemoveFavoriteButton favoriteId={favorite.id} />
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
