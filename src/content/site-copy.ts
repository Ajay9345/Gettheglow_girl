import type { SiteContent } from "./types";

/* Site copy — headings, body text, labels, footer, etc. Everything
   visible on the page that isn't product/review/reel data lives here
   so it can be edited without touching component code. */
export const CONTENT: SiteContent = {
  nav: {
    links: [
      { label: "Story", href: "#story" },
      { label: "Shop", href: "#shop" },
      { label: "Ingredients", href: "#ingredients" },
      { label: "Reels", href: "#reels" },
      { label: "Reviews", href: "#reviews" },
      { label: "Feed", href: "#feed" },
    ],
    ctaLabel: "Follow the journey",
  },
  cart: {
    title: "Your bag",
    emptyEmoji: "🌿",
    emptyText: "Your bag is empty — add a ritual to get started.",
    subtotalLabel: "Subtotal",
    checkoutLabel: "Checkout →",
    note: "You'll confirm your order and payment details with us on WhatsApp.",
  },
  hero: {
    eyebrow: "Handmade in Coimbatore",
    headingHtml: "Healthy scalp,<br>luscious locks,<br><em>happy&nbsp;glow.</em>",
    lede: "Small-batch, vegan, organic hair masks — mixed by hand, customised to your hair and scalp, and shared one honest Instagram post at a time.",
    badges: ["🌿 Vegan", "🍃 Organic", "✋ Handmade", "📍 Coimbatore"],
    highlights: [
      { em: "💪", image: "/assets/protein.jpeg", kicker: "Industry First", label: "Protein Hair Mask" },
      { em: "📅", kicker: "Only From Glow", label: "Weekly Ritual Calendar" },
    ],
    primaryCtaLabel: "Shop the rituals",
    secondaryCtaLabel: "Follow @{username}",
    stats: [
      { source: "followers", labelText: "Glow girls following" },
      { source: "posts", labelText: "Rituals shared" },
      { value: "100%", labelText: "Handmade batches" },
    ],
    scrollCueText: "Scroll",
  },
  story: {
    eyebrow: "The Story",
    headingHtml: "Not a lab.<br>A kitchen counter.",
    paragraphs: [
      "Get The Glow Girl started the way most good rituals do — with one jar, one recipe, and a lot of trial and error. No factory line, no filler ingredients, no promises we can't keep in a jar. Just avocado, amla, hibiscus and fenugreek, blended by hand for the hair and scalp in front of us.",
      "Every mask is customised — because your scalp isn't the same as your best friend's, and a real ritual should know the difference.",
    ],
    sign: "— Glow",
  },
  difference: {
    eyebrow: "Why Glow Is Different",
    headingHtml: "Not just another<br>hair mask brand.",
    body: "Most organic hair care brands stop at herbs and oils blended into a jar. We go two steps further.",
    items: [
      {
        em: "💪",
        image: "/assets/protein.jpeg",
        badge: "Industry First",
        title: "A dedicated Protein Hair Mask",
        body: "While most brands only offer herbal blends, we formulate a true protein mask — egg white, green peas, milk, goat milk and white chickpea — built to rebuild weak, thinning strands from within, not just coat them.",
        detail: [
          "Herbs and oils sit on the strand — they shine, soften and calm the scalp, but they can't replace what's actually missing when hair feels weak, thin or over-processed: protein. Hair is roughly 90% keratin, and once that protein structure is damaged by heat, colour or just time, no amount of amla or hibiscus can rebuild it. It needs protein, put back directly.",
          "That's why this is the one mask in the range formulated without a single herb — egg white for a keratin-like protein that binds into damaged cuticle, green peas and white chickpea for plant protein and amino acids that fill in weak points along the shaft, milk for lactic acid that gently smooths the surface, and goat milk for the fatty acids that keep it all from feeling stiff or brittle once it dries.",
          "It's the mask we recommend for thinning, breakage-prone or chemically treated hair — usually once a week, alternated with the lighter herbal or fruit masks so the hair rebuilds strength without ever feeling weighed down or overloaded with protein.",
        ],
      },
      {
        em: "📅",
        badge: "Only From Glow",
        title: "Your personalised weekly calendar",
        body: "Every order comes with a custom weekly ritual calendar — mapped to your hair and scalp type, telling you exactly which mask, which day, and how often. No guesswork, just a routine built around you.",
        detail: [
          "Most hair care ends at \"here's a jar, figure it out.\" We think that's where most rituals actually fail — not because the mask is wrong, but because nobody tells you when to use it, how often, or what to alternate it with. So every order comes with a calendar, not just a jar.",
          "When you order, we map your answers about your hair type, scalp condition and main concern (thinning, dryness, dandruff, growth) against our five categories — herbal, fruit, vegetable, nut and protein — and lay out which mask goes on which day of the week. Too much protein and hair turns brittle; too much moisture and it turns limp. The calendar exists to keep that balance without you having to think about it.",
          "It's genuinely personal, not a generic printout — two people with the same concern but different scalp types can get different weeks. And as your hair changes, so does the routine: reorder and the next calendar adjusts to where your hair actually is, not where it started.",
        ],
      },
    ],
  },
  shop: {
    eyebrow: "The Shop",
    headingHtml: "Five categories,<br>one honest promise.",
    body: "Herbal, fruit, vegetable, nut and protein blends — each mask is mixed to order and matched to what your hair actually needs. Add what you need, then checkout on WhatsApp.",
    addLabel: "Add to bag",
    addedLabel: "Added ✓",
  },
  ingredients: {
    eyebrow: "What's Inside",
    headingHtml: "Nine ingredients.<br>Zero shortcuts.",
    body: "No fillers, no fragrance oils standing in for the real thing. Just what's named on the jar — and what actually does the work.",
    leafEmojis: ["🌿", "🍃"],
  },
  reels: {
    eyebrow: "Behind the Glow",
    headingHtml: "Straight from the reels.",
    body: "Real routines, real results, filmed exactly as they happened on @gettheglow_girl.",
  },
  reviews: {
    eyebrow: "Real Glow Stories",
    headingHtml: "Not paid. Not staged.<br>Just DMs we screenshot.",
  },
  feed: {
    eyebrow: "The Full Feed",
    headingHtml: "Gallery of the glow",
    body: "Every post below is real and links straight through — tips, transformations and the occasional bad hair day.",
    ctaLabel: "See the full profile →",
  },
  ctaBand: {
    eyebrow: "Join the Ritual",
    headingHtml: "Be first to know<br>when a new batch drops.",
    body: "Small batches sell out fast — we make what we can mix by hand, not more. Leave your email and we'll let you know before it's gone.",
    emailPlaceholder: "you@email.com",
    submitLabel: "Notify me",
    note: "No spam — just glow drops and restock news. Unsubscribe anytime.",
    successText: "You're on the list 🌿 — see you at the next drop.",
  },
  footer: {
    bio: "Handmade organic hair masks from Coimbatore. Vegan, cruelty-free, and mixed one jar at a time.",
    exploreHeading: "Explore",
    exploreLinks: [
      { label: "Our story", href: "#story" },
      { label: "Shop", href: "#shop" },
      { label: "Ingredients", href: "#ingredients" },
      { label: "Reviews", href: "#reviews" },
    ],
    connectHeading: "Connect",
    instagramLabel: "Instagram",
    latestPostsLabel: "Latest posts",
    waitlistLabel: "Join the waitlist",
    copyrightSuffix: "Get The Glow Girl. Handmade in Coimbatore.",
    tagline: "Built with real love (and real Instagram data) 🌿",
  },
};
