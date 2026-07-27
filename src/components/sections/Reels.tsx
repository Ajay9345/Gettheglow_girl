"use client";

import { useRef } from "react";
import { CONTENT } from "@/content/site-copy";
import { REELS } from "@/content/reels";
import { prefersReducedMotion } from "@/lib/motion";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import ReelCard from "./ReelCard";

export default function Reels() {
  const trackRef = useRef<HTMLDivElement>(null);

  function step(dir: number) {
    trackRef.current?.scrollBy({ left: dir * 296, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  return (
    <section className="reels" id="reels">
      <div className="wrap">
        <RevealOnScroll className="section-head">
          <span className="eyebrow">{CONTENT.reels.eyebrow}</span>
          <h2 dangerouslySetInnerHTML={{ __html: CONTENT.reels.headingHtml }} />
          <p>{CONTENT.reels.body}</p>
        </RevealOnScroll>
        <RevealOnScroll className="reel-track-wrap">
          <div className="reel-track" ref={trackRef}>
            {REELS.map((reel, i) => (
              <ReelCard reel={reel} index={i} key={reel.postUrl} />
            ))}
          </div>
          <div className="reel-nav">
            <button aria-label="Previous reel" onClick={() => step(-1)}>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button aria-label="Next reel" onClick={() => step(1)}>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
