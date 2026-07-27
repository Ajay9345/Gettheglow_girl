import { CONTENT } from "@/content/site-copy";
import { PROFILE } from "@/content/profile";
import FooterWaitlistLink from "./FooterWaitlistLink";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-jar-watermark jar3d mini amber" aria-hidden="true">
        <div className="jar3d-idle">
          <div className="jar3d-tilt">
            <div className="jar3d-shadow"></div>
            <div className="jar3d-lid-top"></div>
            <div className="jar3d-lid-wall"></div>
            <div className="jar3d-neck"></div>
            <div className="jar3d-body">
              <div className="jar3d-glass-shine s1"></div>
              <div className="jar3d-glass-shine s2"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#main" className="wordmark">
              Get the <em>Glow</em> Girl
            </a>
            <p>{CONTENT.footer.bio}</p>
            <a className="footer-social" href={PROFILE.profileUrl} target="_blank" rel="noopener">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
              <span>@{PROFILE.username}</span>
            </a>
          </div>
          <div className="footer-col">
            <h5>{CONTENT.footer.exploreHeading}</h5>
            <div>
              {CONTENT.footer.exploreLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-col">
            <h5>{CONTENT.footer.connectHeading}</h5>
            <a href={PROFILE.profileUrl} target="_blank" rel="noopener">
              {CONTENT.footer.instagramLabel}
            </a>
            <a href="#feed">{CONTENT.footer.latestPostsLabel}</a>
            <FooterWaitlistLink>{CONTENT.footer.waitlistLabel}</FooterWaitlistLink>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © <span>{year}</span> <span>{CONTENT.footer.copyrightSuffix}</span>
          </span>
          <span>{CONTENT.footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
