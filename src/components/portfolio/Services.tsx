import { Code2, Handshake, RefreshCw, Headset } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

const icons = [Code2, Handshake, RefreshCw, Headset];

const Services = () => {
  const { t } = useLang();
  const services = t.stack.services.map((s, i) => ({ ...s, Icon: icons[i] }));

  return (
    <section
      id="servicos"
      className="border-t border-border bg-card/30 scroll-mt-24 py-24 md:py-32"
    >
      <div className="container mx-auto px-6">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
            // {t.stack.label}
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {t.stack.title}
          </h2>
          <p className="mt-3 text-sm text-muted-foreground md:text-base">
            {t.stack.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {services.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-foreground">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
