export interface Profile {
  username: string;
  displayName: string;
  bio: string;
  profileUrl: string;
  profilePicture: string;
  city: string;
  followers: number;
  postsCount: number;
  storyImages: [string, string];
}

export interface ProductCategory {
  id: string;
  label: string;
}

export interface Product {
  /** Unique, used as the cart key and the /products/[slug] route segment. */
  id: string;
  title: string;
  tag: string;
  price: number;
  /** Falls back to PROFILE.profilePicture if omitted. */
  image?: string;
  /** Must match a ProductCategory id. */
  category: string;
  body: string;
}

export interface OrbitItem {
  em: string;
  label: string;
}

export interface Ingredient {
  em: string;
  name: string;
  tag: string;
}

export interface Reel {
  caption: string;
  likes: number;
  comments: number;
  date: string;
  imageUrl: string;
  /** Optional — when absent, the card links out to postUrl instead of playing video. */
  videoUrl?: string | null;
  postUrl: string;
}

export interface FeedPost {
  type: "Video" | "Image" | "Sidecar";
  caption: string;
  likes: number;
  comments: number;
  date: string;
  imageUrl: string;
  postUrl: string;
}

export interface Review {
  who: string;
  handle: string;
  text: string;
  date: string;
  /** Falls back to a heart icon if omitted. */
  avatar?: string;
  /** Card is only clickable if a link is set. */
  link?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroStat {
  source?: "followers" | "posts";
  value?: string;
  labelText: string;
}

export interface DifferenceItem {
  em: string;
  image?: string;
  badge: string;
  title: string;
  body: string;
  /** Modal deep-dive: short hook line under the title. */
  intro: string;
  /** Modal deep-dive: headline stat callout (protein mask only). */
  stat?: { value: string; label: string };
  /** Modal deep-dive: ingredient-by-ingredient breakdown (protein mask only). */
  breakdown?: { emoji: string; name: string; role: string }[];
  /** Modal deep-dive: numbered process steps (calendar only). */
  steps?: { title: string; body: string }[];
  /** Modal deep-dive: "best for" tag row (protein mask only). */
  tags?: string[];
  /** Modal deep-dive: closing usage note (protein mask only). */
  note?: string;
}

export interface SiteContent {
  nav: { links: NavLink[]; ctaLabel: string };
  cart: {
    title: string;
    emptyEmoji: string;
    emptyText: string;
    subtotalLabel: string;
    checkoutLabel: string;
    note: string;
  };
  hero: {
    eyebrow: string;
    headingHtml: string;
    lede: string;
    badges: string[];
    highlights: { em: string; image?: string; kicker: string; label: string }[];
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    stats: HeroStat[];
    scrollCueText: string;
  };
  story: { eyebrow: string; headingHtml: string; paragraphs: string[]; sign: string };
  difference: { eyebrow: string; headingHtml: string; body: string; items: DifferenceItem[] };
  shop: { eyebrow: string; headingHtml: string; body: string; addLabel: string; addedLabel: string };
  ingredients: { eyebrow: string; headingHtml: string; body: string; leafEmojis: [string, string] };
  reels: { eyebrow: string; headingHtml: string; body: string };
  reviews: { eyebrow: string; headingHtml: string };
  feed: { eyebrow: string; headingHtml: string; body: string; ctaLabel: string };
  ctaBand: {
    eyebrow: string;
    headingHtml: string;
    body: string;
    emailPlaceholder: string;
    submitLabel: string;
    note: string;
    successText: string;
  };
  footer: {
    bio: string;
    exploreHeading: string;
    exploreLinks: NavLink[];
    connectHeading: string;
    instagramLabel: string;
    latestPostsLabel: string;
    waitlistLabel: string;
    copyrightSuffix: string;
    tagline: string;
  };
}
