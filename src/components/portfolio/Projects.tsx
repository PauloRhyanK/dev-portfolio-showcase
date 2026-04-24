import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { mockProjects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { cn } from "@/lib/utils";

const ALL = "Todos";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<string>(ALL);

  const filters = useMemo(() => {
    const tags = new Set<string>();
    mockProjects.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return [ALL, ...Array.from(tags)];
  }, []);

  const filtered = useMemo(() => {
    if (activeFilter === ALL) return mockProjects;
    return mockProjects.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="projetos"
      className="container mx-auto scroll-mt-24 px-6 py-24 md:py-32"
    >
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
            // catálogo
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Projetos selecionados
          </h2>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground md:text-base">
            Sistemas em produção, com foco em escala, observabilidade e impacto
            de negócio.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-10 flex flex-wrap gap-2">
        {filters.map((tag) => {
          const isActive = activeFilter === tag;
          return (
            <button
              key={tag}
              onClick={() => setActiveFilter(tag)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all",
                isActive
                  ? "border-primary bg-primary text-primary-foreground shadow-[0_0_24px_-6px_hsl(var(--primary)/0.7)]"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
              aria-pressed={isActive}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Bento grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-border bg-card/40 py-16 text-center text-sm text-muted-foreground">
          Nenhum projeto com a tag{" "}
          <span className="font-mono text-foreground">{activeFilter}</span>.
        </div>
      )}
    </section>
  );
};

export default Projects;