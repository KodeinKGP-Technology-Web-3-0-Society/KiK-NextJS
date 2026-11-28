"use client";

import { useEffect, useRef } from "react";

// One shared observer for every revealed element on the page.
let observer;
function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          observer.unobserve(e.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
  }
  return observer;
}

/**
 * Fades and slides its content up the first time it scrolls into view.
 * The hidden starting state lives in CSS (globals.css, [data-reveal]) and only applies when
 * JavaScript is on and the visitor has not asked for reduced motion, so content is never lost.
 */
export default function Reveal({ as: Tag = "div", delay = 0, y = 18, className = "", children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = getObserver();
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={className}
      style={{ "--rv-delay": `${delay}ms`, "--rv-y": `${y}px` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
