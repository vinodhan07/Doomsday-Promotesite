import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import FrameHero from "./components/FrameHero";
import OriginSection from "./components/OriginSection";
import CharactersSection from "./components/CharactersSection";
import PowersSection from "./components/PowersSection";
import GallerySection from "./components/GallerySection";
import VillainsSection from "./components/VillainsSection";
import CTASection from "./components/CTASection";
import TrailersSection from "./components/TrailersSection";
import QuoteSection from "./components/QuoteSection";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";

export default function Home() {
  return (
    <main className="grain" style={{ background: "var(--void)" }}>
      <CursorGlow />
      <Loader />
      <Navbar />
      <FrameHero />
      <OriginSection />
      <CharactersSection />
      <PowersSection />
      <GallerySection />
      <VillainsSection />
      <CTASection />
      <TrailersSection />
      <QuoteSection />
      <Footer />
    </main>
  );
}
