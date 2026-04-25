import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { StatsBand } from "@/components/portfolio/StatsBand";
// import { BrandsMarquee } from "@/components/portfolio/BrandsMarquee";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { Skills } from "@/components/portfolio/Skills";
import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <StatsBand />
      {/* <BrandsMarquee /> */}
      <Portfolio />
      <Skills />
      <About />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
