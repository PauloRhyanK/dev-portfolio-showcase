import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/projects";
import { useLang } from "@/i18n/LanguageContext";

type Props = {
  project: Project;
  active: boolean;
  onClick: () => void;
};

const ProjectMedia = ({ project }: { project: Project }) => {
  const { t } = useLang();
  const cover = project.media?.[0];
  const dots = project.media?.length ?? project.slides;
  return (
    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-secondary">
      {cover ? (
        cover.type === "video" ? (
          <video
            src={cover.src}
            muted
            loop
            playsInline
            autoPlay
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <img
            src={cover.src}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: "var(--gradient-radial)" }}
          />
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <span className="relative text-5xl transition-transform duration-500 group-hover:scale-110">
            {project.icon}
          </span>
        </>
      )}
      <span className="absolute left-3 top-3 z-10 rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-primary backdrop-blur">
        {t.projects.badges[project.badge]}
      </span>
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1">
        {Array.from({ length: dots }).map((_, i) => (
          <span
            key={i}
            className={`h-[5px] rounded-full transition-all ${
              i === 0 ? "w-3.5 bg-primary" : "w-[5px] bg-foreground/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const ProjectCard = ({ project, active, onClick }: Props) => {
  const { t } = useLang();
  const item = t.projects.items[project.id];

  return (
    <article
      onClick={onClick}
      className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-1 ${
        active
          ? "border-primary shadow-[0_0_30px_-8px_hsl(var(--primary)/0.6)]"
          : "border-border hover:border-primary/40"
      }`}
    >
      <ProjectMedia project={project} />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <Badge
          variant="outline"
          className="w-fit rounded-md border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-primary"
        >
          {t.projects.typeLabels[project.type]}
        </Badge>
        <h3 className="text-lg font-bold uppercase tracking-tight text-foreground">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {item.subtitle}
        </p>
      </div>
    </article>
  );
};

export { ProjectMedia };
export default ProjectCard;
