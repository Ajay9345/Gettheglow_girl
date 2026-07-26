/* ============================================================
   GET THE GLOW GIRL — Site data
   Every section below is independent — editing one (e.g.
   REELS) never affects another (e.g. FEED or REVIEWS), even
   though the content may originally be from the same source.
   Edit any array/object here to update the live site.

   All photos and videos are stored locally in /assets — there
   are no external links to Instagram's servers on this page, so
   nothing here will ever expire or break.
   ============================================================ */

/* ---------------------------------------------------------- */
/* WhatsApp number cart checkouts are sent to (country code, no + or spaces) */
window.WHATSAPP_NUMBER = "9952191932"; // +91 9500611510

/* ---------------------------------------------------------- */
/* Brand/profile info — hero portrait+stats, nav & footer Instagram
   links, footer handle, and the two Story-section collage images. */
window.PROFILE = {
  username: "gettheglow_girl",
  displayName: "Glow",
  bio: "\"💖 Healthy skin, luscious locks, happy vibes 💁‍♀️ | Transform your self-care routine with us 🌟\" \nVegan | Organic | Natural\n📍 Coimbatore",
  profileUrl: "https://www.instagram.com/gettheglow_girl",
  profilePicture: "assets/profile/avatar.jpg",
  city: "Coimbatore",
  followers: 1742,
  postsCount: 39,
  storyImages: [
    "assets/feed/04.jpg",
    "assets/profile/avatar.jpg"
  ]
};

/* ---------------------------------------------------------- */
/* Shop categories — id must stay unique and match a "category" value
   used below in PRODUCTS. Order here controls display order on the site. */
window.PRODUCT_CATEGORIES = [
  { id: "herbal", label: "Herbal Mask" },
  { id: "fruit", label: "Fruit Based Mask" },
  { id: "vegetable", label: "Vegetable Based Mask" },
  { id: "nuts", label: "Nuts & Nutritional Mask" },
  { id: "protein", label: "Protein Mask" }
];

/* ---------------------------------------------------------- */
/* Shop products — id must stay unique (used as the cart key).
   "category" must match one of PRODUCT_CATEGORIES above.
   "image" is optional — falls back to PROFILE.profilePicture if omitted. */
window.PRODUCTS = [
  {
    id: "pink-pickle-mask",
    title: "Pink Pickle Hair Mask",
    tag: "Scalp Reset",
    price: 349,
    image: "assets/feed/01.jpg",
    category: "herbal",
    body: "A scalp-first ritual built on hibiscus, amla, bhringraj, onion seed and rosemary. Community favourite for calming an irritated scalp and restoring that healthy, happy shine."
  },
  {
    id: "kiwi-apricot-mask",
    title: "Kiwi Apricot Hair Mask",
    tag: "Brightening & Repair",
    price: 379,
    image: "assets/feed/03.jpg",
    category: "fruit",
    body: "A fruit-forward blend of amla, kiwi, avocado and apricot — vitamin-rich and antioxidant-packed to brighten dull strands and repair damage from the inside out."
  },
  {
    id: "beetroot-carrot-mask",
    title: "Beetroot Carrot Hair Mask",
    tag: "Volume & Vitality",
    price: 359,
    image: "assets/feed/09.jpg",
    category: "vegetable",
    body: "Carrot, beetroot, sweet potato and spinach come together in this vegetable-rich mask — packed with beta-carotene and iron to add volume and revive tired, thinning strands."
  },
  {
    id: "coco-milk-mask",
    title: "Coco Milk Hair Mask",
    tag: "Deep Nourish",
    price: 429,
    image: "assets/feed/04.jpg",
    category: "nuts",
    body: "Rich, coconut-milk-forward and deeply hydrating — the mask our glow girls reach for when hair needs a moisture reset, not just a rinse."
  },
  {
    id: "hair-oil",
    title: "Hair Oil",
    tag: "Strength & Shine",
    price: 399,
    image: "assets/feed/04.jpg",
    category: "nuts",
    body: "A lightweight, non-greasy oil that strengthens and nourishes hair from root to tip. A community favourite for daily shine and scalp health."
  },
  {
    id: "protein-mask",
    title: "Protein Hair Mask",
    tag: "Strength & Growth",
    price: 399,
    image: "assets/feed/04.jpg",
    category: "protein",
    body: "Built on egg white, green peas, milk, goat milk and white chickpea — our most-requested mask for hair that feels weak or thinning, rebuilding the strand from root to tip."
  }
];

