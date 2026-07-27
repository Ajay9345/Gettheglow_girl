"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { Reel } from "@/content/types";
import { firstLine } from "@/lib/text";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function ReelCard({ reel, index }: { reel: Reel; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"poster" | "playing" | "errored">("poster");

  function handlePlayClick() {
    if (mode === "errored" || !reel.videoUrl) {
      window.open(reel.postUrl, "_blank", "noopener");
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (!video.src) video.src = reel.videoUrl;
    setMode("playing");
    video.play().catch(() => {
      // playback blocked or link expired — fall back to opening the real post
      window.open(reel.postUrl, "_blank", "noopener");
    });
  }

  return (
    <RevealOnScroll as="article" className="reel-card" index={index}>
      <div className="reel-media">
        {mode !== "playing" && (
          <Image loading="lazy" alt={firstLine(reel.caption, 60)} src={reel.imageUrl} fill sizes="270px" />
        )}
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={reel.imageUrl}
          controls={mode === "playing"}
          style={{ display: mode === "playing" ? "block" : "none" }}
          onError={() => setMode("errored")}
        />
        <div className="reel-scrim">
          <div className="reel-scrim-stats">
            <span>♥ {reel.likes}</span>
            <span>💬 {reel.comments}</span>
          </div>
        </div>
        {mode !== "playing" && (
          <button
            className="reel-play"
            aria-label={mode === "errored" ? "View this reel on Instagram" : "Play reel"}
            onClick={handlePlayClick}
          >
            <span className="reel-play-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 7l8 5-8 5V7z" fill="white" stroke="none" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <div className="reel-meta" style={{ cursor: "pointer" }} onClick={() => window.open(reel.postUrl, "_blank", "noopener")}>
        <p className="cap">{firstLine(reel.caption, 90)}</p>
        <span className="date">{reel.date}</span>
      </div>
    </RevealOnScroll>
  );
}
