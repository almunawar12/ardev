import { featuredProjects } from "@/data/projects";
import AnimateIn from "@/components/AnimateIn";

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimateIn animation="fade-up" className="mb-12">
          <p className="text-lime font-mono text-xs mb-2">
            ~/projects/featured.ts
          </p>
          <h2 className="text-3xl font-bold font-mono">Project Unggulan</h2>
          <p className="text-muted text-sm mt-2 font-sans">
            3 project terbaik yang mencerminkan kemampuan full stack
          </p>
        </AnimateIn>

        <div className="flex flex-col gap-6">
          {featuredProjects.map((project, i) => {
            const isEven = i % 2 === 0;

            return (
              <AnimateIn
                key={project.slug}
                animation={isEven ? "slide-right" : "slide-left"}
                delay={i * 100}
              >
                <div className="relative bg-panel border border-line hover:border-lime transition-colors duration-300 group">
                  <div
                    className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-6 items-start p-6 md:p-8`}
                  >
                    <div className="flex-1">
                      {/* Number + badges */}
                      <div className="flex items-center gap-3 mb-3 font-mono">
                        <span className="text-xs text-lime">
                          0{project.featuredOrder ?? i + 1}
                        </span>
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2 py-0.5 border border-line text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-xl font-bold text-paper mb-3 font-mono group-hover:text-lime transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed mb-5 font-sans">
                        {project.longDescription ?? project.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 font-mono">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs px-4 py-2 border border-line text-slate-300 hover:border-lime hover:text-lime transition-colors"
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
                            className="inline-flex items-center gap-2 text-xs px-4 py-2 border border-line text-muted hover:border-lime hover:text-lime transition-colors"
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
                    <div className="hidden md:block flex-shrink-0 w-48 bg-ink border border-line p-4 font-mono text-xs group-hover:border-lime/40 transition-colors">
                      <div className="flex gap-1.5 mb-3">
                        <div className="w-2 h-2 rounded-full bg-line" />
                        <div className="w-2 h-2 rounded-full bg-line" />
                        <div className="w-2 h-2 rounded-full bg-lime" />
                      </div>
                      <div className="text-muted space-y-1">
                        <div>
                          <span className="text-lime">const</span>{" "}
                          <span className="text-slate-300">project</span> = {"{"}
                        </div>
                        <div className="pl-2">
                          <span className="text-slate-300">name</span>:{" "}
                          <span className="text-paper">
                            &quot;{project.name}&quot;
                          </span>
                          ,
                        </div>
                        <div className="pl-2">
                          <span className="text-slate-300">lang</span>:{" "}
                          <span className="text-paper">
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
