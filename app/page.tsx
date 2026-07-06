import { getMotorcycles, getTestimonials, getCompanyStats } from "@/lib/api";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import HowItWorks from "@/components/HowItWorks";
import MotoGrid from "@/components/MotoGrid";
import Requirements from "@/components/Requirements";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Partners from "@/components/Partners";

// Revalidate this page every 60s so new motorcycles/stats from the
// Django/Node API show up without a full redeploy.
export const revalidate = 60;

export default async function HomePage() {
  const [motorcycles, testimonials, stats] = await Promise.all([
    getMotorcycles(),
    getTestimonials(),
    getCompanyStats(),
  ]);

  return (
    <>
      <ScrollReveal />
      <Header />
      <Hero stats={stats} />
      <About stats={stats} />
      <HowItWorks />
      <MotoGrid motorcycles={motorcycles} />
      <Requirements />
      <Testimonials items={testimonials} />
      <Partners />
      <Contact />
      <Footer />
    </>
  );
}
