import { Mail } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

const Contact = () => {
  const { t } = useLang();

  const contactLinks = [
  {
    label: t.contact.links.email,
    value: "paulorhyank@gmail.com",
    href: "mailto:paulorhyank@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[var(--sky)]">
        <path d="M4 4h16v16H4zm0 0l8 9 8-9" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "paulorkuster",
    href: "https://linkedin.com/in/paulorkuster",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[var(--sky)]">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: t.contact.links.github,
    value: "PauloRhyanK",
    href: "https://github.com/PauloRhyanK",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[var(--sky)]">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
  {
    label: t.contact.links.whatsapp,
    value: "+55 (27) 99728-9536",
    href: "https://wa.me/5527997289536",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[var(--sky)]">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  ];

  return (
    <section id="contact" className="px-6 py-[100px] md:px-12">
      <div className="mx-auto max-w-[1100px]">
        {/* Header full width */}
        <div className="mb-12">
          <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--signal)]">
            {t.contact.label}
          </div>
          <h2 className="mb-4 text-4xl font-bold tracking-[-0.03em] text-white">
            {t.contact.title}
          </h2>
          <p className="max-w-[560px] text-[15px] leading-[1.7] text-white/50">
            {t.contact.sub}
          </p>
        </div>

        <div className="grid items-stretch gap-10 md:grid-cols-2 md:gap-[60px]">
          <div>
            <div className="flex h-full flex-col justify-between gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="flex flex-1 items-center gap-[14px] rounded-[10px] border border-white/[0.08] bg-white/[0.03] px-5 py-4 transition-all hover:border-[rgba(45,107,228,0.4)] hover:bg-[rgba(45,107,228,0.05)]"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[rgba(45,107,228,0.12)]">
                    {link.icon}
                  </div>
                  <div>
                    <div className="text-[11px] text-white/35">{link.label}</div>
                    <div className="text-[14px] font-medium text-white">
                      {link.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[14px]">
            <div>
              <label className="mb-[6px] block text-xs font-medium text-white/45">
                {t.contact.form.name}
              </label>
              <input
                type="text"
                placeholder={t.contact.form.namePlaceholder}
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-[14px] py-3 text-[14px] text-white placeholder:text-white/20 focus:border-[var(--signal)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-[6px] block text-xs font-medium text-white/45">
                {t.contact.form.email}
              </label>
              <input
                type="email"
                placeholder={t.contact.form.emailPlaceholder}
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-[14px] py-3 text-[14px] text-white placeholder:text-white/20 focus:border-[var(--signal)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-[6px] block text-xs font-medium text-white/45">
                {t.contact.form.message}
              </label>
              <textarea
                placeholder={t.contact.form.messagePlaceholder}
                className="h-[120px] w-full resize-y rounded-lg border border-white/10 bg-white/[0.04] px-[14px] py-3 font-[inherit] text-[14px] text-white placeholder:text-white/20 focus:border-[var(--signal)] focus:outline-none"
              />
            </div>
            <a
              href="mailto:paulorhyank@gmail.com"
              className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-[var(--signal)] px-6 py-3 text-[14px] font-semibold text-white transition-all hover:-translate-y-px hover:bg-[#2560d0]"
            >
              <Mail className="h-[14px] w-[14px]" />
              {t.contact.form.send}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