/* ---------------------------------------------------------- */
/* Hero orbit chips (ingredients that float around the founder portrait) */
window.ORBIT_ITEMS = [
  { em: "🥑", label: "Avocado" },
  { em: "🌿", label: "Amla" },
  { em: "🍃", label: "Tulsi" },
  { em: "🌺", label: "Hibiscus" },
  { em: "🌱", label: "Fenugreek" },
  { em: "🫢", label: "Jojoba Oil" },
  { em: "🥥", label: "Coconut" },
  { em: "🥗", label: "Aloe Vera" }
];

/* ---------------------------------------------------------- */
/* Ingredients section cards */
window.INGREDIENTS = [
  { em: "🥑", name: "Avocado", tag: "Softens & deep-conditions dry, brittle strands." },
  { em: "🌿", name: "Amla", tag: "Strengthens roots and supports natural growth." },
  { em: "🍃", name: "Tulsi", tag: "Calms an irritated, itchy scalp naturally." },
  { em: "🌺", name: "Hibiscus", tag: "Adds shine and helps reduce breakage." },
  { em: "🌱", name: "Fenugreek", tag: "Packed with protein to rebuild weak strands." },
  { em: "🫒", name: "Jojoba Oil", tag: "Balances scalp oil without weighing hair down." },
  { em: "🥗", name: "Aloe Vera", tag: "Hydrates and soothes on contact." },
  { em: "🥥", name: "Coconut Milk", tag: "Deeply moisturises for lasting softness." },
  { em: "🧅", name: "Onion Extract", tag: "A community favourite for scalp circulation." },
  { em: "🧅", name: "Coffee beans", tag: "Strengthens roots and supports natural growth" }
];

/* ---------------------------------------------------------- */
/* Reels section — fully independent list of video reels.
   "videoUrl" is optional — leave it null (as the last two below do)
   and the card just links out to the real Instagram post instead
   of trying to play a video. */
