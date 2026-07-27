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
        intro: "Herbs shine and soften the strand. They can't rebuild what protein loss has already broken.",
        stat: { value: "90%", label: "of a hair strand is keratin — a protein" },
        breakdown: [
          { emoji: "🥚", name: "Egg White", role: "Keratin-like protein that binds into damaged cuticle" },
          { emoji: "🟢", name: "Green Peas", role: "Plant protein that fills in weak points along the shaft" },
          { emoji: "🥛", name: "Milk", role: "Lactic acid that gently smooths the surface" },
          { emoji: "🐐", name: "Goat Milk", role: "Fatty acids that keep strands soft, not stiff" },
          { emoji: "🫘", name: "White Chickpea", role: "Amino acids that reinforce weak strands" },
        ],
        tags: ["Thinning hair", "Breakage-prone", "Chemically treated"],
        note: "Usually once a week, alternated with the lighter herbal or fruit masks — so hair rebuilds strength without ever feeling overloaded.",
      },
      {
        em: "📅",
        badge: "Only From Glow",
        title: "Your personalised weekly calendar",
        body: "Every order comes with a custom weekly ritual calendar — mapped to your hair and scalp type, telling you exactly which mask, which day, and how often. No guesswork, just a routine built around you.",
        intro: "Most hair care ends at \"here's a jar, figure it out.\" We build the routine, too.",
        steps: [
          {
            title: "Tell us about your hair",
            body: "Hair type, scalp condition, and your main concern — thinning, dryness, dandruff or growth.",
          },
          {
            title: "We map it to 5 categories",
            body: "Herbal, fruit, vegetable, nut and protein — balanced across the week so you never overload on one.",
          },
          {
            title: "You get a day-by-day calendar",
            body: "Exactly which mask, which day, how often. No guesswork, just a routine built around you.",
          },
          {
            title: "It evolves with you",
            body: "Reorder and the next calendar adjusts to where your hair actually is now, not where it started.",
          },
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
