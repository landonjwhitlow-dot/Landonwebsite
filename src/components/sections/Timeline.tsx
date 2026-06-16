"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { timeline } from "@/data/content";

function TimelineNode({ item, index }: { item: (typeof timeline)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const left = index % 2 === 0;

  return (
    <div ref={ref} className="relative md:grid md:grid-cols-2 md:gap-8">
      <motion.div
        initial={{ opacity: 0, x: left ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`relative ml-12 md:ml-0 ${
          left ? "md:col-start-1 md:text-right" : "md:col-start-2"
        }`}
      >
        <div className="glass rounded-2xl p-6 transition-colors hover:border-signal/40">
          <div className={`flex items-center gap-2 ${left ? "md:justify-end" : ""}`}>
            <span className="rounded-full bg-signal/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-signal">
              {item.tag}
            </span>
            <span className="font-mono text-sm text-muted">{item.year}</span>
          </div>
          <h3 className="mt-3 font-display text-lg font-bold text-ink">{item.title}</h3>
          <p className="text-sm text-violet">{item.org}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
        </div>
      </motion.div>

      {/* dot on the line */}
      <motion.span
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="absolute left-4 top-6 z-10 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full bg-void md:left-1/2"
      >
        <span className="h-3 w-3 rounded-full bg-gradient-to-br from-signal to-violet glow-cyan" />
      </motion.span>
    </div>
  );
}

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="timeline" className="section-pad relative px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="// the path" title="Journey so far" />

        <div ref={ref} className="relative space-y-10">
          {/* vertical line */}
          <motion.span
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute left-4 top-0 h-full w-px origin-top bg-gradient-to-b from-signal via-violet to-magenta md:left-1/2"
          />
          {timeline.map((item, i) => (
            <TimelineNode key={item.title + i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