window.REELS = [
  {
    caption: "Stop / start doing this to your kids hair\nDandruff scalp -\n•stop using home remedies\n•Start using organic hair masks\nFrizzy hair -\n•Stop skipping regular hair wash\n•Start regular hair care routine\nHair fall -\n•Stop giving hair gummies\n•Start Start healthy diet",
    likes: 3,
    comments: 0,
    date: "Feb 17, 2026",
    imageUrl: "assets/feed/01.jpg",
    videoUrl: "assets/reels/01.mp4",
    postUrl: "https://www.instagram.com/p/DU2YUvaEz3S/"
  },
  {
    caption: "Keeping it clean, calm, and confidently me\n💚",
    likes: 15,
    comments: 1,
    date: "Jan 25, 2026",
    imageUrl: "assets/feed/02.jpg",
    videoUrl: "assets/reels/02.mp4",
    postUrl: "https://www.instagram.com/p/DT7yvhAE-Df/"
  },
  {
    caption: "Lately I’ve been focusing on real scalp nourishment and this homegrown hair mask by @gettheglow_girl has made such a difference. It’s a mix of avocado, amla, tulsi, hibiscus, fenugreek and jojoba oil all packed with antioxidants, vitamins & minerals that help soothe dryness, strengthen roots and support healthy hair growth. My scalp feels cleaner, my strands feel softer & the shine is finally coming back. If you’re into natural hair care, clean beauty, hair growth routines or simple home remedies, this is such an easy ritual to add to your week. Healthy hair truly starts with a happy scalp\nThey also have other hair masks ans everything is customised as per your hair and scalp type\n(Hair masks, treat hairfall, viral hair masks, treat hairfall, haircare routine for glossy hair)",
    likes: 47,
    comments: 2,
    date: "Nov 20, 2025",
    imageUrl: "assets/feed/03.jpg",
    videoUrl: "assets/reels/03.mp4",
    postUrl: "https://www.instagram.com/p/DRR209XERH2/"
  },
  {
    caption: "💥 3Haircare myths i used to believe\n✅️Air drying is better than blow drying\nair drying avoids heat, it can prolong moisture exposure, which may weaken the hair shaft over time—especially for fine or porous hair. Wet hair is more fragile—prolonged dampness can lead to breakage\nThis causes frizz or scalp issues if hair stays wet too long.May flatten volume or leave curls undefined\n✅️Frequent trims makes hair growth faster\nHair growth happens at the scalp, not the ends. Trimming doesn’t influence the follicles that control growth speed\n- On average, hair grows about half an inch per month, whether you trim it or not\n↔️So Why Trim at All?\n- Prevents split ends from traveling up the shaft, which can lead to breakage\n✅️Oils have no role in hair growth\noils create the ideal environment for growth by:\n- Nourishing the scalp\n- Improving blood circulation through massage\n- Reducing breakage and split ends\n- Protecting the hair shaft from damage",
    likes: 22,
    comments: 1,
    date: "Oct 29, 2025",
    imageUrl: "assets/feed/05.jpg",
    videoUrl: "assets/reels/04.mp4",
    postUrl: "https://www.instagram.com/p/DQYOIDAE-By/"
  },
  {
    caption: "Soft curls- Vintage twist 💛✨️",
    likes: 514,
    comments: 7,
    date: "Aug 9, 2025",
    imageUrl: "assets/feed/07.jpg",
    videoUrl: "assets/reels/05.mp4",
    postUrl: "https://www.instagram.com/p/DNIjnooTW4A/"
  },
  {
    caption: "🌸Protein Hair Mask✨️",
    likes: 30,
    comments: 0,
    date: "Jul 23, 2025",
    imageUrl: "assets/feed/08.jpg",
    videoUrl: "assets/reels/06.mp4",
    postUrl: "https://www.instagram.com/p/DMb3ayozN43/"
  },
  {
    caption: "Um.. my hair 💛🫶✨️",
    likes: 134,
    comments: 5,
    date: "Jul 15, 2025",
    imageUrl: "assets/feed/09.jpg",
    videoUrl: null,
    postUrl: "https://www.instagram.com/p/DMIp--9zObW/"
  },
  {
    caption: "Healthy & Happy Hair Care - Pink Pickle Hair mask",
    likes: 28,
    comments: 2,
    date: "Jul 8, 2025",
    imageUrl: "assets/feed/11.jpg",
    videoUrl: null,
    postUrl: "https://www.instagram.com/p/DL1enF9TGHN/"
  },
  {
    caption: "3 Masks for Hair Growth\n1.  Protein Mask\n2. Pink Pickle Mask\n3. Coco Milk Mask\nHappy & Healthy Hair Care",
    likes: 271,
    comments: 1,
    date: "Jul 5, 2025",
    imageUrl: "assets/feed/12.jpg",
    videoUrl: "assets/reels/09.mp4",
    postUrl: "https://www.instagram.com/p/DLtyiH9T-pG/"
  }
];

