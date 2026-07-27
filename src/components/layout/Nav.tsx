"use client";

import { useEffect, useState } from "react";
import { CONTENT } from "@/content/site-copy";
import { PROFILE } from "@/content/profile";
import { useCart } from "@/lib/cart-context";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 30);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className={scrolled ? "site-nav scrolled" : "site-nav"} id="siteNav">
      <div className="wrap nav-inner">
        <a href="#main" className="wordmark">
          Get the <em>Glow</em>
          <span className="dot"></span>Girl
        </a>
        <button
          className={mobileOpen ? "nav-toggle open" : "nav-toggle"}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className={mobileOpen ? "nav-overlay open" : "nav-overlay"} onClick={() => setMobileOpen(false)} />
        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          {CONTENT.nav.links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="nav-links-cta" href={PROFILE.profileUrl} target="_blank" rel="noopener">
            {CONTENT.nav.ctaLabel}
          </a>
        </nav>
        <div className="nav-right">
          <button
            className="cart-btn"
            aria-label="Open cart"
            aria-haspopup="dialog"
            aria-expanded={false}
            onClick={openCart}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1.5" />
              <circle cx="19" cy="21" r="1.5" />
              <path d="M2.5 3h2l2.6 12.6a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.55L21 8H6.5" />
            </svg>
            <span className="cart-count" hidden={count === 0}>
              {count}
            </span>
          </button>
          <a className="nav-cta" href={PROFILE.profileUrl} target="_blank" rel="noopener">
            {CONTENT.nav.ctaLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
