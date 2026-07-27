"use client";

import { useEffect, useRef, useState } from "react";
import type { ButtonHTMLAttributes, HTMLAttributes } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

/**
 * Every card in the original site that has the mousemove 3D tilt also
 * has the scroll reveal fade-in (`class="... tilt reveal"` — product
 * cards, ingredient cards, difference cards, review cards, feed items).
 * This combines both behaviors on one element instead of nesting two
 * wrapper divs, matching the original single-element class list.
 */
export default function TiltCard({
  children,
  className,
  index = 0,
  as: Tag = "div",
  ...rest
}: HTMLAttributes<HTMLDivElement> &
  Pick<ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
    /** Position within a grid/list — creates the same staggered wave the original gave every 4th sibling. */
    index?: number;
    as?: "div" | "article" | "button";
  }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !hasFinePointer()) return;

    function onMove(e: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el!.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${py * -10}deg) translateY(-6px)`;
    }
    function onLeave() {
      el!.style.transform = "";
    }

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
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

  const { style: extraStyle, ...restProps } = rest;
  const Comp = Tag as React.ElementType;
  return (
    <Comp
      ref={ref}
      className={className ? `tilt reveal ${className}` : "tilt reveal"}
      style={{ ...(visible ? { opacity: 1, transform: "none" } : undefined), ...extraStyle }}
      {...restProps}
    >
      {children}
    </Comp>
  );
}
