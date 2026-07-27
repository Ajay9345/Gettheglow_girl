import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Difference from "@/components/sections/Difference";
import Story from "@/components/sections/Story";
import Shop from "@/components/sections/Shop";
import Ingredients from "@/components/sections/Ingredients";
import Reels from "@/components/sections/Reels";
import Reviews from "@/components/sections/Reviews";
import Feed from "@/components/sections/Feed";
import CtaBand from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Difference />
      <Story />
      <Shop />
      <Ingredients />
      <Reels />
      <Reviews />
      <Feed />
      <CtaBand />
    </>
  );
}
