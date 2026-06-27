import { useState, useEffect } from "react";
import { useLang } from "@/i18n/LanguageContext";
import { LANGS } from "@/i18n/translations";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = LANGS.find((l) => l.code === lang)!;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 backdrop-blur-xl transition-colors md:px-12 ${
        scrolled ? "border-b border-white/[0.06] bg-[#0B1120]/90" : "bg-transparent"
      }`}
    >
      <a href="#" className="text-[17px] font-bold tracking-tight text-white">
        Kuster<span className="text-[var(--signal)]">Tech</span>
      </a>

      <div className="flex items-center gap-6 md:gap-8">
        <div className="hidden items-center gap-8 md:flex">
          <a href="#stack" className="text-[13px] font-medium text-white/55 transition-colors hover:text-white">
            {t.nav.services}
          </a>
          <a href="#projects" className="text-[13px] font-medium text-white/55 transition-colors hover:text-white">
            {t.nav.projects}
          </a>
        </div>

        {/* Language switcher */}
        <div className="relative">
          <button
            onClick={() => setLangOpen((o) => !o)}
            onBlur={() => setTimeout(() => setLangOpen(false), 120)}
            aria-label="Select language"
            className="flex items-center gap-1.5 rounded-md border border-white/[0.10] bg-white/[0.04] px-2.5 py-1.5 text-[13px] font-medium text-white/70 transition-colors hover:border-white/25 hover:text-white"
          >
            <span>{current.flag}</span>
            <span className="uppercase">{current.code}</span>
            <span className="text-[8px] text-white/40">▼</span>
          </button>

          {langOpen && (
            <div className="absolute right-0 mt-2 w-40 overflow-hidden rounded-lg border border-white/[0.10] bg-[#111827] py-1 shadow-xl">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  onClick={() => {
                    setLang(l.code);
                    setLangOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-[13px] transition-colors hover:bg-white/[0.06] ${
                    l.code === lang ? "text-white" : "text-white/60"
                  }`}
                >
                  <span>{l.flag}</span>
                  <span>{l.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-md bg-[var(--signal)] px-[18px] py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#2560d0] sm:inline-flex"
        >
          {t.nav.cta}
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
