"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = ref.current;
    if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    function onMove(e: MouseEvent) {
      cursor!.style.left = e.clientX + "px";
      cursor!.style.top = e.clientY + "px";
    }
    function onOver(e: MouseEvent) {
      if ((e.target as Element).closest?.("a, button, .tilt")) cursor!.classList.add("hover");
    }
    function onOut(e: MouseEvent) {
      if ((e.target as Element).closest?.("a, button, .tilt")) cursor!.classList.remove("hover");
    }

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return <div className="glow-cursor" ref={ref} aria-hidden="true" />;
}
