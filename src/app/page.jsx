import Hero from "@/components/home/Hero";
import BrandIntroduction from "@/components/home/BrandIntroduction";
import CircularImageReveal from "@/components/home/CircularImageReveal";
import ServicesGrid from "@/components/home/ServicesGrid";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import BrandStatement from "@/components/home/BrandStatement";
import MarqueeText from "@/components/common/MarqueeText";
import BeyondInterface from "@/components/home/BeyondInterfaceSection"
import Contact from "@/components/home/Contact"
export default function Home() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      
      <BeyondInterface/>
      <CircularImageReveal />
      <BrandIntroduction  />
      <Contact/>
      <ProcessTimeline />
      <BrandStatement />
    </>
  );
}
