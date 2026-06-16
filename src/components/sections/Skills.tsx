"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { skills } from "@/data/content";

function SkillRadar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 110;
  const top6 = skills.slice(0, 6);
  const angle = (i: number) => (Math.PI * 2 * i) / top6.length - Math.PI / 2;
  const point = (i: number, r: number) => ({
    x: cx + Math.cos(angle(i)) * r,
    y: cy + Math.sin(angle(i)) * r,
  });
  const poly = top6
    .map((s, i) => {
      const p = point(i, (s.level / 100) * radius);
      return `${p.x},${p.y}`;
    })
    .join(" ");

  return (
    <div ref={ref} className="grid place-items-center">
      <svg width={size} height={size} className="overflow-visible">
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <polygon
            key={f}
            points={top6.map((_, i) => {
              const p = point(i, radius * f);
              return `${p.x},${p.y}`;
            }).join(" ")}
            fill="none"
            stroke="#1c2340"
            strokeWidth="1"
          />
        ))}
        {top6.map((_, i) => {
          const p = point(i, radius);
          return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#1c2340" strokeWidth="1" />;
        })}
        <motion.polygon
          points={poly}
          fill="rgba(0,229,255,0.15)"
          stroke="#00e5ff"
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transformOrigin: "center" }}
        />
        {top6.map((s, i) => {
          const p = point(i, radius + 22);
          return (
            <text
              key={s.name}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-muted font-mono"
              fontSize="9"
            >
              {s.name.split(" ")[0]}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

function SkillCard({ skill, index }: { skill: (typeof skills)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="glass group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-signal/40"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-ink">{skill.name}</h3>
        <span className="font-mono text-sm text-signal">{skill.level}%</span>
      </div>
      <p className="mt-1 text-xs text-muted">{skill.blurb}</p>
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-signal to-violet"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: index * 0.06 + 0.2, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="// capabilities"
          title="Skills & proficiency"
          subtitle="A toolkit spanning AI, full-stack engineering, security, and data."
        />

        <div className="grid items-center gap-10 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {skills.map((s, i) => (
              <SkillCard key={s.name} skill={s} index={i} />
            ))}
          </div>
          <Reveal className="hidden lg:block">
            <div className="glass rounded-2xl p-6">
              <p className="eyebrow mb-4 text-center">core matrix</p>
              <SkillRadar />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
