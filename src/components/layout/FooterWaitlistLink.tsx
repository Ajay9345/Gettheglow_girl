"use client";

import { prefersReducedMotion } from "@/lib/motion";

export default function FooterWaitlistLink({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById("emailInput")?.focus();
        document.querySelector(".cta-band")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }}
    >
      {children}
    </a>
  );
}
