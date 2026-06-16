"use client";

import { profile } from "@/data/content";

const marqueeItems = [
  "ARTIFICIAL INTELLIGENCE",
  "MACHINE LEARNING",
  "PYTHON",
  "CYBERSECURITY",
  "AUTOMATION",
  "FULL-STACK",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="flex overflow-hidden border-b border-line py-6">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="mx-8 font-display text-2xl font-bold text-muted/40">
              {item} <span className="text-signal">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-12 sm:flex-row">
        <div className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-signal to-violet text-void">
            L
          </span>
          <span className="text-gradient">Landon Whitlow</span>
        </div>

        <div className="flex gap-6 font-mono text-sm text-muted">
          <a href={profile.socials.github} className="transition-colors hover:text-signal">GitHub</a>
          <a href={profile.socials.linkedin} className="transition-colors hover:text-signal">LinkedIn</a>
          <a href={profile.socials.email} className="transition-colors hover:text-signal">Email</a>
          <a href={profile.socials.discord} className="transition-colors hover:text-signal">Discord</a>
        </div>

        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} — Built with Next.js
        </p>
      </div>
    </footer>
  );
}
