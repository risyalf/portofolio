import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { heroData } from '@/data/heroData';

const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(heroData.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="pt-8 pb-14 border-t border-[hsl(var(--border))]" role="contentinfo">
      <div className="max-w-6xl mx-auto px-6 space-y-14">
        {/* Contact Card (matches Figma Contact Card) */}
        <div className="rounded-3xl bg-[hsl(var(--bg-elevated))] border border-[hsl(var(--border))] px-7 py-10 sm:px-14 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <h2 className="font-display font-extrabold text-3xl sm:text-[44px] text-[hsl(var(--fg))] tracking-[-0.03em] leading-[1.1]">
              Let’s work together.
            </h2>
            <p className="text-sm sm:text-base text-[hsl(var(--fg-muted))] leading-relaxed">
              Open to backend engineering, Laravel system architecture, and web development collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${heroData.contact.email}`}
              className="btn-primary"
            >
              {heroData.contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-secondary gap-1.5"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[hsl(var(--accent-emerald))]" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <span>Copy email</span>
              )}
            </button>
          </div>
        </div>

        {/* Minimal Footer Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[hsl(var(--fg-muted))]">
          <div>
            &copy; {new Date().getFullYear()} {heroData.name}. Full-Stack &amp; Laravel Engineer.
          </div>

          <div className="flex items-center gap-6">
            <a
              href={heroData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[hsl(var(--fg))] transition-colors"
            >
              GitHub
            </a>
            <a
              href={heroData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[hsl(var(--fg))] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${heroData.contact.email}`}
              className="hover:text-[hsl(var(--fg))] transition-colors"
            >
              Email
            </a>
            <a
              href={heroData.contact.resume}
              download="RISYAL_FEBRIANTO_RESUME.pdf"
              className="hover:text-[hsl(var(--fg))] transition-colors"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
