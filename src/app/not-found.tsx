import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="wrap">
        <span className="eyebrow">Lost the ritual</span>
        <h1>This page wandered off the shelf.</h1>
        <p>The page you&rsquo;re looking for doesn&rsquo;t exist — it may have been moved, or the link&rsquo;s a little off.</p>
        <Link href="/" className="btn btn-primary">
          Back to Get The Glow Girl
        </Link>
      </div>
    </section>
  );
}
