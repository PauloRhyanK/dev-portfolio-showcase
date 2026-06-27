import { useLang } from "@/i18n/LanguageContext";

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="flex flex-col items-center gap-4 border-t border-white/[0.06] px-6 py-8 text-center md:flex-row md:justify-between md:px-12 md:text-left">
      <div className="text-[15px] font-bold tracking-tight">
        Kuster<span className="text-[var(--signal)]">Tech</span>
      </div>
      <div className="text-xs text-white/25">
        © {new Date().getFullYear()} {t.footer.rights}
      </div>
      <div className="flex gap-5">
        <a
          href="https://github.com/PauloRhyanK"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-white/35 transition-colors hover:text-white"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/paulorkuster"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-white/35 transition-colors hover:text-white"
        >
          LinkedIn
        </a>
        <a
          href="mailto:paulorhyank@gmail.com"
          className="text-xs text-white/35 transition-colors hover:text-white"
        >
          Email
        </a>
      </div>
    </footer>
  );
};

export default Footer;
