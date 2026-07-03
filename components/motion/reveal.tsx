"use client";

import {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import { cn } from "@/lib/utils";
import styles from "./reveal.module.css";

type MotionStyle = CSSProperties & {
  "--motion-delay"?: string;
  "--motion-distance"?: string;
  "--stagger"?: string;
};

function useReveal() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      node.dataset.revealed = "true";
      return;
    }

    node.dataset.motionReady = "true";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.revealed = "true";
        observer.unobserve(node);
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -72px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return ref;
}

export function Reveal({
  children,
  className,
  delay = 0,
  distance = 16,
  variant = "up",
  as: Tag = "div",
}: {
  children?: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  variant?: "up" | "fade" | "line";
  as?: ElementType;
}) {
  const ref = useReveal();
  const style: MotionStyle = {
    "--motion-delay": `${delay}ms`,
    "--motion-distance": `${distance}px`,
  };

  return (
    <Tag
      ref={ref}
      className={cn(styles.reveal, className)}
      data-variant={variant}
      style={style}
    >
      {children}
    </Tag>
  );
}

export function StaggerGroup({
  children,
  className,
  delay = 0,
  stagger = 70,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: ElementType;
}) {
  const ref = useReveal();
  const style: MotionStyle = {
    "--motion-delay": `${delay}ms`,
    "--stagger": `${stagger}ms`,
  };

  return (
    <Tag ref={ref} className={cn(styles.stagger, className)} style={style}>
      {children}
    </Tag>
  );
}
