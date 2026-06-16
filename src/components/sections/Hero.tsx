"use client";

import { motion } from "framer-motion";
import ParticleField from "@/components/ui/ParticleField";
import RobotMascot from "@/components/ui/RobotMascot";
import Counter from "@/components/ui/Counter";
import { useTypewriter } from "@/lib/useTypewriter";
import { profile, stats } from "@/data/content";

export default function Hero() {
  const phrase = useTypewriter(profile.rotatingPhrases);

  return (
    <section
      id="home"
      className="animated-gradient-bg relative flex min-h-screen items-center overflow-hidden animate-gradient-shift"
    >
      <ParticleField />
      <div className="pointer-events-none absolute left-[15%] top-1/3 h-[36rem] w-[36rem] rounded-full bg-violet/20 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[30rem] w-[30rem] rounded-full bg-signal/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-6 pt-28 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:pt-24 lg:pb-0">
        {/* Left: intro */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="font-mono text-muted">{profile.location}</span>
            <span className="text-line">|</span>
            <span className="font-mono text-signal">available for opportunities</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 2.05 }}
            className="mt-7 font-mono text-sm text-signal"
          >
            {profile.handle}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.1 }}
            className="mt-2 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.name.split(" ")[0]}
            <br />
            <span className="text-gradient">{profile.name.split(" ")[1]}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.25 }}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-lg text-muted sm:text-xl"
          >
            {profile.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {i > 0 && <span className="text-signal">/</span>}
                {r}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2.4 }}
            className="mt-5 flex min-h-[1.75rem] items-center font-mono text-base text-signal sm:text-lg"
          >
            <span className="mr-2 text-muted">{"//"}</span>
            {phrase}
            <span className="ml-1 inline-block h-5 w-[2px] animate-blink bg-signal" />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.5 }}
            className="mt-6 max-w-xl text-muted"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.6 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-signal to-violet px-7 py-3 font-semibold text-void transition-transform hover:scale-105"
            >
              Get in touch
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-full px-7 py-3 font-semibold text-ink transition-colors hover:text-signal"
            >
              View GitHub
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.8 }}
            className="mt-12 grid max-w-lg grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="bg-panel/40 p-4 text-center backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-gradient">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-[11px] text-muted">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: robot mascot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 2.2 }}
          className="order-first lg:order-last"
        >
          <RobotMascot />
          <p className="mt-2 text-center font-mono text-xs text-muted">
            <span className="text-signal">{"> "}</span>
            psst — I&apos;m watching your cursor
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-line p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="h-1.5 w-1.5 rounded-full bg-signal"
          />
        </div>
      </motion.div>
    </section>
  );
}
