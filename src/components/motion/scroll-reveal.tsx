"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: 0.85, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
      });
      gsap.fromTo(".hero-diagram .orbit", { rotation: 0 }, { rotation: 360, duration: 28, repeat: -1, ease: "none" });
    }, root);
    return () => context.revert();
  }, []);
  return <div ref={ref}>{children}</div>;
}
