"use client";

import { useInView } from "@/hooks/useInView";

type AnimationType = "fade-up" | "fade-in" | "slide-right" | "slide-left" | "scale-in";

interface AnimateInProps {
  children: React.ReactNode;
  animation?: AnimationType;
  delay?: number;
  className?: string;
  threshold?: number;
}

export default function AnimateIn({
  children,
  animation = "fade-up",
  delay = 0,
  className = "",
  threshold = 0.15,
}: AnimateInProps) {
  const { ref, inView } = useInView(threshold);

  return (
    <div
      ref={ref}
      className={`${className} ${inView ? `animate-in anim-${animation}` : "opacity-0"}`}
      style={inView && delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
