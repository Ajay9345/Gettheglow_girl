"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { DifferenceItem } from "@/content/types";

export default function DifferenceModal({
  items,
  index,
  onClose,
  onStep,
}: {
  items: DifferenceItem[];
  index: number | null;
  onClose: () => void;
  onStep: (dir: number) => void;
}) {
  const isOpen = index !== null;
  const item = index !== null ? items[index] : null;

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
      className={isOpen ? "diff-modal open" : "diff-modal"}
      role="dialog"
      aria-modal="true"
      aria-label={item?.title || "Details"}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="diff-modal-body">
        <button className="diff-modal-close" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {item && (
          <>
            <div className="diff-modal-top">
              <span className="diff-modal-emoji" aria-hidden="true">
                {item.image ? <Image src={item.image} alt="" fill sizes="36px" /> : item.em}
              </span>
              <span className="diff-modal-kicker">{item.badge}</span>
            </div>
            <h3>{item.title}</h3>
            {item.detail.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </>
        )}
        {items.length > 1 && (
          <div className="diff-modal-nav">
            <button onClick={() => onStep(-1)} aria-label="Previous">
              ← Previous
            </button>
            <button onClick={() => onStep(1)} aria-label="Next">
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
