"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile, skills } from "@/data/content";

type Msg = { role: "bot" | "user"; text: string };

const suggestions = [
  "What can Landon build?",
  "Tell me about the projects",
  "What are his skills?",
  "How do I contact him?",
];

function answer(input: string): string {
  const q = input.toLowerCase();
  if (/contact|email|reach|hire|linkedin|discord/.test(q))
    return `You can reach ${profile.brand} by email (${profile.email}), or via the links in the Contact section — GitHub, LinkedIn, and Discord are all there.`;
  if (/project|build|made|work|portfolio/.test(q))
    return `Landon builds AI automation, Discord bots, trading tools, and full-stack web apps. A full projects showcase is coming soon — in the meantime, his GitHub has the code: github.com/landonjwhitlow-dot.`;
  if (/skill|tech|language|stack/.test(q))
    return `Core strengths: ${skills.slice(0, 4).map((s) => s.name).join(", ")} — plus cybersecurity and database design. Check the Skills section for proficiency levels.`;
  if (/cyber|security|hack|tryhackme/.test(q))
    return `Landon completed the TryHackMe Pre Security path and works through offensive/defensive labs — enumeration, exploitation, and hardening. See the Certifications section.`;
  if (/ai|machine learning|ml|model/.test(q))
    return `AI is the focus: LLM tooling, automation agents, and ML pipelines. The AI Trading Bot and Chess AI Assistant are good examples.`;
  if (/education|school|college|study|dean/.test(q))
    return `Landon is studying Computer Science and earned a spot on the Dean's List. The Journey timeline has the full path.`;
  if (/hello|hi|hey/.test(q))
    return `Hey! I'm Landon's assistant. Ask me about his projects, skills, or how to get in touch.`;
  return `I'm a lightweight assistant for Landon's portfolio. Try asking about his projects, skills, cybersecurity work, or contact details.`;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: `Hi! I'm ${profile.brand}'s AI assistant. What would you like to know?` },
  ]);
  const [value, setValue] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setValue("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { role: "bot", text: answer(text) }]);
    }, 650);
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2.4, type: "spring" }}
        onClick={() => setOpen((o) => !o)}
        aria-label="Open AI assistant"
        className="glow-violet fixed bottom-6 right-6 z-[9995] grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-signal to-violet text-2xl text-void"
      >
        <motion.span animate={{ rotate: open ? 90 : 0 }}>{open ? "×" : "✦"}</motion.span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="glass fixed bottom-24 right-6 z-[9995] flex h-[28rem] w-[min(22rem,calc(100vw-3rem))] flex-col overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-signal to-violet text-void">
                ✦
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-panel bg-green-400" />
              </span>
              <div>
                <p className="text-sm font-semibold">Landon Assistant</p>
                <p className="font-mono text-[10px] text-green-400">online</p>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                      m.role === "user"
                        ? "bg-gradient-to-br from-signal to-violet text-void"
                        : "bg-white/5 text-ink"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl bg-white/5 px-3 py-3">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-signal"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}
              {msgs.length <= 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-signal hover:text-signal"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="border-t border-line p-3">
              <div className="flex items-center gap-2">
                <input
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send(value)}
                  placeholder="Ask about Landon…"
                  className="flex-1 rounded-full bg-white/5 px-4 py-2 text-sm text-ink outline-none placeholder:text-muted"
                />
                <button
                  onClick={() => send(value)}
                  aria-label="Send message"
                  className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-signal to-violet text-void"
                >
                  ↑
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
