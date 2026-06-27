import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

const Hero = () => {
  const { t } = useLang();
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-[120px] md:px-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 70% 50%, rgba(45,107,228,0.10) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1100px] items-center gap-20 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="mb-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.10em] text-[var(--sky)]">
            <span className="block h-px w-5 bg-[var(--signal)]" />
            {t.hero.badge}
          </div>

          <h1 className="text-[38px] font-bold leading-[1.05] tracking-[-0.04em] text-white md:text-[56px]">
            Paulo{" "}
            <span className="text-[var(--signal)]">Kuster</span>
          </h1>

          <p className="mb-6 mt-2 text-[20px] font-light tracking-[-0.01em] text-white/45">
            {t.hero.role}
          </p>

          <p className="mb-9 max-w-[460px] text-[15px] leading-[1.7] text-white/60">
            {t.hero.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--signal)] px-6 py-3 text-[14px] font-semibold text-white transition-all hover:-translate-y-px hover:bg-[#2560d0]"
            >
              <Mail className="h-[14px] w-[14px]" />
              {t.hero.talk}
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-[14px] font-medium text-white/70 transition-all hover:-translate-y-px hover:border-white/40 hover:text-white"
            >
              {t.hero.work}
            </a>
            <a
              href="https://linkedin.com/in/paulorkuster"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-[14px] font-medium text-white/70 transition-all hover:-translate-y-px hover:border-white/40 hover:text-white"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="hidden lg:block"
        >
          <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.04]">
            <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-[18px] py-[14px]">
              <div className="h-[10px] w-[10px] rounded-full bg-[#FF5F57]" />
              <div className="h-[10px] w-[10px] rounded-full bg-[#FFBD2E]" />
              <div className="h-[10px] w-[10px] rounded-full bg-[#28CA41]" />
              <span className="ml-1 font-mono text-xs text-white/30">
                paulo.kuster.ts
              </span>
            </div>
            <div className="p-5 font-mono text-[13px] leading-[1.8]">
              <span className="text-white/25">const </span>
              <span className="text-[var(--sky)]">engineer</span>
              <span className="text-white/25">{" = {"}</span>
              <br />
              {"  "}
              <span className="text-[var(--sky)]">name</span>
              <span className="text-white/25">: </span>
              <span className="text-[#86EFAC]">"Paulo Kuster"</span>
              <span className="text-white/25">,</span>
              <br />
              {"  "}
              <span className="text-[var(--sky)]">role</span>
              <span className="text-white/25">: </span>
              <span className="text-[#86EFAC]">"Tech Lead & Full Stack"</span>
              <span className="text-white/25">,</span>
              <br />
              {"  "}
              <span className="text-[var(--sky)]">location</span>
              <span className="text-white/25">: </span>
              <span className="text-[#86EFAC]">"ES, Brazil 🇧🇷"</span>
              <span className="text-white/25">,</span>
              <br />
              {"  "}
              <span className="text-[var(--sky)]">languages</span>
              <span className="text-white/25">: </span>
              <span className="text-[#FDE68A]">["PT", "EN", "ES"]</span>
              <span className="text-white/25">,</span>
              <br />
              {"  "}
              <span className="text-[var(--sky)]">stack</span>
              <span className="text-white/25">: </span>
              <span className="text-[#FDE68A]">[</span>
              <br />
              {"    "}
              <span className="text-[#86EFAC]">"TypeScript"</span>
              <span className="text-white/25">,</span>
              <span className="text-[#86EFAC]">"Node.js"</span>
              <span className="text-white/25">,</span>
              <br />
              {"    "}
              <span className="text-[#86EFAC]">"React"</span>
              <span className="text-white/25">,</span>
              <span className="text-[#86EFAC]">"PostgreSQL"</span>
              <span className="text-white/25">,</span>
              <br />
              {"    "}
              <span className="text-[#86EFAC]">"AWS"</span>
              <span className="text-white/25">,</span>
              <span className="text-[#86EFAC]">"Docker"</span>
              <br />
              {"  "}
              <span className="text-[#FDE68A]">]</span>
              <span className="text-white/25">,</span>
              <br />
              {"  "}
              <span className="text-[var(--sky)]">available</span>
              <span className="text-white/25">: </span>
              <span className="text-[#FCA5A5]">true</span>
              <br />
              <span className="text-white/25">{"}"}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
