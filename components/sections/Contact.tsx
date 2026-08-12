const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/almunawar12',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/rifkialmunawar17',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-panel border border-line p-10 md:p-16 text-center">
          <p className="text-lime font-mono text-xs mb-4">~/contact.sh</p>
          <h2 className="text-3xl md:text-4xl font-extrabold font-mono mb-4">
            Let&apos;s Build Something
          </h2>
          <p className="text-slate-300 text-sm md:text-base max-w-md mx-auto mb-10 font-sans">
            Punya project, ide, atau ingin kolaborasi? Jangan ragu untuk reach
            out — selalu senang diskusi hal baru.
          </p>

          <a
            href="mailto:rifkialmunawar34@gmail.com"
            className="inline-flex items-center gap-2 bg-lime hover:bg-paper text-ink px-8 py-3.5 font-mono font-bold text-sm transition-colors mb-10"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            rifkialmunawar34@gmail.com
          </a>

          <div className="flex justify-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted hover:text-lime border border-line hover:border-lime px-5 py-2.5 text-sm font-mono transition-colors"
              >
                {s.icon}
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Status bar footer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-muted font-mono border-t border-line pt-4">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-lime inline-block" />
            main · <span className="text-lime">ar</span>dev · M Rifki Almunawar
          </span>
          <span>UTF-8 · Next.js + Tailwind CSS</span>
          <a
            href="https://github.com/almunawar12"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-lime transition-colors"
          >
            github.com/almunawar12
          </a>
        </div>
      </div>
    </section>
  );
}
