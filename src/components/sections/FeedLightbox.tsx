"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { FeedPost } from "@/content/types";

export default function FeedLightbox({
  posts,
  index,
  onClose,
  onStep,
}: {
  posts: FeedPost[];
  index: number | null;
  onClose: () => void;
  onStep: (dir: number) => void;
}) {
  const touchStartX = useRef<number | null>(null);
  const isOpen = index !== null;
  const post = index !== null ? posts[index] : null;

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "ArrowRight") onStep(1);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, onStep]);

  return (
    <div
      className={isOpen ? "feed-lightbox open" : "feed-lightbox"}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 40) onStep(dx > 0 ? -1 : 1);
        touchStartX.current = null;
      }}
    >
      <div className="feed-lightbox-body">
        <div className="feed-lightbox-media">
          <button className="feed-lightbox-close" aria-label="Close" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <button className="feed-lightbox-nav feed-lightbox-prev" aria-label="Previous photo" onClick={() => onStep(-1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          {post && <Image src={post.imageUrl} alt={post.caption} fill sizes="60vw" />}
          <button className="feed-lightbox-nav feed-lightbox-next" aria-label="Next photo" onClick={() => onStep(1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
        <div className="feed-lightbox-info">
          <span className="date">{post?.date}</span>
          <div className="stats">
            {post && (
              <>
                <span>♥ {post.likes}</span>
                <span>💬 {post.comments}</span>
              </>
            )}
          </div>
          <p className="cap">{post?.caption}</p>
          <a href={post?.postUrl || "#"} target="_blank" rel="noopener" className="btn btn-primary">
            View on Instagram →
          </a>
        </div>
      </div>
    </div>
  );
}
