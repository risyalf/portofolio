import React from 'react';
import { projects, type Project } from '@/data/portfolioData';

const ProjectCard = ({ project }: { project: Project }) => {
  const coverImage = project.images?.[0];
  const displayYear = project.timeline?.split('-').pop()?.trim() || '2025';

  return (
    <a
      href={`/projects/${project.slug}/`}
      className="group block rounded-2xl bg-[hsl(var(--bg-elevated))] border border-[hsl(var(--border))] p-4 sm:p-5 transition-all duration-200 hover:border-[hsl(var(--border-strong))] hover:-translate-y-0.5"
      role="listitem"
    >
      {/* Preview Frame */}
      <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[hsl(var(--bg-hover))] border border-[hsl(var(--border))] mb-5">
        {coverImage ? (
          <img
            src={coverImage}
            alt={project.title}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : null}
      </div>

      {/* Details */}
      <div className="px-1 space-y-2.5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display font-bold text-lg sm:text-xl text-[hsl(var(--fg))] tracking-tight group-hover:opacity-80 transition-opacity truncate">
            {project.title.split('—')[0].trim()}
          </h3>
          <span className="text-xs font-medium text-[hsl(var(--fg-muted))] shrink-0">
            {displayYear}
          </span>
        </div>

        <p className="text-sm text-[hsl(var(--fg-muted))] leading-relaxed line-clamp-2">
          {project.summary}
        </p>

        {/* Minimal Tag Pills */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[hsl(var(--bg-hover))] border border-[hsl(var(--border))] text-[hsl(var(--fg-muted))]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
};

const PortfolioFeed = () => {
  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-t border-[hsl(var(--border))]"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Works Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
          <div className="space-y-1.5">
            <h2
              id="projects-heading"
              className="font-display font-bold text-2xl sm:text-[32px] text-[hsl(var(--fg))] tracking-tight"
            >
              Selected work
            </h2>
            <p className="text-sm sm:text-[15px] text-[hsl(var(--fg-muted))]">
              A selection of enterprise systems, e-commerce platforms, and web applications.
            </p>
          </div>
          <span className="text-sm text-[hsl(var(--fg-muted))] shrink-0">
            {projects.length} projects
          </span>
        </div>

        {/* 2-Column Clean Card Grid */}
        <div className="grid md:grid-cols-2 gap-6" role="list">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioFeed;