/* ---------------------------------------------------------- */
/* Feed grid — every post shown in the "Full Feed" section, independent of REELS */
window.FEED = [
  {
    type: "Video",
    caption: "Stop / start doing this to your kids hair\nDandruff scalp -\n•stop using home remedies\n•Start using organic hair masks\nFrizzy hair -\n•Stop skipping regular hair wash\n•Start regular hair care routine\nHair fall -\n•Stop giving hair gummies\n•Start Start healthy diet",
    likes: 3,
    comments: 0,
    date: "Feb 17, 2026",
    imageUrl: "assets/feed/01.jpg",
    postUrl: "https://www.instagram.com/p/DU2YUvaEz3S/"
  },
  {
    type: "Video",
    caption: "Keeping it clean, calm, and confidently me\n💚",
    likes: 15,
    comments: 1,
    date: "Jan 25, 2026",
    imageUrl: "assets/feed/02.jpg",
    postUrl: "https://www.instagram.com/p/DT7yvhAE-Df/"
  },
  {
    type: "Video",
    caption: "Lately I’ve been focusing on real scalp nourishment and this homegrown hair mask by @gettheglow_girl has made such a difference. It’s a mix of avocado, amla, tulsi, hibiscus, fenugreek and jojoba oil all packed with antioxidants, vitamins & minerals that help soothe dryness, strengthen roots and support healthy hair growth. My scalp feels cleaner, my strands feel softer & the shine is finally coming back. If you’re into natural hair care, clean beauty, hair growth routines or simple home remedies, this is such an easy ritual to add to your week. Healthy hair truly starts with a happy scalp\nThey also have other hair masks ans everything is customised as per your hair and scalp type\n(Hair masks, treat hairfall, viral hair masks, treat hairfall, haircare routine for glossy hair)",
    likes: 47,
    comments: 2,
    date: "Nov 20, 2025",
    imageUrl: "assets/feed/03.jpg",
    postUrl: "https://www.instagram.com/p/DRR209XERH2/"
  },
  {
    type: "Sidecar",
    caption: "🍃  Organic Hair Mask 🍃\n↔️Organic hair masks offer a gentle yet powerful way to nourish your scalp and strengthen your strands using nature’s finest ingredients\n↔️Packed with vitamins, proteins, and antioxidants from sources like aloe vera, coconut oil, and fenugreek, these masks hydrate, soothe irritation, and stimulate hair growth without harsh chemicals\n↔️Regular use can improve scalp circulation, reduce dandruff, and restore shine—making them a holistic remedy for healthier, more resilient hair",
    likes: 3,
    comments: 0,
    date: "Nov 4, 2025",
    imageUrl: "assets/feed/04.jpg",
    postUrl: "https://www.instagram.com/p/DQnr1xlE3DY/"
  },
  {
    type: "Video",
    caption: "💥 3Haircare myths i used to believe\n✅️Air drying is better than blow drying\nair drying avoids heat, it can prolong moisture exposure, which may weaken the hair shaft over time—especially for fine or porous hair. Wet hair is more fragile—prolonged dampness can lead to breakage\nThis causes frizz or scalp issues if hair stays wet too long.May flatten volume or leave curls undefined\n✅️Frequent trims makes hair growth faster\nHair growth happens at the scalp, not the ends. Trimming doesn’t influence the follicles that control growth speed\n- On average, hair grows about half an inch per month, whether you trim it or not\n↔️So Why Trim at All?\n- Prevents split ends from traveling up the shaft, which can lead to breakage\n✅️Oils have no role in hair growth\noils create the ideal environment for growth by:\n- Nourishing the scalp\n- Improving blood circulation through massage\n- Reducing breakage and split ends\n- Protecting the hair shaft from damage",
    likes: 22,
    comments: 1,
    date: "Oct 29, 2025",
    imageUrl: "assets/feed/05.jpg",
    postUrl: "https://www.instagram.com/p/DQYOIDAE-By/"
  },
  {
    type: "Image",
    caption: "Thank you for trusting us and continuing to choose us, @preethi_95\nYou began your hair care journey with us during one of life's most beautiful chapters -and we're honored to still be part of your story\nYour continued presence fills us with gratitude, joy, and a deep sense of responsibility\nHere's to nurturing roots, radiant strands, and the bond we've grown together🍃✨️",
    likes: 3,
    comments: 0,
    date: "Oct 28, 2025",
    imageUrl: "assets/feed/06.jpg",
    postUrl: "https://www.instagram.com/p/DQWcaCSE51P/"
  },
  {
    type: "Video",
    caption: "Soft curls- Vintage twist 💛✨️",
    likes: 514,
    comments: 7,
    date: "Aug 9, 2025",
    imageUrl: "assets/feed/07.jpg",
    postUrl: "https://www.instagram.com/p/DNIjnooTW4A/"
  },
  {
    type: "Video",
    caption: "🌸Protein Hair Mask✨️",
    likes: 30,
    comments: 0,
    date: "Jul 23, 2025",
    imageUrl: "assets/feed/08.jpg",
    postUrl: "https://www.instagram.com/p/DMb3ayozN43/"
  },
  {
    type: "Video",
    caption: "Um.. my hair 💛🫶✨️",
    likes: 134,
    comments: 5,
    date: "Jul 15, 2025",
    imageUrl: "assets/feed/09.jpg",
    postUrl: "https://www.instagram.com/p/DMIp--9zObW/"
  },
  {
    type: "Image",
    caption: "🌟 Thank you @eswari.ganesh.9 so much for your wonderful review! We’re truly grateful for your kind words and thrilled to be a part of your hair care journey. It's been a joy supporting you, and we’re excited to see your routine grow stronger and healthier each day. Here’s to more good hair days ahead! 💇‍♀️",
    likes: 3,
    comments: 0,
    date: "Jul 14, 2025",
    imageUrl: "assets/feed/10.jpg",
    postUrl: "https://www.instagram.com/p/DMF86vATxb-/"
  },
  {
    type: "Video",
    caption: "Healthy & Happy Hair Care - Pink Pickle Hair mask",
    likes: 28,
    comments: 2,
    date: "Jul 8, 2025",
    imageUrl: "assets/feed/11.jpg",
    postUrl: "https://www.instagram.com/p/DL1enF9TGHN/"
  },
  {
    type: "Video",
    caption: "3 Masks for Hair Growth\n1.  Protein Mask\n2. Pink Pickle Mask\n3. Coco Milk Mask\nHappy & Healthy Hair Care",
    likes: 271,
    comments: 1,
    date: "Jul 5, 2025",
    imageUrl: "assets/feed/12.jpg",
    postUrl: "https://www.instagram.com/p/DLtyiH9T-pG/"
  }
];

