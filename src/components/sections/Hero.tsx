"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { CONTENT } from "@/content/site-copy";
import { PROFILE } from "@/content/profile";
import { ORBIT_ITEMS } from "@/content/ingredients";
import { fmtNum } from "@/lib/format";
import { prefersReducedMotion, hasFinePointer } from "@/lib/motion";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const RX = 210;
const RY = 208;
const RZ = 70;

function positionOrbit(stage: HTMLDivElement, rotationOffset: number) {
  const chips = stage.querySelectorAll<HTMLDivElement>(".orbit-chip");
  chips.forEach((chip) => {
    const angle = ((parseFloat(chip.dataset.angle!) + rotationOffset) * Math.PI) / 180;
    const x = Math.cos(angle) * RX;
    const y = Math.sin(angle) * RY * 0.34 + Math.sin(angle * 0.5) * 20;
    const z = Math.sin(angle) * RZ;
    const scale = 0.72 + ((z + RZ) / (RZ * 2)) * 0.5;
    const blurPx = (1 - scale) * 2.4;
    chip.style.transform = `translate3d(${x}px,${y}px,${z}px) scale(${scale.toFixed(2)})`;
    chip.style.zIndex = String(Math.round(z + 100));
    chip.style.opacity = (0.55 + ((z + RZ) / (RZ * 2)) * 0.45).toFixed(2);
    chip.style.filter = `blur(${blurPx.toFixed(2)}px)`;
  });
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const heroVisualRef = useRef<HTMLElement>(null);
  const orbitStageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = orbitStageRef.current;
    if (!stage) return;
    positionOrbit(stage, 0);

    if (prefersReducedMotion()) return;
    let rot = 0;
    let raf: number;
    (function animate() {
      rot += 0.05;
      positionOrbit(stage, rot);
      raf = requestAnimationFrame(animate);
    })();
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const heroVisual = heroVisualRef.current;
    if (!heroVisual || prefersReducedMotion() || !hasFinePointer()) return;

    function onMove(e: MouseEvent) {
      const rect = heroVisual!.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      heroVisual!.querySelectorAll<HTMLElement>("[data-jar-tilt]").forEach((el) => {
        el.style.transform = `rotateY(${px * 12}deg) rotateX(${py * -12}deg)`;
      });
    }
    function onLeave() {
      heroVisual!.querySelectorAll<HTMLElement>("[data-jar-tilt]").forEach((el) => {
        el.style.transform = "";
      });
    }
    heroVisual.addEventListener("mousemove", onMove);
    heroVisual.addEventListener("mouseleave", onLeave);
    return () => {
      heroVisual.removeEventListener("mousemove", onMove);
      heroVisual.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || prefersReducedMotion()) return;

    function onMove(e: MouseEvent) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dx = e.clientX / w - 0.5;
      const dy = e.clientY / h - 0.5;
      hero!.querySelectorAll<HTMLElement>(".hero-blob").forEach((b) => {
        const depth = parseFloat(b.dataset.depth!) * 400;
        b.style.transform = `translate3d(${dx * depth}px,${dy * depth}px,0)`;
      });
    }
    hero.addEventListener("mousemove", onMove);
    return () => hero.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-blob b1" data-depth="0.03" />
      <div className="hero-blob b2" data-depth="0.05" />
      <div className="hero-blob b3" data-depth="0.08" />
      <div className="wrap hero-inner">
        <RevealOnScroll className="hero-copy">
          <span className="eyebrow">{CONTENT.hero.eyebrow}</span>
          <h1 dangerouslySetInnerHTML={{ __html: CONTENT.hero.headingHtml }} />
          <p className="lede">{CONTENT.hero.lede}</p>
          <div className="badge-row">
            {CONTENT.hero.badges.map((b) => (
              <span className="badge" key={b}>
                {b}
              </span>
            ))}
          </div>
          <div className="hero-usp-row">
            {CONTENT.hero.highlights.map((h) => (
              <a className="hero-usp-chip" href="#difference" key={h.label}>
                <span className="hero-usp-icon" aria-hidden="true">
                  {h.image ? <Image src={h.image} alt="" fill sizes="32px" /> : h.em}
                </span>
                <span className="hero-usp-text">
                  <b>{h.kicker}</b>
                  <span>{h.label}</span>
                </span>
                <span className="hero-usp-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>
          <div className="hero-actions">
            <a href="#shop" className="btn btn-primary">
              {CONTENT.hero.primaryCtaLabel}
            </a>
            <a href={PROFILE.profileUrl} target="_blank" rel="noopener" className="btn btn-ghost">
              {CONTENT.hero.secondaryCtaLabel.replace("{username}", PROFILE.username)}
            </a>
          </div>
          <a href={`mailto:${PROFILE.email}`} className="hero-email">
            {CONTENT.hero.emailCtaLabel}: {PROFILE.email}
          </a>
        </RevealOnScroll>
        <RevealOnScroll className="hero-visual" ref={heroVisualRef}>
          <div className="orbit-stage" ref={orbitStageRef}>
            <div className="orbit-ring" />
            <div className="orbit-ring r2" />
            <div className="hero-jar-stage" aria-hidden="true">
              <div className="jar3d">
                <div className="jar3d-idle">
                  <div className="jar3d-tilt" data-jar-tilt>
                    <div className="jar3d-shadow" />
                    <div className="jar3d-photo-frame">
                      <Image src="/assets/jar.PNG" alt="Glow Organic Hair Oil jar" fill sizes="250px" priority />
                      <div className="jar3d-photo-sheen" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-portrait-tag">
                <Image src={PROFILE.profilePicture} alt="Founder of Get The Glow Girl" fill sizes="78px" />
              </div>
            </div>
            {ORBIT_ITEMS.map((item, i) => (
              <div className="orbit-chip" key={item.label} data-angle={(i / ORBIT_ITEMS.length) * 360}>
                <span className="em" aria-hidden="true">
                  {item.em}
                </span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
      <div className="wrap hero-stats-strip">
        <RevealOnScroll className="hero-stats glass">
          {CONTENT.hero.stats.map((stat) => (
            <div className="stat" key={stat.labelText}>
              <b>
                {stat.source === "followers"
                  ? fmtNum(PROFILE.followers)
                  : stat.source === "posts"
                    ? PROFILE.postsCount
                    : stat.value}
              </b>
              <span>{stat.labelText}</span>
            </div>
          ))}
        </RevealOnScroll>
      </div>
      <div className="scroll-cue">
        <span>{CONTENT.hero.scrollCueText}</span>
        <span className="line" />
      </div>
    </section>
  );
}
