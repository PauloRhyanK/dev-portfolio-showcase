import Hero from "@/components/portfolio/Hero";
import Projects from "@/components/portfolio/Projects";
import Contact from "@/components/portfolio/Contact";

const Index = () => {
  return (
    <main className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Hero />
      <Projects />
      <Contact />
    </main>
  );
};

export default Index;
