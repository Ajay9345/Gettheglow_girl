import type { Profile } from "./types";

/* WhatsApp number cart checkouts are sent to (country code, no + or spaces) */
export const WHATSAPP_NUMBER = "9952191932"; // +91 99521 91932

/* Brand/profile info — hero portrait+stats, nav & footer Instagram
   links, footer handle, and the two Story-section collage images. */
export const PROFILE: Profile = {
  username: "gettheglow_girl",
  displayName: "Glow",
  bio: '"💖 Healthy skin, luscious locks, happy vibes 💁‍♀️ | Transform your self-care routine with us 🌟" \nVegan | Organic | Natural\n📍 Coimbatore',
  profileUrl: "https://www.instagram.com/gettheglow_girl",
  email: "gettheglowindia@gmail.com",
  profilePicture: "/assets/profile/avatar.jpg",
  city: "Coimbatore",
  followers: 1742,
  postsCount: 39,
  storyImages: ["/assets/feed/04.jpg", "/assets/profile/avatar.jpg"],
};