/* ---------------------------------------------------------- */
/* Reviews section — fully independent testimonials.
   "avatar" and "link" are optional (falls back to a heart icon if
   avatar is missing; card is only clickable if a link is set). */
window.REVIEWS = [
  {
    who: "Preethi",
    handle: "@preethi_95",
    text: "Thank you for trusting us and continuing to choose us, @preethi_95",
    date: "Oct 28, 2025",
    avatar: "assets/feed/06.jpg"
  },
  {
    who: "Eswari Ganesh",
    handle: "@eswari.ganesh.9",
    text: "Thank you so much for your wonderful review! We're truly grateful for your kind words and thrilled to be a part of your hair care journey. It's been a joy supporting you, and we're excited to see your routine grow stronger and healthier each day. Here's to more good hair days ahead! 💇‍♀️",
    date: "Jul 14, 2025",
    avatar: "assets/feed/10.jpg"
  },
  {
    who: "Verified Customer",
    handle: "UGC Creator",
    text: "Lately I've been focusing on real scalp nourishment and this homegrown hair mask has made such a difference. It's a mix of avocado, amla, tulsi, hibiscus, fenugreek and jojoba oil all packed with antioxidants, vitamins & minerals that help soothe dryness, strengthen roots and support healthy hair growth. My scalp feels cleaner, my strands feel softer & the shine is finally coming back.",
    date: "Nov 20, 2025",
    avatar: "assets/feed/03.jpg"
  }
];

/* ============================================================
   Site copy — headings, body text, labels, footer, etc.
   Everything visible on the page that isn't product/review/reel
   data lives here so it can be edited without touching index.html.
   ============================================================ */
