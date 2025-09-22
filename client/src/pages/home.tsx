import { motion } from "framer-motion";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import FeaturesSection from "@/components/features-section";
import DisclaimerSection from "@/components/disclaimer-section";
import DemoSection from "@/components/demo-section";
import ScholarSection from "@/components/scholar-section";
import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <div className="islamic-pattern fixed inset-0 pointer-events-none"></div>
      
      <Header />
      
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <DisclaimerSection />
        <DemoSection />
        <ScholarSection />
        <CTASection />
      </motion.main>
      
      <Footer />
    </div>
  );
}
