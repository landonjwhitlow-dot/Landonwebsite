"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const lines = [
  "initializing neural core",
  "loading model weights",
  "compiling components",
  "establishing secure link",
];

export default function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const [line, setLine] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + Math.random() * 14 + 4);
        if (next >= 100) clearInterval(t);
        return next;
      });
    }, 130);
    const l = setInterval(() => setLine((i) => (i + 1) % lines.length), 480);
    const finish = setTimeout(() => setDone(true), 1900);
    return () => {
      clearInterval(t);
      clearInterval(l);
      clearTimeout(finish);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-void"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative mb-8 h-20 w-20"
          >
            <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-transparent border-t-signal border-r-violet" />
            <div className="absolute inset-2 animate-pulse-glow rounded-full bg-gradient-to-br from-signal/30 to-violet/30 blur-md" />
            <div className="absolute inset-0 grid place-items-center font-display text-2xl font-bold text-gradient">
              L
            </div>
          </motion.div>

          <div className="w-56">
            <div className="mb-3 h-[3px] w-full overflow-hidden rounded-full bg-line">
              <motion.div
                className="h-full bg-gradient-to-r from-signal via-violet to-magenta"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-muted">
              <span className="animate-pulse">{lines[line]}…</span>
              <span className="text-signal">{Math.floor(progress)}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
