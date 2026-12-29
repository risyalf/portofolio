import React from 'react';

const skills = [
  'PHP 8.3',
  'Laravel 11',
  'PostgreSQL',
  'Redis & Queue',
  'REST APIs',
  'TypeScript',
  'React',
  'Docker',
];

const About: React.FC = () => {
  return (
    <div id="about" className="space-y-6" aria-labelledby="about-heading">
      <h2
        id="about-heading"
        className="font-display font-bold text-2xl sm:text-[32px] text-[hsl(var(--fg))] tracking-tight"
      >
        About me
      </h2>

      <p className="text-base text-[hsl(var(--fg-muted))] leading-[1.7] max-w-[460px]">
        I focus on turning complex business workflows into resilient, maintainable backend systems. With 4+ years of experience in Laravel, PHP 8.3, PostgreSQL, and React &amp; TypeScript, I build fast and dependable web software.
      </p>

      {/* 8 Clean Skill Pills */}
      <div className="flex flex-wrap gap-2 pt-1 max-w-[460px]" role="list" aria-label="Core skills">
        {skills.map((skill) => (
          <span
            key={skill}
            role="listitem"
            className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-[hsl(var(--bg-elevated))] border border-[hsl(var(--border))] text-[hsl(var(--fg-muted))] hover:border-[hsl(var(--border-strong))] hover:text-[hsl(var(--fg))] transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default About;
