import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { typeStyles } from "./ProjectCard";
import { useLang } from "@/i18n/LanguageContext";

type Props = {
  project: Project;
  onClose: () => void;
};

const ProjectDetail = ({ project, onClose }: Props) => {
  const { t } = useLang();
  const item = t.projects.items[project.id];

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col overflow-hidden rounded-xl border border-[rgba(45,107,228,0.4)] bg-white/[0.03] md:flex-row"
    >
      {/* Media */}
      <div className="group/media relative flex min-h-[260px] flex-shrink-0 items-center justify-center overflow-hidden bg-[#0B1120] md:min-h-[340px] md:w-[52%]">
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
        <span className="absolute left-3 top-3 rounded border border-[rgba(45,107,228,0.4)] bg-[rgba(45,107,228,0.3)] px-2 py-[3px] text-[9px] font-semibold uppercase tracking-[0.05em] text-[#93C5FD]">
          {t.projects.badges[project.badge]}
        </span>
        <span className="relative text-6xl">{project.icon}</span>

        <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-2 opacity-0 transition-opacity group-hover/media:opacity-100">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white">
            <ChevronLeft className="h-3.5 w-3.5" />
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white">
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1">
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

      {/* Detail */}
      <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span
              className={`mb-2 inline-block rounded border px-[7px] py-[2px] text-[9px] font-semibold uppercase tracking-[0.05em] ${typeStyles[project.type]}`}
            >
              {t.projects.typeLabels[project.type]}
            </span>
            <div className="text-[19px] font-semibold tracking-[-0.02em] text-white">
              {project.title}
            </div>
            <div className="mt-1 text-[12px] text-white/45">{item.meta}</div>
          </div>
          <button
            onClick={onClose}
            aria-label={t.projects.close}
            className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md border border-white/[0.10] text-white/50 transition-colors hover:border-white/30 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-[13px] leading-[1.65] text-white/65">
          {item.description}
        </p>

        <div>
          <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/40">
            {t.projects.matter}
          </div>
          <div className="flex flex-col gap-[7px]">
            {item.highlights.map((h) => (
              <div key={h} className="flex items-start gap-2.5">
                <span className="mt-[6px] h-[6px] w-[6px] flex-shrink-0 rounded-full bg-[var(--signal)]" />
                <span className="text-[12px] leading-[1.5] text-white/65">
                  {h}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/40">
            {t.projects.stack}
          </div>
          <div className="flex flex-wrap gap-[5px]">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-[rgba(91,143,249,0.18)] bg-[rgba(91,143,249,0.10)] px-[9px] py-[3px] text-[11px] font-medium text-[var(--sky)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="flex gap-2 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(45,107,228,0.4)] bg-[rgba(45,107,228,0.15)] px-3.5 py-2 text-[12px] font-medium text-[#93C5FD] transition-colors hover:bg-[rgba(45,107,228,0.25)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {t.projects.view}
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] px-3.5 py-2 text-[12px] font-medium text-white/70 transition-colors hover:border-white/30 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                {t.projects.repo}
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
