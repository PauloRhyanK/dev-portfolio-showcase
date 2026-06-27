import type { Project, ProjectType } from "@/data/projects";
import { useLang } from "@/i18n/LanguageContext";

type Props = {
  project: Project;
  active: boolean;
  onClick: () => void;
};

const typeStyles: Record<ProjectType, string> = {
  ai: "bg-[rgba(127,119,221,0.18)] text-[#C4BBFF] border-[rgba(127,119,221,0.3)]",
  system:
    "bg-[rgba(91,143,249,0.18)] text-[#93C5FD] border-[rgba(91,143,249,0.3)]",
  category:
    "bg-[rgba(186,117,23,0.18)] text-[#FCD9A0] border-[rgba(186,117,23,0.35)]",
  web: "bg-[rgba(29,158,117,0.18)] text-[#86EFAC] border-[rgba(29,158,117,0.3)]",
};

const ProjectCard = ({ project, active, onClick }: Props) => {
  const { t } = useLang();
  const item = t.projects.items[project.id];

  return (
    <article
      onClick={onClick}
      className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-white/[0.03] transition-all hover:-translate-y-0.5 ${
        active
          ? "border-[var(--signal)] ring-1 ring-[rgba(45,107,228,0.4)]"
          : "border-white/[0.08] hover:border-[rgba(45,107,228,0.4)]"
      }`}
    >
      {/* Media */}
      <div className="relative flex h-[150px] flex-shrink-0 items-center justify-center overflow-hidden bg-[#0B1120]">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 70% at 50% 40%, rgba(45,107,228,0.16) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <span className="absolute left-2.5 top-2.5 rounded border border-[rgba(45,107,228,0.4)] bg-[rgba(45,107,228,0.3)] px-2 py-[3px] text-[9px] font-semibold uppercase tracking-[0.05em] text-[#93C5FD]">
          {t.projects.badges[project.badge]}
        </span>
        <span className="relative text-5xl transition-transform duration-500 group-hover:scale-110">
          {project.icon}
        </span>
        <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1">
          {Array.from({ length: project.slides }).map((_, i) => (
            <span
              key={i}
              className={`h-[5px] rounded-full transition-all ${
                i === 0 ? "w-3.5 bg-[#2D6BE4]" : "w-[5px] bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-1 flex-col gap-[7px] p-4">
        <span
          className={`w-fit rounded border px-[7px] py-[2px] text-[9px] font-semibold uppercase tracking-[0.05em] ${typeStyles[project.type]}`}
        >
          {t.projects.typeLabels[project.type]}
        </span>
        <h3 className="text-[15px] font-semibold text-white">
          {project.title}
        </h3>
        <p className="text-[12px] leading-[1.5] text-white/45">
          {item.subtitle}
        </p>
      </div>
    </article>
  );
};

export { typeStyles };
export default ProjectCard;
