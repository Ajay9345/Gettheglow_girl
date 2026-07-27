"use client";

import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Replaces the old GSAP + ScrollTrigger `.reveal` fade-in (which was
 * GSAP's only job in the original site) with a plain IntersectionObserver.
 * Same visual result — opacity/translateY fade via the `.reveal` /
 * `.js-ready .reveal` CSS already in globals.css — without the ~115KB
 * GSAP+ScrollTrigger dependency.
 */
const RevealOnScroll = forwardRef<
  HTMLElement,
  {
    children: React.ReactNode;
    className?: string;
    /** Position within a grid/list — creates the same staggered wave the original gave every 4th sibling. */
    index?: number;
    as?: "div" | "article";
  }
>(function RevealOnScroll({ children, className, index = 0, as: Tag = "div" }, forwardedRef) {
  const localRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  const setRefs = useCallback(
    (node: HTMLElement | null) => {
      localRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef]
  );

  useEffect(() => {
    const el = localRef.current;
    if (!el) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const delay = prefersReducedMotion() ? 0 : (index % 4) * 60;
        timer = window.setTimeout(() => setVisible(true), delay);
        observer.unobserve(el);
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [index]);

  const Comp = Tag as React.ElementType;
  return (
    <Comp
      ref={setRefs}
      className={className ? `reveal ${className}` : "reveal"}
      style={visible ? { opacity: 1, transform: "none" } : undefined}
    >
      {children}
    </Comp>
  );
});

export default RevealOnScroll;
