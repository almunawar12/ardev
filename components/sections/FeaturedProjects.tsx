import { featuredProjects } from "@/data/projects";
import AnimateIn from "@/components/AnimateIn";

const accentColors = [
  {
    line: "bg-indigo-500",
    text: "text-indigo-400",
    badge: "bg-indigo-950 text-indigo-300 border-indigo-800",
    btn: "border-indigo-800 text-indigo-400 hover:bg-indigo-950 hover:border-indigo-600",
    glow: "rgba(99,102,241,0.06)",
  },
  {
    line: "bg-violet-500",
    text: "text-violet-400",
    badge: "bg-violet-950 text-violet-300 border-violet-800",
    btn: "border-violet-800 text-violet-400 hover:bg-violet-950 hover:border-violet-600",
    glow: "rgba(139,92,246,0.06)",
  },
  {
    line: "bg-cyan-500",
    text: "text-cyan-400",
    badge: "bg-cyan-950 text-cyan-300 border-cyan-800",
    btn: "border-cyan-800 text-cyan-400 hover:bg-cyan-950 hover:border-cyan-600",
    glow: "rgba(6,182,212,0.06)",
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimateIn animation="fade-up" className="mb-12">
          <p className="text-indigo-400 font-mono text-xs mb-2">
            // 02. featured projects
          </p>
          <h2 className="text-3xl font-bold">Project Unggulan</h2>
          <p className="text-slate-500 text-sm mt-2">
            3 project terbaik yang mencerminkan kemampuan full stack
          </p>
        </AnimateIn>

        <div className="flex flex-col gap-6">
          {featuredProjects.map((project, i) => {
            const colors = accentColors[i % accentColors.length];
            const isEven = i % 2 === 0;

            return (
              <AnimateIn
                key={project.slug}
                animation={isEven ? "slide-right" : "slide-left"}
                delay={i * 100}
              >
                <div className="relative bg-[#0f172a] border border-[#1e293b] rounded-xl p-6 md:p-8 hover:border-slate-700 hover:-translate-y-1 transition-all duration-300 group overflow-hidden">
                  {/* Accent line */}
                  <div
                    className={`absolute top-0 ${isEven ? "left-0" : "right-0"} w-1 h-full ${colors.line} rounded-full opacity-70`}
                  />

                  {/* Ambient glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at ${isEven ? "top left" : "top right"}, ${colors.glow} 0%, transparent 60%)`,
                    }}
                  />

                  <div
                    className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-6 items-start relative`}
                  >
                    <div className="flex-1">
                      {/* Number + badges */}
                      <div className="flex items-center gap-3 mb-3">
                        <span className={`font-mono text-xs ${colors.text}`}>
                          0{project.featuredOrder ?? i + 1}
                        </span>
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className={`text-xs px-2 py-0.5 rounded border ${colors.badge}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-5">
                        {project.longDescription ?? project.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 text-xs px-4 py-2 rounded-lg border transition-all hover:-translate-y-0.5 ${colors.btn}`}
                          >
                            <svg
                              className="w-3.5 h-3.5"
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
                            Live Demo →
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs px-4 py-2 rounded-lg border border-slate-800 text-slate-400 hover:bg-slate-900 hover:border-slate-600 transition-all hover:-translate-y-0.5"
                          >
                            <svg
                              className="w-3.5 h-3.5"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                            </svg>
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Decorative code block */}
                    <div className="hidden md:block flex-shrink-0 w-48 bg-[#0a0a0a] border border-[#1e293b] rounded-lg p-4 font-mono text-xs group-hover:border-slate-700 transition-colors">
                      <div className="flex gap-1.5 mb-3">
                        <div className="w-2 h-2 rounded-full bg-red-500/60" />
                        <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                        <div className="w-2 h-2 rounded-full bg-green-500/60" />
                      </div>
                      <div className="text-slate-600 space-y-1">
                        <div>
                          <span className="text-violet-400">const</span>{" "}
                          <span className="text-blue-400">project</span> = {"{"}
                        </div>
                        <div className="pl-2">
                          <span className="text-green-400">name</span>:{" "}
                          <span className="text-amber-300">
                            &quot;{project.name}&quot;
                          </span>
                          ,
                        </div>
                        <div className="pl-2">
                          <span className="text-green-400">lang</span>:{" "}
                          <span className="text-amber-300">
                            &quot;{project.language}&quot;
                          </span>
                          ,
                        </div>
                        <div>{"}"}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
