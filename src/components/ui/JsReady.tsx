"use client";

import { useEffect } from "react";

/** Adds `.js-ready` to <html> on mount — gates the `.reveal` transition so there's no flash of hidden content if JS never runs. */
export default function JsReady() {
  useEffect(() => {
    document.documentElement.classList.add("js-ready");
  }, []);
  return null;
}
