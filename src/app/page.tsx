import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import AboutSection from "@/components/home/AboutSection";
import StructureSection from "@/components/home/StructureSection";
import StatsSection from "@/components/home/StatsSection";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <AboutSection />
      <StructureSection />
      <StatsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
