"use client";

import { useCallback, useState } from "react";
import { CONTENT } from "@/content/site-copy";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import DifferenceModal from "./DifferenceModal";

const PROTEIN_SOURCES = [
  { emoji: "🥚", name: "Egg White" },
  { emoji: "🟢", name: "Green Peas" },
  { emoji: "🥛", name: "Milk" },
  { emoji: "🐐", name: "Goat Milk" },
  { emoji: "🫘", name: "White Chickpea" },
];

const WEEK_PREVIEW = [
  { day: "Mon", emoji: "🌿", cat: "Herbal", color: "#3B4732" },
  { day: "Tue", emoji: "–", cat: "Rest", color: "rgba(255,255,255,0.22)" },
  { day: "Wed", emoji: "🍊", cat: "Fruit", color: "#C1652F" },
  { day: "Thu", emoji: "🥦", cat: "Vegetable", color: "#6E7F3C" },
  { day: "Fri", emoji: "💪", cat: "Protein", color: "#82683B" },
  { day: "Sat", emoji: "🌰", cat: "Nut", color: "#8B5E34" },
  { day: "Sun", emoji: "–", cat: "Rest", color: "rgba(255,255,255,0.22)" },
];

export default function Difference() {
  const items = CONTENT.difference.items;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const step = useCallback(
    (dir: number) => {
      setOpenIndex((i) => (i === null ? null : (i + dir + items.length) % items.length));
    },
    [items.length]
  );

  return (
    <section className="difference" id="difference">
      <div className="diff-blob db1" aria-hidden="true" />
      <div className="diff-blob db2" aria-hidden="true" />
      <div className="wrap">
        <RevealOnScroll className="section-head diff-head">
          <span className="eyebrow">{CONTENT.difference.eyebrow}</span>
          <h2 dangerouslySetInnerHTML={{ __html: CONTENT.difference.headingHtml }} />
          <p>{CONTENT.difference.body}</p>
        </RevealOnScroll>

        <div className="diff-showcase">
          <RevealOnScroll as="article" className="diff-feature">
            <div className="diff-feature-text">
              <span className="diff-feature-index">01</span>
              <div className="diff-feature-top">
                <span className="diff-icon" aria-hidden="true">
                  {items[0].em}
                </span>
                <span className="diff-badge">{items[0].badge}</span>
              </div>
              <h3>{items[0].title}</h3>
              <p>{items[0].body}</p>
              <button className="diff-feature-cta" onClick={() => setOpenIndex(0)}>
                <span className="diff-feature-cta-arrow" aria-hidden="true">
                  →
                </span>
                See the full ingredient breakdown
              </button>
            </div>
            <div className="diff-feature-visual">
              <div className="protein-panel">
                <span className="protein-panel-core" aria-hidden="true">
                  💪
                </span>
                <div className="protein-chips">
                  {PROTEIN_SOURCES.map((ing) => (
                    <span className="protein-chip" key={ing.name}>
                      <span aria-hidden="true">{ing.emoji}</span> {ing.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll as="article" className="diff-feature reverse" index={1}>
            <div className="diff-feature-text">
              <span className="diff-feature-index">02</span>
              <div className="diff-feature-top">
                <span className="diff-icon" aria-hidden="true">
                  {items[1].em}
                </span>
                <span className="diff-badge">{items[1].badge}</span>
              </div>
              <h3>{items[1].title}</h3>
              <p>{items[1].body}</p>
              <button className="diff-feature-cta" onClick={() => setOpenIndex(1)}>
                <span className="diff-feature-cta-arrow" aria-hidden="true">
                  →
                </span>
                See how your week is mapped
              </button>
            </div>
            <div className="diff-feature-visual">
              <div className="calendar-panel">
                <span className="calendar-panel-label">An example week, mapped to your hair</span>
                <div className="calendar-strip">
                  {WEEK_PREVIEW.map((d) => (
                    <div className="calendar-day" key={d.day}>
                      <span className="calendar-day-label">{d.day}</span>
                      <span className="calendar-day-dot" style={{ background: d.color }} aria-hidden="true">
                        {d.emoji}
                      </span>
                      <span className="calendar-day-cat">{d.cat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>

      <DifferenceModal items={items} index={openIndex} onClose={() => setOpenIndex(null)} onStep={step} />
    </section>
  );
}
