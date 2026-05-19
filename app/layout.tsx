import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ardev — M Rifki Almunawar",
  description:
    "Full Stack Developer dari Garut. Passionate di Next.js, Laravel, dan TypeScript.",
  openGraph: {
    title: "ardev — M Rifki Almunawar",
    description: "Full Stack Developer · Institut Teknologi Garut",
    url: "https://ardev.vercel.app",
    siteName: "ardev",
    images: [
      {
        url: "https://avatars.githubusercontent.com/u/106460439?v=4",
        width: 400,
        height: 400,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="bg-[#0a0a0a] text-white antialiased">{children}</body>
    </html>
  );
}
