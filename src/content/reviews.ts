import type { Review } from "./types";

/* Reviews section — fully independent testimonials.
   "avatar" and "link" are optional (falls back to a heart icon if
   avatar is missing; card is only clickable if a link is set). */
export const REVIEWS: Review[] = [
  {
    who: "Preethi",
    handle: "@preethi_95",
    text: "Thank you for trusting us and continuing to choose us, @preethi_95",
    date: "Oct 28, 2025",
    avatar: "/assets/feed/06.jpg",
  },
  {
    who: "Eswari Ganesh",
    handle: "@eswari.ganesh.9",
    text: "Thank you so much for your wonderful review! We're truly grateful for your kind words and thrilled to be a part of your hair care journey. It's been a joy supporting you, and we're excited to see your routine grow stronger and healthier each day. Here's to more good hair days ahead! 💇‍♀️",
    date: "Jul 14, 2025",
    avatar: "/assets/feed/10.jpg",
  },
  {
    who: "Verified Customer",
    handle: "UGC Creator",
    text: "Lately I've been focusing on real scalp nourishment and this homegrown hair mask has made such a difference. It's a mix of avocado, amla, tulsi, hibiscus, fenugreek and jojoba oil all packed with antioxidants, vitamins & minerals that help soothe dryness, strengthen roots and support healthy hair growth. My scalp feels cleaner, my strands feel softer & the shine is finally coming back.",
    date: "Nov 20, 2025",
    avatar: "/assets/feed/03.jpg",
  },
];
