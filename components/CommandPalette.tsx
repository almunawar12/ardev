"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/data/projects";

type Item = {
  id: string;
  label: string;
  hint: string;
  run: () => void;
};

const EMAIL = "rifkialmunawar34@gmail.com";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  const items = useMemo<Item[]>(() => {
    const sectionItems: Item[] = [
      { id: "hero", label: "goto hero", hint: "#hero", run: () => scrollTo("hero") },
      { id: "about", label: "goto about", hint: "#about", run: () => scrollTo("about") },
      { id: "projects", label: "goto projects", hint: "#projects", run: () => scrollTo("projects") },
      { id: "contact", label: "goto contact", hint: "#contact", run: () => scrollTo("contact") },
    ];

    const projectItems: Item[] = projects.map((p) => ({
      id: `project-${p.slug}`,
      label: `open ${p.name}`,
      hint: p.liveUrl ? "live" : "github",
      run: () => window.open(p.liveUrl ?? p.githubUrl, "_blank", "noopener,noreferrer"),
    }));

    const utilityItems: Item[] = [
      {
        id: "copy-email",
        label: "copy email",
        hint: EMAIL,
        run: () => navigator.clipboard.writeText(EMAIL),
      },
    ];

    return [...sectionItems, ...projectItems, ...utilityItems];
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  function activate(item: Item) {
    item.run();
    close();
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }
      if (!open) return;
      if (e.key === "Escape") {
        close();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = filtered[activeIndex];
        if (item) activate(item);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIndex]);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-ink/80 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
      onClick={close}
    >
      <div
        className="w-full max-w-lg bg-panel border border-line font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="text-lime text-sm">&gt;</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="type a command..."
            className="flex-1 bg-transparent outline-none text-sm text-paper placeholder:text-muted"
          />
          <span className="text-[10px] text-muted border border-line px-1.5 py-0.5">esc</span>
        </div>

        <div className="max-h-80 overflow-y-auto">
          {filtered.length === 0 && (
            <p className="px-4 py-6 text-xs text-muted">no matches.</p>
          )}
          {filtered.map((item, i) => (
            <button
              key={item.id}
              onClick={() => activate(item)}
              onMouseEnter={() => setActiveIndex(i)}
              className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-sm border-l-2 transition-colors ${
                i === activeIndex
                  ? "border-lime bg-lime/10 text-lime"
                  : "border-transparent text-slate-300 hover:bg-white/[0.03]"
              }`}
            >
              <span>{item.label}</span>
              <span className="text-[11px] text-muted truncate max-w-[45%]">{item.hint}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
