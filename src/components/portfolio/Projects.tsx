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

  const goTo = (p: number) => {
    setPage(p);
  };

  return (
    <section
      id="projects"
      className="container mx-auto max-w-[1100px] scroll-mt-24 px-6 py-24 md:px-12 md:py-[100px]"
    >
      <div className="mb-8 flex items-end justify-between">
        <div>
          <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--signal)]">
            {t.projects.label}
          </div>
          <h2 className="mb-2 text-3xl font-bold tracking-[-0.03em] text-white md:text-4xl">
            {t.projects.title}
          </h2>
          <p className="max-w-[460px] text-sm leading-[1.6] text-white/50">
            {t.projects.sub}
          </p>
        </div>

        {/* Carousel nav */}
        {totalPages > 1 && (
          <div className="hidden items-center gap-2 sm:flex">
            <button
              onClick={() => goTo(page - 1)}
              disabled={page === 0}
              aria-label="Previous"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.10] text-white/50 transition-colors hover:border-white/30 hover:text-white disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-1.5 px-1">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Page ${i + 1}`}
                  className={`h-[6px] rounded-full transition-all ${
                    i === page
                      ? "w-5 bg-[var(--signal)]"
                      : "w-[6px] bg-white/25 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => goTo(page + 1)}
              disabled={page === totalPages - 1}
              aria-label="Next"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.10] text-white/50 transition-colors hover:border-white/30 hover:text-white disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Expanded detail on top */}
      <AnimatePresence mode="wait">
        {selected && (
          <div className="mb-3.5">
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
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              active={selectedId === project.id}
              onClick={() =>
                setSelectedId((id) =>
                  id === project.id ? null : project.id,
                )
              }
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Mobile page nav */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3 sm:hidden">
          <button
            onClick={() => goTo(page - 1)}
            disabled={page === 0}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.10] text-white/50 disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-1.5">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-[6px] rounded-full transition-all ${
                  i === page
                    ? "w-5 bg-[var(--signal)]"
                    : "w-[6px] bg-white/25"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => goTo(page + 1)}
            disabled={page === totalPages - 1}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.10] text-white/50 disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
};

export default Projects;
