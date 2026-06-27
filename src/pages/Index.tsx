import LanguageSwitcher from "@/components/portfolio/LanguageSwitcher";
import Hero from "@/components/portfolio/Hero";
import Services from "@/components/portfolio/Services";
import Projects from "@/components/portfolio/Projects";
import Contact from "@/components/portfolio/Contact";

const Index = () => {
  return (
    <main className="min-h-screen bg-background font-sans text-foreground antialiased">
      <LanguageSwitcher />
      <Hero />
      <Services />
      <Projects />
      <Contact />
    </main>
  );
};

export default Index;
