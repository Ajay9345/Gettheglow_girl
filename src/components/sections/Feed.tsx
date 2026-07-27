"use client";

import { useCallback, useState } from "react";
import { CONTENT } from "@/content/site-copy";
import { FEED } from "@/content/feed";
import { PROFILE } from "@/content/profile";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import FeedItem from "./FeedItem";
import FeedLightbox from "./FeedLightbox";

export default function Feed() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const step = useCallback((dir: number) => {
    setLightboxIndex((i) => (i === null ? null : (i + dir + FEED.length) % FEED.length));
  }, []);

  return (
    <section className="feed" id="feed">
      <div className="wrap">
        <RevealOnScroll className="section-head">
          <span className="eyebrow">{CONTENT.feed.eyebrow}</span>
          <h2 dangerouslySetInnerHTML={{ __html: CONTENT.feed.headingHtml }} />
          <p>{CONTENT.feed.body}</p>
        </RevealOnScroll>
        <div className="feed-grid">
          {FEED.map((post, i) => (
            <FeedItem post={post} index={i} key={post.postUrl} onOpen={() => setLightboxIndex(i)} />
          ))}
        </div>
        <RevealOnScroll className="feed-cta">
          <a href={PROFILE.profileUrl} target="_blank" rel="noopener" className="btn btn-primary">
            {CONTENT.feed.ctaLabel}
          </a>
        </RevealOnScroll>
      </div>

      <FeedLightbox posts={FEED} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onStep={step} />
    </section>
  );
}
