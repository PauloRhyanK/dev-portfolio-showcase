import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import Stack from "@/components/portfolio/Stack";
import Projects from "@/components/portfolio/Projects";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-[#0B1120] font-sans text-white antialiased">
      <Navbar />
      <Hero />
      <Stack />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
