"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ProjectImage from "@/components/ProjectImage";
import ProjectLinks from "@/components/ProjectLinks";
import type { Project } from "@/content/site";

export default function Carousel({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const last = projects.length - 1;
  // Where the arrows are heading while the track still scrolls, so quick clicks add up.
  const target = useRef<number | null>(null);

  // The current slide is the one nearest the left edge; at the end of the track it's the last.
  useEffect(() => {
    const el = track.current!;
    const nearest = () => {
      const slides = [...el.children] as HTMLElement[];
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      const offsets = slides.map((s) => Math.abs(s.offsetLeft - slides[0].offsetLeft - el.scrollLeft));
      return atEnd ? slides.length - 1 : offsets.indexOf(Math.min(...offsets));
    };
    const update = () => setCurrent(nearest());
    // Arrived, or the visitor took over by swiping. A late scrollend from an earlier click is ignored.
    const arrive = () => { if (nearest() === target.current) target.current = null; };
    const takeOver = () => { target.current = null; };
    el.addEventListener("scroll", update, { passive: true });
    el.addEventListener("scrollend", arrive);
    el.addEventListener("pointerdown", takeOver);
    el.addEventListener("wheel", takeOver, { passive: true });
    addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      el.removeEventListener("scrollend", arrive);
      el.removeEventListener("pointerdown", takeOver);
      el.removeEventListener("wheel", takeOver);
      removeEventListener("resize", update);
    };
  }, []);

  const go = (step: number) => {
    const el = track.current!;
    const slides = el.children as HTMLCollectionOf<HTMLElement>;
    const to = Math.max(0, Math.min(last, (target.current ?? current) + step));
    if (to === current && target.current === null) return;
    target.current = to;
    el.scrollTo({ left: slides[to].offsetLeft - slides[0].offsetLeft });
  };

  return (
    <section className="carousel" aria-roledescription="carousel" aria-label="All projects"
      onKeyDown={(e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        go(e.key === "ArrowRight" ? 1 : -1);
      }}>
      <div className="carousel-head">
        <h1>Projects</h1>
        <div className="carousel-controls">
          <p aria-live="polite">{current + 1} / {projects.length}</p>
          <button className="btn round" type="button" aria-label="Previous project"
            disabled={current === 0} onClick={() => go(-1)}>←</button>
          <button className="btn round" type="button" aria-label="Next project"
            disabled={current === last} onClick={() => go(1)}>→</button>
        </div>
      </div>

      <ul className="track" ref={track}>
        {projects.map((p, i) => (
          <li className={i === current ? "slide on" : "slide"} key={p.title}
            aria-label={`${i + 1} of ${projects.length}: ${p.title}`}>
            <ProjectImage className="slide-image" project={p}>
              {p.image
                ? <Image src={p.image} alt={p.imageAlt ?? `${p.title} home screen`} fill
                    sizes="(max-width: 960px) 88vw, 56vw" preload={i === 0} />
                : <span aria-hidden="true">{p.title}</span>}
            </ProjectImage>
            <div className="slide-text">
              <div className="proj-head">
                <h2>{p.title}</h2>
                {p.badge && <p className="badge">{p.badge}</p>}
              </div>
              <p>{p.description}</p>
              {p.details.length > 0 && <ul className="details">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>}
              {p.stack.length > 0 && (
                <ul className="chips" aria-label="Tech stack">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
              )}
              <ProjectLinks project={p} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
