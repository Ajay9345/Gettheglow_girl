"use client";

import { useState } from "react";
import { CONTENT } from "@/content/site-copy";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function CtaBand() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    // The Formspree endpoint below is a placeholder — swap in a real form ID
    // (formspree.io) before launch, or this intercept keeps firing forever.
    if (form.action.indexOf("your-form-id") !== -1) {
      e.preventDefault();
      setSubmitted(true);
      form.reset();
    }
  }

  return (
    <section className="cta-band">
      <div className="wrap cta-inner">
        <RevealOnScroll>
          <span className="eyebrow" style={{ color: "rgba(255,255,255,0.85)" }}>
            {CONTENT.ctaBand.eyebrow}
          </span>
          <h2 dangerouslySetInnerHTML={{ __html: CONTENT.ctaBand.headingHtml }} />
          <p>{CONTENT.ctaBand.body}</p>
        </RevealOnScroll>
        <RevealOnScroll>
          <form className="cta-form" action="https://formspree.io/f/your-form-id" method="POST" onSubmit={handleSubmit}>
            <label htmlFor="emailInput" className="sr-only" style={{ position: "absolute", left: "-9999px" }}>
              Email address
            </label>
            <input type="email" id="emailInput" name="email" placeholder={CONTENT.ctaBand.emailPlaceholder} required />
            <button type="submit">{CONTENT.ctaBand.submitLabel}</button>
          </form>
          <p className="form-note">{CONTENT.ctaBand.note}</p>
          <p className="form-success" style={{ display: submitted ? "block" : "none" }}>
            {CONTENT.ctaBand.successText}
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
