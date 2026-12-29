import React from 'react';
import { jobs } from '@/data/experienceData';

const ExperienceSection: React.FC = () => {
  return (
    <div id="experience" className="space-y-6" aria-labelledby="experience-heading">
      <h2
        id="experience-heading"
        className="font-display font-bold text-lg sm:text-xl text-[hsl(var(--fg))] tracking-tight"
      >
        Experience
      </h2>

      <div className="divide-y divide-[hsl(var(--border))] border-t border-b border-[hsl(var(--border))]" role="list">
        {jobs.map((job, index) => (
          <article
            key={index}
            className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4"
            role="listitem"
          >
            <div className="space-y-0.5">
              <h3 className="font-display font-semibold text-base text-[hsl(var(--fg))]">
                {job.title}
              </h3>
              <p className="text-sm text-[hsl(var(--fg-muted))]">
                {job.company}
              </p>
            </div>
            <span className="text-xs sm:text-[13px] text-[hsl(var(--fg-muted))] shrink-0">
              {job.dates}
            </span>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ExperienceSection;
