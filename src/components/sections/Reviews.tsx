"use client";

import Image from "next/image";
import { CONTENT } from "@/content/site-copy";
import { REVIEWS } from "@/content/reviews";
import { PROFILE } from "@/content/profile";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import TiltCard from "@/components/ui/TiltCard";

export default function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="wrap">
        <RevealOnScroll className="section-head">
          <span className="eyebrow">{CONTENT.reviews.eyebrow}</span>
          <h2 dangerouslySetInnerHTML={{ __html: CONTENT.reviews.headingHtml }} />
        </RevealOnScroll>
        <div className="review-grid">
          {REVIEWS.map((r, i) => (
            <TiltCard
              className="review-card"
              index={i}
              key={r.handle}
              style={r.link ? { cursor: "pointer" } : undefined}
              onClick={r.link ? () => window.open(r.link, "_blank", "noopener") : undefined}
            >
              <Image className="review-avatar" alt={r.who} src={r.avatar || PROFILE.profilePicture} width={52} height={52} />
              <span className="review-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <p className="text">{r.text}</p>
              <div className="review-foot">
                <div className="who">
                  <b>{r.who}</b>
                  <span>
                    {r.handle}
                    {r.date ? ` · ${r.date}` : ""}
                  </span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
