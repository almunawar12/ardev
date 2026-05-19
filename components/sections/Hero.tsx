"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const techStack = [
  "TypeScript",
  "Next.js",
  "Laravel",
  "Tailwind CSS",
  "PHP",
  "Prisma",
  "NestJS",
];

const roles = [
  "Full Stack Developer",
  "Next.js Enthusiast",
  "Laravel Developer",
  "Tech Enthusiast",
];

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <span className="font-mono text-sm text-slate-500 inline-flex items-center gap-1">
      // <span className="text-indigo-400">{displayed}</span>
      <span className="inline-block w-0.5 h-4 bg-indigo-400 animate-pulse" />
    </span>
  );
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 px-6 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-violet-600/8 blur-[100px] pointer-events-none" />

      {/* Grid lines subtle */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
          {/* Text content */}
          <div className="flex-1 text-center md:text-left">
            {/* Available badge */}
            <div
              className={`inline-flex items-center gap-2 mb-6 transition-all duration-700 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-xs font-mono">
                Available for work
              </span>
            </div>

            {/* Typing role */}
            <div
              className={`mb-3 transition-all duration-700 delay-100 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <TypingText />
            </div>

            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 transition-all duration-700 delay-200 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              M Rifki
              <br />
              <span className="text-shimmer">Almunawar</span>
            </h1>

            <p
              className={`text-slate-400 text-base leading-relaxed max-w-lg mx-auto md:mx-0 mb-8 transition-all duration-700 delay-300 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Full Stack Developer dari Garut · Mahasiswa Institut Teknologi
              Garut · Passionate membangun web app nyata dengan Next.js &amp;
              Laravel.
            </p>

            <div
              className={`flex flex-wrap gap-3 justify-center md:justify-start transition-all duration-700 delay-400 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <a
                href="#projects"
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-lg font-semibold text-sm transition-all hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 active:translate-y-0"
              >
                Lihat Project →
              </a>
              <a
                href="#contact"
                className="border border-[#1e293b] hover:border-indigo-500/50 text-slate-400 hover:text-white px-6 py-3 rounded-lg text-sm transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                Hubungi Saya
              </a>
            </div>

            {/* Tech pills with stagger */}
            <div
              className={`flex flex-wrap gap-2 mt-10 justify-center md:justify-start transition-all duration-700 delay-500 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              {techStack.map((tech, i) => (
                <span
                  key={tech}
                  className="bg-[#0f172a] border border-[#1e293b] text-slate-400 px-3 py-1 rounded-full text-xs font-mono hover:border-indigo-500/50 hover:text-indigo-400 hover:bg-indigo-950/30 transition-all cursor-default"
                  style={{
                    transitionDelay: mounted ? `${500 + i * 60}ms` : "0ms",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Avatar */}
          <div
            className={`flex-shrink-0 transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            <div className="relative anim-float">
              <div className="absolute inset-0 rounded-full bg-indigo-600/20 blur-xl scale-110 anim-glow-pulse" />
              <div className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full border-2 border-indigo-500/50 overflow-hidden">
                <Image
                  src="https://avatars.githubusercontent.com/u/106460439?v=4"
                  alt="M Rifki Almunawar"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white text-xs font-mono px-3 py-1 rounded-full border-2 border-[#0a0a0a] hover:bg-indigo-500 transition-colors cursor-default">
                64+ repos
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600 transition-all duration-1000 delay-700 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-xs font-mono">scroll</span>
          <svg
            className="w-4 h-4 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
