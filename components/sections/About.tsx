"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import AnimateIn from "@/components/AnimateIn";

const techStack = [
  { name: "TypeScript", color: "#3178c6" },
  { name: "Next.js", color: "#888" },
  { name: "React", color: "#61dafb" },
  { name: "Laravel", color: "#ff2d20" },
  { name: "PHP", color: "#8892be" },
  { name: "Tailwind CSS", color: "#06b6d4" },
  { name: "Prisma", color: "#5a67d8" },
  { name: "NestJS", color: "#e11d48" },
  { name: "MySQL", color: "#4479a1" },
  { name: "Git", color: "#f05032" },
];

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView(0.3);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    const duration = 1200;
    const steps = 40;
    const step = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, [inView, target]);

  return (
    <span ref={ref as React.Ref<HTMLSpanElement>}>
      {count}{suffix}
    </span>
  );
}

const stats = [
  { value: 64, suffix: "+", label: "Repositories" },
  { value: 2, suffix: "+", label: "Tahun Experience" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimateIn animation="fade-up" className="mb-12">
          <p className="text-lime font-mono text-xs mb-2">~/about.md</p>
          <h2 className="text-3xl font-bold font-mono">Tentang Saya</h2>
        </AnimateIn>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <AnimateIn animation="slide-right">
            <p className="text-slate-300 leading-relaxed mb-4 font-sans">
              Mahasiswa Institut Teknologi Garut yang{" "}
              <span className="text-paper font-medium">passionate</span> di
              bidang web development. Perjalanan belajar dari PHP native hingga
              full stack TypeScript tercermin di 64+ project di GitHub.
            </p>
            <p className="text-slate-300 leading-relaxed mb-4 font-sans">
              Fokus di ekosistem{" "}
              <span className="text-lime font-mono text-sm">Next.js</span> dan{" "}
              <span className="text-lime font-mono text-sm">Laravel</span>. Suka
              membangun solusi nyata — dari sistem CBT madrasah, inventaris, hingga
              marketplace jasa penjahit.
            </p>
            <p className="text-slate-300 leading-relaxed font-sans">
              Saat ini terbuka untuk internship, freelance, dan kolaborasi
              project menarik.
            </p>

            {/* Stats with count-up */}
            <div className="flex gap-10 mt-8 font-mono">
              {stats.map((s) => (
                <div key={s.label} className="group">
                  <div className="text-2xl font-bold text-paper group-hover:text-lime transition-colors">
                    <CountUp target={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-xs text-muted mt-1">{s.label}</div>
                </div>
              ))}
              <div className="group">
                <div className="text-2xl font-bold text-paper group-hover:text-lime transition-colors">
                  ITG
                </div>
                <div className="text-xs text-muted mt-1">Institut Teknologi Garut</div>
              </div>
            </div>
          </AnimateIn>

          {/* Tech stack with stagger */}
          <AnimateIn animation="slide-left">
            <p className="text-muted font-mono text-xs mb-4">
              ~/stack.json
            </p>
            <div className="grid grid-cols-2 gap-2">
              {techStack.map((tech, i) => (
                <div
                  key={tech.name}
                  className="bg-panel border border-line px-4 py-3 flex items-center gap-3 hover:border-lime transition-all duration-200 group cursor-default"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  <span
                    className="w-2 h-2 flex-shrink-0 transition-transform group-hover:scale-125"
                    style={{ background: tech.color }}
                  />
                  <span className="text-slate-300 text-sm font-mono group-hover:text-paper transition-colors">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
