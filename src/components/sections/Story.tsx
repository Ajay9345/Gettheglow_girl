import Image from "next/image";
import { CONTENT } from "@/content/site-copy";
import { PROFILE } from "@/content/profile";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function Story() {
  return (
    <section className="story" id="story">
      <div className="wrap story-grid">
        <RevealOnScroll className="story-visual">
          <div className="story-card c1">
            <Image
              src={PROFILE.storyImages[0] || PROFILE.profilePicture}
              alt="A recent post from Get The Glow Girl"
              fill
              sizes="(max-width: 980px) 60vw, 400px"
            />
          </div>
          <div className="story-card c2">
            <Image
              src={PROFILE.storyImages[1] || PROFILE.profilePicture}
              alt="A recent post from Get The Glow Girl"
              fill
              sizes="(max-width: 980px) 48vw, 320px"
            />
          </div>
          <div className="story-loc">📍 <span>{PROFILE.city || "Coimbatore"}</span></div>
        </RevealOnScroll>
        <RevealOnScroll className="story-copy">
          <span className="eyebrow">{CONTENT.story.eyebrow}</span>
          <h2 dangerouslySetInnerHTML={{ __html: CONTENT.story.headingHtml }} />
          <div>
            {CONTENT.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="sign">{CONTENT.story.sign}</p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
