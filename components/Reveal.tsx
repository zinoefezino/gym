"use client";

import {
  Children,
  cloneElement,
  useEffect,
  useId,
  useState,
  type CSSProperties,
  type ReactElement,
} from "react";

type RevealProps = {
  children: ReactElement<{
    id?: string;
    className?: string;
    style?: CSSProperties;
  }>;
  /** up: slide and settle. scale: punch in. image: clip reveal, photo settles. */
  variant?: "up" | "scale" | "image";
  /** Stagger delay in ms, for cards in a grid. */
  delay?: number;
};

/**
 * Scroll reveal for cards, images and containers only. Text and
 * headings are never wrapped in this, so copy stays still and readable.
 * It clones its single child (tagging it with an id to observe)
 * instead of adding a wrapper element, so
 * grid and flex layouts are untouched and nothing shifts: only
 * opacity, transform and clip-path animate. Reveals once, then
 * settles so hover states respond without the stagger delay.
 * prefers-reduced-motion and no-JS fallbacks live in globals.css.
 */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
}: RevealProps) {
  const generatedId = useId();
  const child = Children.only(children);
  const id = child.props.id ?? generatedId;
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const frame = requestAnimationFrame(() => {
        setVisible(true);
        setSettled(true);
      });
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [id]);

  useEffect(() => {
    if (!visible || settled) return;
    const timer = window.setTimeout(() => setSettled(true), delay + 800);
    return () => window.clearTimeout(timer);
  }, [visible, settled, delay]);

  return cloneElement(child, {
    id,
    className: [
      child.props.className,
      "reveal",
      `reveal-${variant}`,
      visible ? "is-visible" : "",
      settled ? "reveal-settled" : "",
    ]
      .filter(Boolean)
      .join(" "),
    style: {
      ...child.props.style,
      "--reveal-delay": `${delay}ms`,
    } as CSSProperties,
  });
}
