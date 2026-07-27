import { CONTENT } from "@/content/site-copy";
import { INGREDIENTS } from "@/content/ingredients";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import TiltCard from "@/components/ui/TiltCard";

export default function Ingredients() {
  return (
    <section className="ingredients" id="ingredients">
      <span className="leaf-decor l1">{CONTENT.ingredients.leafEmojis[0]}</span>
      <span className="leaf-decor l2">{CONTENT.ingredients.leafEmojis[1]}</span>
      <div className="ing-watermark jar3d mini cream" aria-hidden="true">
        <div className="jar3d-idle">
          <div className="jar3d-tilt">
            <div className="jar3d-shadow" />
            <div className="jar3d-lid-top" />
            <div className="jar3d-lid-wall" />
            <div className="jar3d-neck" />
            <div className="jar3d-body">
              <div className="jar3d-glass-shine s1" />
              <div className="jar3d-glass-shine s2" />
            </div>
          </div>
        </div>
      </div>
      <div className="wrap">
        <RevealOnScroll className="section-head">
          <span className="eyebrow">{CONTENT.ingredients.eyebrow}</span>
          <h2 dangerouslySetInnerHTML={{ __html: CONTENT.ingredients.headingHtml }} />
          <p>{CONTENT.ingredients.body}</p>
        </RevealOnScroll>
        <div className="ing-grid">
          {INGREDIENTS.map((ing, i) => (
            <TiltCard className="ing-card" index={i} key={ing.name}>
              <span className="em" aria-hidden="true">
                {ing.em}
              </span>
              <h4>{ing.name}</h4>
              <p>{ing.tag}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
