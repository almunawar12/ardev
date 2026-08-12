"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const roles = [
  "Full Stack Developer",
  "Next.js Enthusiast",
  "Laravel Developer",
  "Tech Enthusiast",
];

const techStack = [
  "TypeScript",
  "Next.js",
  "Laravel",
  "Tailwind CSS",
  "PHP",
  "Prisma",
  "NestJS",
];

function RoleTyper() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <span className="text-paper">
      {displayed}
      <span className="inline-block w-2 h-4 bg-lime ml-0.5 align-middle cursor-blink" />
    </span>
  );
}

const bootLines = [
  { delay: 0, id: "whoami" },
  { delay: 900, id: "role" },
  { delay: 1300, id: "ls" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  const [visible, setVisible] = useState<string[]>([]);

  useEffect(() => {
    const timers = bootLines.map((line) =>
      setTimeout(() => setVisible((v) => [...v, line.id]), line.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-6"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#d7ff3f 1px, transparent 1px), linear-gradient(90deg, #d7ff3f 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-6xl mx-auto w-full relative">
        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-10 items-start">
          {/* Terminal window */}
          <div className="border border-line bg-panel">
            <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-line" />
              <span className="w-2.5 h-2.5 rounded-full bg-line" />
              <span className="w-2.5 h-2.5 rounded-full bg-lime" />
              <span className="ml-3 text-xs text-muted font-mono">rifki@dev:~</span>
            </div>

            <div className="p-6 sm:p-8 font-mono text-sm leading-relaxed min-h-[280px]">
              {visible.includes("whoami") && (
                <div className="mb-4 animate-in anim-fade-up">
                  <p className="text-muted">
                    <span className="text-lime">$</span> whoami
                  </p>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mt-2 text-paper">
                    M Rifki Almunawar
                  </h1>
                </div>
              )}

              {visible.includes("role") && (
                <div className="mb-4 animate-in anim-fade-up">
                  <p className="text-muted">
                    <span className="text-lime">$</span> cat role.txt
                  </p>
                  <p className="mt-2 text-base">
                    <RoleTyper />
                  </p>
                </div>
              )}

              {visible.includes("ls") && (
                <div className="animate-in anim-fade-up">
                  <p className="text-muted">
                    <span className="text-lime">$</span> ls sections/
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                    {["about", "projects", "contact"].map((s) => (
                      <button
                        key={s}
                        onClick={() => scrollTo(s)}
                        className="text-lime hover:underline underline-offset-4 text-left"
                      >
                        {s}/
                      </button>
                    ))}
                  </div>

                  <p className="text-muted mt-6">
                    <span className="text-lime">$</span> cat bio.md
                  </p>
                  <p className="mt-2 text-slate-300 font-sans text-[13px] leading-relaxed max-w-md">
                    Full Stack Developer dari Garut · Mahasiswa Institut Teknologi
                    Garut · Passionate membangun web app nyata dengan Next.js &amp;
                    Laravel.
                  </p>

                  <div className="flex flex-wrap gap-3 mt-6">
                    <a
                      href="#projects"
                      className="bg-lime text-ink px-5 py-2.5 font-mono text-xs font-bold hover:bg-paper transition-colors"
                    >
                      view projects →
                    </a>
                    <a
                      href="#contact"
                      className="border border-line text-slate-300 hover:border-lime hover:text-lime px-5 py-2.5 font-mono text-xs transition-colors"
                    >
                      contact me
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-line text-muted px-2.5 py-1 text-[11px] font-mono hover:border-lime hover:text-lime transition-colors cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Avatar */}
          <div className="hidden md:block">
            <div className="relative border border-line bg-panel p-3">
              <div className="relative w-full aspect-square border border-line overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                <Image
                  src="https://avatars.githubusercontent.com/u/106460439?v=4"
                  alt="M Rifki Almunawar"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex items-center justify-between mt-3 font-mono text-[11px] text-muted px-1">
                <span>status: open to work</span>
                <span className="text-lime">64+ repos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
