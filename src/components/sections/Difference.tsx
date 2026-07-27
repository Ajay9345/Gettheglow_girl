"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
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
  { day: "Mon", emoji: "🌿", cat: "Herbal", active: true },
  { day: "Tue", cat: "Rest", active: false },
  { day: "Wed", emoji: "🍊", cat: "Fruit", active: true },
  { day: "Thu", emoji: "🥦", cat: "Vegetable", active: true },
  { day: "Fri", emoji: "💪", cat: "Protein", active: true },
  { day: "Sat", emoji: "🌰", cat: "Nut", active: true },
  { day: "Sun", cat: "Rest", active: false },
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
      <span className="leaf-decor l1" aria-hidden="true">
        💪
      </span>
      <span className="leaf-decor l2" aria-hidden="true">
        📅
      </span>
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
              <span className="diff-feature-kicker">{items[0].badge}</span>
              <h3>{items[0].title}</h3>
              <p>{items[0].body}</p>
              <button className="diff-feature-cta" onClick={() => setOpenIndex(0)}>
                See the full ingredient breakdown
                <span className="diff-feature-cta-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
            <div className="diff-feature-visual">
              <div className="protein-panel">
                <span className="protein-panel-core" aria-hidden="true">
                  {items[0].image ? <Image src={items[0].image} alt="" fill sizes="88px" /> : items[0].em}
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
              <span className="diff-feature-kicker">{items[1].badge}</span>
              <h3>{items[1].title}</h3>
              <p>{items[1].body}</p>
              <button className="diff-feature-cta" onClick={() => setOpenIndex(1)}>
                See how your week is mapped
                <span className="diff-feature-cta-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
            <div className="diff-feature-visual">
              <div className="calendar-panel">
                <span className="calendar-panel-label">An example week, mapped to your hair</span>
                <div className="calendar-strip">
                  {WEEK_PREVIEW.map((d) => (
                    <div className="calendar-day" key={d.day}>
                      <span className="calendar-day-label">{d.day}</span>
                      <span className={d.active ? "calendar-day-dot active" : "calendar-day-dot rest"} aria-hidden="true">
                        {d.active ? d.emoji : "–"}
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
