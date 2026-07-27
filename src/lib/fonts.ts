import { Fraunces, Manrope, Space_Grotesk, Berkshire_Swash } from "next/font/google";

/* Self-hosted, subset at build time by next/font — replaces the old
   hand-rolled assets/fonts/fonts.css. Weights match what the design
   system actually uses (see globals.css). */

export const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-fraunces",
  display: "swap",
});

export const manrope = Manrope({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-manrope",
  display: "swap",
});

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-space-grotesk",
  display: "swap",
});

export const berkshireSwash = Berkshire_Swash({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-berkshire-swash",
  display: "swap",
});
