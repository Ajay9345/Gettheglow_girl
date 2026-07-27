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
            <p className="diff-modal-intro">{item.intro}</p>

            {item.stat && (
              <div className="diff-modal-stat">
                <b>{item.stat.value}</b>
                <span>{item.stat.label}</span>
              </div>
            )}

            {item.breakdown && (
              <div className="diff-modal-breakdown">
                {item.breakdown.map((ing) => (
                  <div className="diff-modal-breakdown-item" key={ing.name}>
                    <span className="diff-modal-breakdown-em" aria-hidden="true">
                      {ing.emoji}
                    </span>
                    <div>
                      <b>{ing.name}</b>
                      <p>{ing.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {item.steps && (
              <div className="diff-modal-steps">
                {item.steps.map((s, i) => (
                  <div className="diff-modal-step" key={s.title}>
                    <span className="diff-modal-step-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <b>{s.title}</b>
                      <p>{s.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {item.tags && (
              <div className="diff-modal-tags">
                <span className="diff-modal-tags-label">Best for</span>
                <div className="diff-modal-tags-row">
                  {item.tags.map((t) => (
                    <span className="diff-modal-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {item.note && <p className="diff-modal-note">{item.note}</p>}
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
