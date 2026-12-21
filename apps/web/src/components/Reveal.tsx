"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger index — each step adds ~70ms of delay. */
  delay?: number;
  className?: string;
  as?: ElementType;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // If motion is reduced, never hide content — leave it fully visible.
    if (prefersReducedMotion()) return;

    const node = ref.current;
    if (!node) return;

    // Phones scroll in fast flings, where fading content in leaves blank or
    // half-faded screens: there, everything simply stays visible.
    if (window.matchMedia("(max-width: 767px)").matches) return;

    // Content already on screen at load stays as it is: hiding it after the
    // server-rendered page appears would make it flash.
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    // Arm the hidden state only after mount, so SSR / no-JS keeps content shown.
    setArmed(true);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      // Start a little before the element scrolls into view, so a fast scroll
      // on a phone never lands on an empty screen.
      { threshold: 0, rootMargin: "0px 0px 20% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const classes = [
    "reveal",
    armed ? "js-reveal" : "",
    visible ? "is-visible" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      ref={ref}
      className={classes}
      style={armed && delay ? { transitionDelay: `${delay * 70}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
