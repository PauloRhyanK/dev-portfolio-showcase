import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section
      id="contato"
      className="border-t border-border bg-card/30 py-20 md:py-28"
    >
      <div className="container mx-auto max-w-3xl px-6 text-center">
        <div className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
          // contato
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
          Vamos construir algo escalável.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Aberto a oportunidades de Tech Lead, arquitetura e consultoria em
          sistemas distribuídos.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="neon" size="lg">
            <a href="mailto:hello@example.com">
              <Mail className="mr-2 h-4 w-4" />
              hello@example.com
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="https://github.com" target="_blank" rel="noreferrer">
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <Linkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </a>
          </Button>
        </div>

        <div className="mt-16 border-t border-border pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} · Construído com React, Tailwind &amp;
          Framer Motion.
        </div>
      </div>
    </section>
  );
};

export default Contact;