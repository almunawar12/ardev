"use client";

import { useInView } from "@/hooks/useInView";
import { moreProjects } from "@/data/projects";
import AnimateIn from "@/components/AnimateIn";

const langColor: Record<string, string> = {
  TypeScript: "text-blue-400 bg-blue-950/50 border-blue-900",
  JavaScript: "text-yellow-400 bg-yellow-950/50 border-yellow-900",
  PHP: "text-purple-400 bg-purple-950/50 border-purple-900",
  CSS: "text-pink-400 bg-pink-950/50 border-pink-900",
};

function ProjectCard({
  project,
  index,
}: {
  project: (typeof moreProjects)[0];
  index: number;
}) {
  const { ref, inView } = useInView(0.1);

  return (
    <a
      ref={ref as React.Ref<HTMLAnchorElement>}
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 hover:border-indigo-500/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-200 group flex flex-col gap-3"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.5s ease ${index * 80}ms, transform 0.5s ease ${index * 80}ms`,
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
          {project.name}
        </h3>
        <svg
          className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 flex-shrink-0 mt-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      </div>

      <p className="text-slate-500 text-xs leading-relaxed flex-1">
        {project.description}
      </p>

      <span
        className={`self-start text-xs px-2 py-0.5 rounded border font-mono ${
          langColor[project.language] ??
          "text-slate-400 bg-slate-900/50 border-slate-800"
        }`}
      >
        {project.language}
      </span>
    </a>
  );
}

export default function MoreProjects() {
  return (
    <div className="px-6 pb-24">
      <div className="max-w-6xl mx-auto">
        <AnimateIn animation="fade-up">
          <p className="text-slate-500 font-mono text-xs mb-6">
            // more projects
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {moreProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}

          {/* View all card */}
          <AnimateIn animation="scale-in" delay={moreProjects.length * 80}>
            <a
              href="https://github.com/almunawar12?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border border-dashed border-[#1e293b] rounded-xl p-5 hover:border-indigo-500/40 hover:bg-indigo-950/10 transition-all duration-200 group flex flex-col items-center justify-center gap-2 min-h-[120px]"
            >
              <svg
                className="w-6 h-6 text-slate-600 group-hover:text-indigo-400 transition-all group-hover:scale-110"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span className="text-slate-500 group-hover:text-indigo-400 text-xs transition-colors text-center">
                View all 64+ repos on GitHub →
              </span>
            </a>
          </AnimateIn>
        </div>
      </div>
    </div>
  );
}
