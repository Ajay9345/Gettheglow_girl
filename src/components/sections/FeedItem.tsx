"use client";

import Image from "next/image";
import type { FeedPost } from "@/content/types";
import { firstLine } from "@/lib/text";
import TiltCard from "@/components/ui/TiltCard";

const TYPE_ICON: Record<FeedPost["type"], React.ReactNode> = {
  Video: (
    <svg viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  ),
  Sidecar: (
    <svg viewBox="0 0 24 24">
      <rect x="4" y="4" width="13" height="13" rx="2" fill="none" stroke="white" strokeWidth="1.6" />
      <rect x="8" y="8" width="13" height="13" rx="2" fill="none" stroke="white" strokeWidth="1.6" />
    </svg>
  ),
  Image: (
    <svg viewBox="0 0 24 24">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="white" strokeWidth="1.6" />
      <circle cx="8.5" cy="8.5" r="1.7" />
      <path d="M21 15l-5-5-11 11" fill="none" stroke="white" strokeWidth="1.6" />
    </svg>
  ),
};

export default function FeedItem({
  post,
  index,
  onOpen,
}: {
  post: FeedPost;
  index: number;
  onOpen: () => void;
}) {
  return (
    <TiltCard
      as="button"
      className="feed-item"
      index={index}
      type="button"
      aria-label={`View larger — ${firstLine(post.caption, 60)}`}
      onClick={onOpen}
    >
      <Image loading="lazy" alt={firstLine(post.caption, 60)} src={post.imageUrl} fill sizes="(max-width: 980px) 33vw, 220px" />
      <span className="feed-badge">{TYPE_ICON[post.type] || TYPE_ICON.Image}</span>
      <div className="feed-overlay">
        <div className="feed-overlay-inner">
          <div className="stats">
            <span>♥ {post.likes}</span>
            <span>💬 {post.comments}</span>
          </div>
          <p className="cap">{firstLine(post.caption, 70)}</p>
        </div>
      </div>
    </TiltCard>
  );
}
