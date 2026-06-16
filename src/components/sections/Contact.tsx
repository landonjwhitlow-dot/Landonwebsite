"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/content";

const socials = [
  { label: "GitHub", href: profile.socials.github, icon: "⌥", handle: "landonjwhitlow-dot" },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: "in", handle: "Landon Whitlow" },
  { label: "Email", href: profile.socials.email, icon: "✉", handle: profile.email },
  { label: "Discord", href: profile.socials.discord, icon: "◈", handle: "landon" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Wire to an email service or API route in production.
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-pad relative px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="// say hello"
          title="Let's build something"
          subtitle="Open to internships, collaborations, and interesting problems."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <form onSubmit={submit} className="glass rounded-2xl p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="eyebrow mb-2 block">Name</label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-line bg-white/5 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-signal"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="eyebrow mb-2 block">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-line bg-white/5 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-signal"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="message" className="eyebrow mb-2 block">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-line bg-white/5 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-signal"
                  placeholder="Tell me about your project or opportunity…"
                />
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="mt-6 w-full rounded-full bg-gradient-to-r from-signal to-violet py-3 font-semibold text-void transition-transform hover:scale-[1.02]"
              >
                {sent ? "Message sent ✓" : "Send message"}
              </motion.button>
            </form>
          </Reveal>

          <div className="grid content-start gap-4 lg:col-span-2">
            {socials.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-1 hover:border-signal/40"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-signal/20 to-violet/20 font-mono text-lg text-signal">
                    {s.icon}
                  </span>
                  <div>
                    <p className="font-display font-semibold text-ink">{s.label}</p>
                    <p className="font-mono text-xs text-muted">{s.handle}</p>
                  </div>
                  <span className="ml-auto text-muted transition-transform group-hover:translate-x-1 group-hover:text-signal">
                    →
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
