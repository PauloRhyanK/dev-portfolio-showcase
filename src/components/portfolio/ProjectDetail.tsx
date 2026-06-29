import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Github, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/data/projects";
import { useLang } from "@/i18n/LanguageContext";

type Props = {
  project: Project;
  onClose: () => void;
};

const ProjectDetail = ({ project, onClose }: Props) => {
  const { t } = useLang();
  const item = t.projects.items[project.id];
  const media = project.media ?? [];
  const [slide, setSlide] = useState(0);
  const count = media.length || project.slides;
  const go = (dir: number) =>
    setSlide((s) => (s + dir + count) % count);

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col overflow-hidden rounded-xl border border-primary/40 bg-card shadow-[0_0_40px_-12px_hsl(var(--primary)/0.5)] md:flex-row"
    >
      {/* Media (left ~52%) */}
      <div className="group/media relative flex min-h-[280px] flex-shrink-0 items-center justify-center overflow-hidden bg-secondary md:min-h-[420px] md:w-[55%]">
        {media.length > 0 ? (
          media[slide].type === "video" ? (
            <video
              key={media[slide].src}
              src={media[slide].src}
              muted
              loop
              playsInline
              autoPlay
              controls
              className="h-full w-full object-cover"
            />
          ) : (
            <img
              key={media[slide].src}
              src={media[slide].src}
              alt={`${project.title} — ${slide + 1}`}
              className="h-full w-full object-cover"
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
                backgroundSize: "32px 32px",
              }}
            />
            <span className="relative text-7xl">{project.icon}</span>
          </>
        )}

        <span className="absolute left-4 top-4 z-10 rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-primary backdrop-blur">
          {t.projects.badges[project.badge]}
        </span>

        {media.length > 1 && (
          <>
            <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-3">
              <button
                onClick={() => go(-1)}
                aria-label="Previous"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card/80 text-foreground backdrop-blur transition-colors hover:border-primary/50"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card/80 text-foreground backdrop-blur transition-colors hover:border-primary/50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1">
              {media.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-[5px] rounded-full transition-all ${
                    i === slide ? "w-3.5 bg-primary" : "w-[5px] bg-foreground/40 hover:bg-foreground/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Detail (right) */}
      <div className="flex flex-1 flex-col gap-5 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge
              variant="outline"
              className="mb-3 rounded-md border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-primary"
            >
              {t.projects.typeLabels[project.type]}
            </Badge>
            <h3 className="text-2xl font-bold uppercase tracking-tight text-foreground">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {item.meta}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label={t.projects.close}
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>

        <div>
          <div className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-primary">
            {t.projects.matter}
          </div>
          <div className="flex flex-col gap-2">
            {item.highlights.map((h) => (
              <div key={h} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                <span className="text-sm leading-relaxed text-muted-foreground">
                  {h}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-primary">
            {t.projects.stack}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="rounded-md border-border bg-secondary/60 px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-auto flex gap-2 pt-1">
            {project.liveUrl && (
              <Button asChild variant="neon" size="sm">
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  <ExternalLink className="mr-1 h-4 w-4" />
                  {t.projects.view}
                </a>
              </Button>
            )}
            {project.repoUrl && (
              <Button asChild variant="outline" size="sm">
                <a href={project.repoUrl} target="_blank" rel="noreferrer">
                  <Github className="mr-1 h-4 w-4" />
                  {t.projects.repo}
                </a>
              </Button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
