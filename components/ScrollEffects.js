"use client";
import { useEffect } from "react";

// One observer-driven script for the whole site:
//  - [data-reveal]  fades/slides in and triggers chart animations (.in)
//  - [data-count]   counts up to its value when it enters the screen
//  - [data-step]    drives the sticky story illustration
//  - #progress      reading-progress bar
export default function ScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const countUp = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = (el.dataset.count.split(".")[1] || "").length;
      if (reduce) { el.textContent = target.toFixed(decimals); return; }
      const start = performance.now();
      const dur = 1400;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          e.target.querySelectorAll?.("[data-count]").forEach((c) => {
            if (!c.dataset.done) { c.dataset.done = "1"; countUp(c); }
          });
          revealObs.unobserve(e.target);
        });
      },
      { threshold: 0.18 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => revealObs.observe(el));

    const stage = document.querySelector("[data-stage]");
    const stepObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && stage) {
            stage.dataset.active = e.target.dataset.step;
            document.querySelectorAll("[data-step]").forEach((s) =>
              s.classList.toggle("active", s === e.target)
            );
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll("[data-step]").forEach((el) => stepObs.observe(el));

    const bar = document.getElementById("progress");
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (bar) bar.style.transform = `scaleX(${p})`;
      document.body.classList.toggle("scrolled", h.scrollTop > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      revealObs.disconnect();
      stepObs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
