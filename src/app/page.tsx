import Arkham from "@/components/Arkham/Arkham";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Hero/Hero";
import Intro from "@/components/Intro/Intro";
import Nav from "@/components/Nav/Nav";
import Path from "@/components/Path/Path";
import StickyFit from "@/components/StickyFit/StickyFit";
import Story from "@/components/Story/Story";
import Work from "@/components/Work/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <Intro />
      <Hero />
      <main>
        <Story />
        <Work />
        <Arkham />
        <Path />
        <Contact />
      </main>
      <Footer />
      <StickyFit />
    </>
  );
}
