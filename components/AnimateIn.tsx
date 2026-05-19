"use client";

import { useInView } from "@/hooks/useInView";

type AnimationType = "fade-up" | "fade-in" | "slide-right" | "slide-left" | "scale-in";

interface AnimateInProps {
  children: React.ReactNode;
  animation?: AnimationType;
  delay?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  threshold?: number;
}

export default function AnimateIn({
  children,
  animation = "fade-up",
  delay = 0,
  className = "",
  as: Tag = "div",
  threshold = 0.15,
}: AnimateInProps) {
  const { ref, inView } = useInView(threshold);

  const animClass = `anim-${animation}`;

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={`${className} ${inView ? `animate-in ${animClass}` : "opacity-0"}`}
      style={inView && delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