window.CONTENT = {
  nav: {
    links: [
      {
        label: "Story",
        href: "#story"
      },
      {
        label: "Shop",
        href: "#shop"
      },
      {
        label: "Ingredients",
        href: "#ingredients"
      },
      {
        label: "Reels",
        href: "#reels"
      },
      {
        label: "Reviews",
        href: "#reviews"
      },
      {
        label: "Feed",
        href: "#feed"
      }
    ],
    ctaLabel: "Follow the journey"
  },
  cart: {
    title: "Your bag",
    emptyEmoji: "🌿",
    emptyText: "Your bag is empty — add a ritual to get started.",
    subtotalLabel: "Subtotal",
    checkoutLabel: "Checkout →",
    note: "You'll confirm your order and payment details with us on WhatsApp."
  },
  hero: {
    eyebrow: "Handmade in Coimbatore",
    headingHtml: "Healthy scalp,<br>luscious locks,<br><em>happy&nbsp;glow.</em>",
    lede: "Small-batch, vegan, organic hair masks — mixed by hand, customised to your hair and scalp, and shared one honest Instagram post at a time.",
    badges: [
      "🌿 Vegan",
      "🍃 Organic",
      "✋ Handmade",
      "📍 Coimbatore"
    ],
    primaryCtaLabel: "Shop the rituals",
    secondaryCtaLabel: "Follow @{username}",
    stats: [
      {
        source: "followers",
        labelText: "Glow girls following"
      },
      {
        source: "posts",
        labelText: "Rituals shared"
      },
      {
        value: "100%",
        labelText: "Handmade batches"
      }
    ],
    scrollCueText: "Scroll"
  },
  story: {
    eyebrow: "The Story",
    headingHtml: "Not a lab.<br>A kitchen counter.",
    paragraphs: [
      "Get The Glow Girl started the way most good rituals do — with one jar, one recipe, and a lot of trial and error. No factory line, no filler ingredients, no promises we can't keep in a jar. Just avocado, amla, hibiscus and fenugreek, blended by hand for the hair and scalp in front of us.",
      "Every mask is customised — because your scalp isn't the same as your best friend's, and a real ritual should know the difference."
    ],
    sign: "— Glow"
  },
  difference: {
    eyebrow: "Why Glow Is Different",
    headingHtml: "Not just another<br>hair mask brand.",
    body: "Most organic hair care brands stop at herbs and oils blended into a jar. We go two steps further.",
    items: [
      {
        em: "💪",
        badge: "Industry First",
        title: "A dedicated Protein Hair Mask",
        body: "While most brands only offer herbal blends, we formulate a true protein mask — egg white, green peas, milk, goat milk and white chickpea — built to rebuild weak, thinning strands from within, not just coat them."
      },
      {
        em: "📅",
        badge: "Only From Glow",
        title: "Your personalised weekly calendar",
        body: "Every order comes with a custom weekly ritual calendar — mapped to your hair and scalp type, telling you exactly which mask, which day, and how often. No guesswork, just a routine built around you."
      }
    ]
  },
  shop: {
    eyebrow: "The Shop",
    headingHtml: "Five categories,<br>one honest promise.",
    body: "Herbal, fruit, vegetable, nut and protein blends — each mask is mixed to order and matched to what your hair actually needs. Add what you need, then checkout on WhatsApp.",
    addLabel: "Add to bag",
    addedLabel: "Added ✓"
  },
  ingredients: {
    eyebrow: "What's Inside",
    headingHtml: "Nine ingredients.<br>Zero shortcuts.",
    body: "No fillers, no fragrance oils standing in for the real thing. Just what's named on the jar — and what actually does the work.",
    leafEmojis: [
      "🌿",
      "🍃"
    ]
  },
  reels: {
    eyebrow: "Behind the Glow",
    headingHtml: "Straight from the reels.",
    body: "Real routines, real results, filmed exactly as they happened on @gettheglow_girl."
  },
  reviews: {
    eyebrow: "Real Glow Stories",
    headingHtml: "Not paid. Not staged.<br>Just DMs we screenshot."
  },
  feed: {
    eyebrow: "The Full Feed",
    headingHtml: "Come say hi on Instagram.",
    body: "Every post below is real and links straight through — tips, transformations and the occasional bad hair day.",
    ctaLabel: "See the full profile →"
  },
  ctaBand: {
    eyebrow: "Join the Ritual",
    headingHtml: "Be first to know<br>when a new batch drops.",
    body: "Small batches sell out fast — we make what we can mix by hand, not more. Leave your email and we'll let you know before it's gone.",
    emailPlaceholder: "you@email.com",
    submitLabel: "Notify me",
    note: "No spam — just glow drops and restock news. Unsubscribe anytime.",
    successText: "You're on the list 🌿 — see you at the next drop."
  },
  footer: {
    bio: "Handmade organic hair masks from Coimbatore. Vegan, cruelty-free, and mixed one jar at a time.",
    exploreHeading: "Explore",
    exploreLinks: [
      {
        label: "Our story",
        href: "#story"
      },
      {
        label: "Shop",
        href: "#shop"
      },
      {
        label: "Ingredients",
        href: "#ingredients"
      },
      {
        label: "Reviews",
        href: "#reviews"
      }
    ],
    connectHeading: "Connect",
    instagramLabel: "Instagram",
    latestPostsLabel: "Latest posts",
    waitlistLabel: "Join the waitlist",
    copyrightSuffix: "Get The Glow Girl. Handmade in Coimbatore.",
    tagline: "Built with real love (and real Instagram data) 🌿"
  }
};
