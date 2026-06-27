import { useLang } from "@/i18n/LanguageContext";

const icons = ["🤝", "🚀", "📈", "🎯"];

const Stack = () => {
  const { t } = useLang();
  const services = t.stack.services.map((s, i) => ({ ...s, icon: icons[i] }));
  return (
    <section
      id="stack"
      className="border-y border-white/[0.06] bg-white/[0.02] px-6 py-[100px] md:px-12"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-14">
          <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--signal)]">
            {t.stack.label}
          </div>
          <h2 className="mb-4 text-4xl font-bold tracking-[-0.03em] text-white">
            {t.stack.title}
          </h2>
          <p className="max-w-[560px] text-[15px] leading-[1.7] text-white/50">
            {t.stack.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.title}
              className="flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-7 transition-all hover:-translate-y-0.5 hover:border-[rgba(45,107,228,0.4)] hover:bg-[rgba(45,107,228,0.04)]"
            >
              <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-[rgba(45,107,228,0.25)] bg-[rgba(45,107,228,0.15)] text-xl">
                {s.icon}
              </div>
              <div className="text-lg font-bold tracking-[-0.02em] text-white">
                {s.title}
              </div>
              <div className="text-[14px] leading-[1.7] text-white/50">
                {s.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stack;
