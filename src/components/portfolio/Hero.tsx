import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/i18n/LanguageContext";

const Hero = () => {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-radial)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }}
      />

      <div className="container relative mx-auto px-6 py-24 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {t.hero.badge}
          </div>

          <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Paulo{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Kuster.</span>
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-[6px] w-full rounded bg-primary/30 blur-[2px]"
              />
            </span>
          </h1>

          <p className="mt-5 text-lg font-medium text-foreground/90 md:text-xl">
            {t.hero.role}
          </p>

          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {t.hero.bio}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild variant="neon" size="lg">
              <a href="#projetos">
                {t.hero.projectsCta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contato">
                <Mail className="mr-2 h-4 w-4" />
                {t.nav.cta}
              </a>
            </Button>

            <div className="ml-1 flex items-center gap-1 md:ml-4">
              <a
                href="https://github.com/PauloRhyanK"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/paulorkuster"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Stats / signal row */}
          <div className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-border pt-8">
            {t.hero.stats.map((s) => (
              <div key={s.v}>
                <div className="font-mono text-2xl font-semibold text-foreground md:text-3xl">
                  {s.k}
                </div>
                <div className="mt-1 text-xs text-muted-foreground md:text-sm">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
