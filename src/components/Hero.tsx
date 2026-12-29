import React from 'react';
import { Download, Github, Linkedin } from 'lucide-react';
import { heroData } from '@/data/heroData';

const Hero: React.FC = () => {
  return (
    <section className="pt-20 pb-16 sm:pt-28 sm:pb-24" aria-label="Introduction">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-4xl space-y-7">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[hsl(var(--bg-elevated))] border border-[hsl(var(--border))] text-xs font-medium text-[hsl(var(--fg-muted))]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(var(--accent-emerald))] opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(var(--accent-emerald))]"></span>
            </span>
            <span className="text-[hsl(var(--accent-emerald))] font-medium">Open to engineering roles</span>
          </div>

          {/* Main Display Headline */}
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-[64px] text-[hsl(var(--fg))] tracking-[-0.035em] leading-[1.08]">
            Building resilient and
            <br />
            scalable backend systems.
          </h1>

          {/* Concise Bio */}
          <p className="text-base sm:text-lg text-[hsl(var(--fg-muted))] max-w-[620px] leading-[1.7]">
            Hi, I’m {heroData.name} — a Full-Stack Developer &amp; Laravel specialist with 4+ years of experience designing WMS, ERP integrations, high-throughput APIs, and modern web applications.
          </p>

          {/* Actions */}
          <div className="space-y-4 pt-1">
            <div className="flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                View work
              </a>
              <a href="#contact" className="btn-secondary">
                Contact me
              </a>
              <a
                href={heroData.contact.resume}
                download="RISYAL_FEBRIANTO_RESUME.pdf"
                className="btn-secondary gap-2"
                aria-label="Download Resume"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm text-[hsl(var(--fg-muted))]">
              <a
                href={heroData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[hsl(var(--fg))] transition-colors"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={heroData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[hsl(var(--fg))] transition-colors"
                aria-label="GitHub profile"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
