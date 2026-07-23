import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { PortraitReveal } from "@/components/sections/PortraitReveal";
import { StoryTeaser } from "@/components/sections/StoryTeaser";
import { HomeCTA } from "@/components/sections/HomeCTA";
import { CursorSpotlight } from "@/components/ui/CursorSpotlight";

export default function Home() {
  return (
    <>
      <CursorSpotlight />
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <PortraitReveal />
        <StoryTeaser />
        <HomeCTA />
      </main>
      <Footer />
    </>
  );
}
