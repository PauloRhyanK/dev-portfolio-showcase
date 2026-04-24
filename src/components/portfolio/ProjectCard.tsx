import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/projects";

type Props = { project: Project };

const ProjectCard = ({ project }: Props) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40"
    >
      {/* Cover */}
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <img
          src={project.image}
          alt={`Capa do projeto ${project.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent"
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-xl font-bold uppercase tracking-tight text-foreground md:text-2xl">
          {project.title}
        </h3>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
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

        {/* Footer actions */}
        <div className="mt-auto flex items-center gap-2 pt-4">
          <Button asChild variant="neon" size="sm" className="flex-1">
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              <ExternalLink className="mr-1 h-4 w-4" />
              Testar Projeto
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Repositório no GitHub"
            >
              <Github className="h-4 w-4" />
              <span className="sr-only md:not-sr-only">Repositório</span>
            </a>
          </Button>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;