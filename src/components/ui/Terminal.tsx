"use client";

import { useEffect, useRef, useState } from "react";
import { terminalCommands } from "@/data/content";

type Line = { type: "input" | "output" | "system"; text: string };

const BOOT: Line[] = [
  { type: "system", text: "landon@portfolio:~$ session started" },
  { type: "system", text: "type 'help' to see available commands" },
];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(BOOT);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const next: Line[] = [...lines, { type: "input", text: raw }];

    if (cmd === "") {
      setLines(next);
      return;
    }
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    if (cmd in terminalCommands) {
      terminalCommands[cmd].forEach((l) => next.push({ type: "output", text: l }));
    } else {
      next.push({ type: "output", text: `command not found: ${cmd}` });
      next.push({ type: "output", text: "type 'help' for a list of commands" });
    }
    setLines(next);
    setHistory((h) => [raw, ...h]);
    setHistIdx(-1);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const i = Math.min(histIdx + 1, history.length - 1);
      if (history[i] !== undefined) {
        setHistIdx(i);
        setValue(history[i]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = Math.max(histIdx - 1, -1);
      setHistIdx(i);
      setValue(i === -1 ? "" : history[i]);
    }
  };

  return (
    <div
      className="gradient-border overflow-hidden font-mono text-sm"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-line bg-panel-2/60 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-magenta/80" />
        <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
        <span className="h-3 w-3 rounded-full bg-green-400/80" />
        <span className="ml-3 text-xs text-muted">landon — bash — 80×24</span>
      </div>

      {/* Body */}
      <div ref={bodyRef} className="h-72 overflow-y-auto bg-void/60 p-4 leading-relaxed">
        {lines.map((line, i) => {
          if (line.type === "input") {
            return (
              <div key={i} className="flex gap-2">
                <span className="text-signal">$</span>
                <span className="text-ink">{line.text}</span>
              </div>
            );
          }
          if (line.type === "system") {
            return (
              <div key={i} className="text-muted">
                {line.text}
              </div>
            );
          }
          return (
            <div key={i} className="whitespace-pre text-violet">
              {line.text}
            </div>
          );
        })}

        {/* Live input line */}
        <div className="flex gap-2">
          <span className="text-signal">$</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal input"
            className="flex-1 bg-transparent text-ink caret-signal outline-none"
            placeholder="try: whoami"
          />
        </div>
      </div>
    </div>
  );
}
