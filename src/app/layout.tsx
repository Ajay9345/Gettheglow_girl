import type { Metadata } from "next";
import { fraunces, manrope, spaceGrotesk, berkshireSwash } from "@/lib/fonts";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import { PROFILE } from "@/content/profile";
import { CartProvider } from "@/lib/cart-context";
import JsReady from "@/components/ui/JsReady";
import CustomCursor from "@/components/layout/CustomCursor";
import Nav from "@/components/layout/Nav";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import "./globals.css";

const title = "Get The Glow Girl — Handmade Organic Hair Rituals from Coimbatore";
const description =
  "Get The Glow Girl — handmade, vegan, organic hair masks crafted in Coimbatore. Real ingredients, real rituals, real glow.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${SITE_NAME}` },
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/assets/jar.PNG", width: 1200, height: 1200 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/jar.PNG"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/assets/profile/avatar.jpg`,
      email: PROFILE.email,
      sameAs: [PROFILE.profileUrl],
    },
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${spaceGrotesk.variable} ${berkshireSwash.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
        <JsReady />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <CustomCursor />
        <CartProvider>
          <Nav />
          <CartDrawer />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFab />
        </CartProvider>
      </body>
    </html>
  );
}
