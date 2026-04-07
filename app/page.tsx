import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MenuSection from "@/components/MenuSection";
import SocialSection from "@/components/SocialSection";
import VisitSection from "@/components/VisitSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <SocialSection />
      <VisitSection />
    </main>
  );
}
