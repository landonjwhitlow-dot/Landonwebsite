"use client";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { certifications } from "@/data/content";

const statusStyle: Record<string, string> = {
  Completed: "text-green-400 border-green-400/30 bg-green-400/10",
  "In Progress": "text-signal border-signal/30 bg-signal/10",
  Planned: "text-violet border-violet/30 bg-violet/10",
};

export default function Certifications() {
  return (
    <section id="certs" className="section-pad relative px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="// credentials"
          title="Certifications & training"
          subtitle="Proof of skill — earned, in progress, and on the roadmap."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="glass group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-signal/40">
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-signal/20 to-violet/20 text-xl">
                    🎓
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${statusStyle[c.status]}`}
                  >
                    {c.status}
                  </span>
                </div>
                <h3 className="font-display font-bold text-ink">{c.title}</h3>
                <p className="mt-1 font-mono text-xs text-violet">{c.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{c.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
