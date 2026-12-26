"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import "./guide.css";
import { useSceneMotion } from "./SceneMotion";

const steps = [
  [
    "Pick your programme",
    "Choose B.Tech CSE, BCA or MCA, then open a semester.",
  ],
  [
    "Find your subject",
    "Search by name or paper code. Check the syllabus year before revising.",
  ],
  [
    "Practise with past papers",
    "Filter by year, download a paper and use your notes to check your work.",
  ],
];
export default function Guide() {
  const enabled = useSceneMotion();
  const list = useRef<HTMLOListElement>(null);
  const replay = useRef<() => void>(() => {});
  useEffect(() => {
    const track = list.current!;
    const items = Array.from(track.children);

    let frame = 0;
    let started: number | null = null;

    function draw(now: number) {
      frame = 0;
      const box = track.getBoundingClientRect();
      const row = box.height / items.length;
      // Locate the first and last markers. Compress the range if the page
      // ends before the last marker can cross the viewport trigger.
      const distance = box.top + row / 2 - innerHeight * 0.73;
      const remaining =
        document.documentElement.scrollHeight - innerHeight - scrollY;
      const span = Math.max(
        1,
        Math.min(
          box.height - row,
          remaining - distance,
          Math.max(
            box.height / 3,
            track.parentElement!.getBoundingClientRect().top -
              innerHeight * 0.06 -
              distance -
              2,
          ),
        ),
      );
      let progress = -distance / span;
      if (started !== null) {
        progress = (now - started) / 1800;
        if (progress >= 1) started = null;
        else frame = requestAnimationFrame(draw);
      }
      if (!enabled) progress = 1;
      track.style.setProperty(
        "--fill",
        String(Math.min(1, Math.max(0, progress))),
      );
      items.forEach((item, index) =>
        item.classList.toggle(
          "upcoming",
          progress + 0.001 < index / (items.length - 1),
        ),
      );
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    replay.current = () => {
      started = performance.now();
      if (!frame) frame = requestAnimationFrame(draw);
    };
    function interrupt() {
      started = null;
      update();
    }
    const controls = new AbortController();
    for (const event of ["wheel", "touchmove", "keydown"])
      window.addEventListener(event, interrupt, {
        passive: true,
        signal: controls.signal,
      });
    let timer: ReturnType<typeof setTimeout>;
    function visitGuide() {
      clearTimeout(timer);
      if (location.hash === "#guide" && enabled) {
        timer = setTimeout(() => {
          const top = track.getBoundingClientRect().top;
          if (top >= 0 && top < innerHeight / 2) replay.current();
        }, 180);
      }
    }
    visitGuide();
    window.addEventListener("hashchange", visitGuide);
    const observer = new ResizeObserver(update);
    observer.observe(track);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    update();
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", visitGuide);
      controls.abort();
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);

      cancelAnimationFrame(frame);
    };
  }, [enabled]);
  return (
    <section id="guide" aria-labelledby="guide-heading">
      <div className="guide-heading">
        <h2 id="guide-heading">How it works</h2>
        <button type="button" onClick={() => replay.current()}>
          <RotateCcw size={16} /> Replay
        </button>
      </div>
      <ol ref={list}>
        {steps.map(([title, copy], i) => (
          <li key={title}>
            <span aria-hidden="true">0{i + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          </li>
        ))}
      </ol>
      <a className="cta" href="/courses">
        Find a subject <ArrowRight />
      </a>
    </section>
  );
}
