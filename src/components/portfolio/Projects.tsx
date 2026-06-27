import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";
import { useLang } from "@/i18n/LanguageContext";

const PAGE_SIZE = 3;

const Projects = () => {
  const { t } = useLang();
  const [page, setPage] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const totalPages = Math.ceil(projects.length / PAGE_SIZE);
  const visible = useMemo(
    () => projects.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE),
    [page],
  );
  const selected = projects.find((p) => p.id === selectedId) ?? null;

  const PageNav = ({ className = "" }: { className?: string }) => (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        onClick={() => setPage((p) => Math.max(0, p - 1))}
        disabled={page === 0}
        aria-label="Previous"
        className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <div className="flex gap-1.5 px-1">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            aria-label={`Page ${i + 1}`}
            className={`h-[6px] rounded-full transition-all ${
              i === page ? "w-5 bg-primary" : "w-[6px] bg-foreground/25 hover:bg-foreground/40"
            }`}
          />
        ))}
      </div>
      <button
        onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
        disabled={page === totalPages - 1}
        aria-label="Next"
        className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );

  return (
    <section
      id="projetos"
      className="container mx-auto scroll-mt-24 px-6 py-24 md:py-32"
    >
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
            // {t.projects.label}
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {t.projects.title}
          </h2>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground md:text-base">
            {t.projects.sub}
          </p>
        </div>
        {totalPages > 1 && <PageNav className="hidden md:flex" />}
      </div>

      {/* Expanded detail on top */}
      <AnimatePresence mode="wait">
        {selected && (
          <div className="mb-5">
            <ProjectDetail
              key={selected.id}
              project={selected}
              onClose={() => setSelectedId(null)}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Carousel — always 3 cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              active={selectedId === project.id}
              onClick={() =>
                setSelectedId((id) => (id === project.id ? null : project.id))
              }
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {totalPages > 1 && <PageNav className="mt-8 justify-center md:hidden" />}
    </section>
  );
};

export default Projects;
