export type Project = {
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  language: string;
  githubUrl: string;
  featured: boolean;
  featuredOrder?: number;
};

export const projects: Project[] = [
  {
    slug: "e-taqrir",
    name: "e-taqrir",
    description: "Aplikasi manajemen taqrir & laporan berbasis web modern.",
    longDescription:
      "Platform digital untuk pengelolaan taqrir (laporan kegiatan) di lingkungan pesantren atau lembaga pendidikan Islam. Dibangun dengan Next.js App Router, TypeScript, dan Tailwind CSS.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    language: "TypeScript",
    githubUrl: "https://github.com/almunawar12/e-taqrir",
    featured: true,
    featuredOrder: 1,
  },
  {
    slug: "madrasah-cbt",
    name: "madrasah-cbt",
    description: "Sistem Computer-Based Test untuk madrasah & lembaga pendidikan.",
    longDescription:
      "Platform ujian online berbasis web yang memungkinkan madrasah mengelola soal, sesi ujian, dan penilaian secara digital. Fitur: manajemen soal, timer ujian, hasil otomatis.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    language: "TypeScript",
    githubUrl: "https://github.com/almunawar12/madrasah-cbt",
    featured: true,
    featuredOrder: 2,
  },
  {
    slug: "inventory-mbg",
    name: "inventory-mbg",
    description: "Sistem manajemen inventaris berbasis Laravel dengan CRUD lengkap.",
    longDescription:
      "Aplikasi web untuk manajemen stok dan inventaris barang. Fitur: CRUD barang, kategori, laporan stok, autentikasi role-based. Dibangun dengan Laravel dan PHP.",
    techStack: ["Laravel", "PHP", "MySQL"],
    language: "PHP",
    githubUrl: "https://github.com/almunawar12/inventory-mbg",
    featured: true,
    featuredOrder: 3,
  },
  {
    slug: "InfoLulus",
    name: "InfoLulus",
    description: "Aplikasi web informasi kelulusan siswa.",
    techStack: ["Next.js", "TypeScript"],
    language: "TypeScript",
    githubUrl: "https://github.com/almunawar12/InfoLulus",
    featured: false,
  },
  {
    slug: "mahasew-project",
    name: "mahasew-project",
    description: "Platform marketplace jasa penjahit online.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    language: "TypeScript",
    githubUrl: "https://github.com/almunawar12/mahasew-project",
    featured: false,
  },
  {
    slug: "desa-digital-laravel",
    name: "desa-digital-laravel",
    description: "Sistem informasi desa digital dengan Inertia.js.",
    techStack: ["Laravel", "TypeScript", "Inertia.js"],
    language: "TypeScript",
    githubUrl: "https://github.com/almunawar12/desa-digital-laravel",
    featured: false,
  },
  {
    slug: "quran-tracker",
    name: "quran-tracker",
    description: "Tracker progress hafalan & bacaan Al-Quran harian.",
    techStack: ["Next.js", "TypeScript"],
    language: "TypeScript",
    githubUrl: "https://github.com/almunawar12/quran-tracker",
    featured: false,
  },
  {
    slug: "laris-app",
    name: "laris-app",
    description: "Aplikasi kasir dan manajemen penjualan untuk UMKM.",
    techStack: ["JavaScript", "Laravel"],
    language: "JavaScript",
    githubUrl: "https://github.com/almunawar12/laris-app",
    featured: false,
  },
  {
    slug: "signflow-app",
    name: "signflow-app",
    description: "Aplikasi manajemen alur tanda tangan digital.",
    techStack: ["PHP", "Laravel"],
    language: "PHP",
    githubUrl: "https://github.com/almunawar12/signflow-app",
    featured: false,
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

export const moreProjects = projects.filter((p) => !p.featured);
