"use client";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Terminal from "@/components/ui/Terminal";
import { techTags, profile } from "@/data/content";

const highlights = [
  { label: "Focus", value: "AI engineering & automation" },
  { label: "Studying", value: "Computer Science" },
  { label: "Honor", value: "Dean's List recipient" },
  { label: "Based in", value: profile.location },
];

export default function About() {
  return (
    <section id="about" className="section-pad relative px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="// who I am"
          title="Curiosity, compiled into systems"
        />

        <div className="grid items-start gap-8 lg:grid-cols-2">
          {/* Left: prose + tags */}
          <Reveal>
            <div className="glass h-full rounded-2xl p-8">
              <p className="text-lg leading-relaxed text-ink">
                I&apos;m Landon — an aspiring AI developer who treats every project as a
                chance to learn how intelligent systems really work. What started with
                Discord bots and game scripting grew into building trading automation,
                AI assistants, and full-stack web applications.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                I&apos;m studying Computer Science, where I earned a place on the Dean&apos;s
                List, and I spend my own time going deeper — training models, designing
                databases, and sharpening my security skills through hands-on labs. My
                goal is to build AI that&apos;s genuinely useful, with the rigor of a serious
                engineer.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {techTags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line bg-white/5 px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-signal hover:text-signal"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {highlights.map((h) => (
                  <div key={h.label} className="rounded-xl border border-line bg-white/[0.03] p-4">
                    <p className="eyebrow">{h.label}</p>
                    <p className="mt-1.5 font-display text-sm font-semibold text-ink">
                      {h.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: interactive terminal */}
          <Reveal delay={0.15}>
            <div>
              <Terminal />
              <p className="mt-3 text-center font-mono text-xs text-muted">
                <span className="text-signal">{"> "}</span>
                this terminal is real — type a command and hit enter
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
