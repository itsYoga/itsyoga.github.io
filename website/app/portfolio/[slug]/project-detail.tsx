"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, ExternalLink, FileText, Github, Newspaper, X } from "lucide-react";
import { projects, type Media, type Project, type StorySection } from "@/data/projects";
import AwardBadge from "@/components/AwardBadge";
import SketchDiagram from "@/components/SketchDiagram";

function MediaFigure({ item, onZoom }: { item: Media; onZoom: (src: string) => void }) {
  return (
    <figure>
      <div className="rounded-lg overflow-hidden border border-border/50 bg-accent/30">
        {item.kind === "video" ? (
          <video controls muted playsInline preload="none" poster={item.poster} className="w-full h-auto">
            <source src={item.src} type="video/mp4" />
          </video>
        ) : (
          <button
            type="button"
            onClick={() => onZoom(item.src)}
            aria-label={`View full size: ${item.caption}`}
            className="group block w-full cursor-zoom-in text-left"
          >
            <img
              src={item.src}
              alt={item.caption}
              loading="lazy"
              decoding="async"
              className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.caption}</figcaption>
    </figure>
  );
}

/**
 * One part of the case study. Points sit beside their pictures, alternating
 * sides; a section without pictures spreads its points over two columns.
 */
function StoryBlock({
  section,
  index,
  onZoom,
}: {
  section: StorySection;
  index: number;
  onZoom: (src: string) => void;
}) {
  const hasMedia = !!section.media?.length;
  const points = (
    <ul className={hasMedia ? "space-y-5" : "grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5"}>
      {section.points.map((point) => (
        <li key={point.label} className="border-l-2 border-primary/40 pl-4">
          <p className="font-semibold text-foreground">{point.label}</p>
          <p className="mt-1 text-muted-foreground leading-relaxed">{point.text}</p>
        </li>
      ))}
    </ul>
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="pt-14 md:pt-20"
    >
      <div className="mb-6 md:mb-8">
        <span className="font-mono text-xs tracking-[0.2em] text-primary">{String(index + 1).padStart(2, "0")}</span>
        <h2 className="mt-1 text-2xl md:text-3xl font-semibold tracking-tight">{section.title}</h2>
        {section.summary && (
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-foreground/70">{section.summary}</p>
        )}
      </div>
      {section.diagram && (
        <div className="mb-10 rounded-xl border-[1.5px] border-dashed border-border p-4 md:p-6">
          <SketchDiagram name={section.diagram.name} caption={section.diagram.caption} />
        </div>
      )}
      {hasMedia ? (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-10 items-start">
          <div className={`md:col-span-2 md:sticky md:top-24 ${index % 2 === 1 ? "md:order-2" : ""}`}>{points}</div>
          <div className="md:col-span-3 space-y-6">
            {section.media!.map((item) => (
              <MediaFigure key={item.src} item={item} onZoom={onZoom} />
            ))}
          </div>
        </div>
      ) : (
        points
      )}
    </motion.section>
  );
}

export default function ProjectDetail({ project }: { project: Project }) {
  // Wraps around, so every page has a next and a previous project.
  const index = projects.findIndex((p) => p.id === project.id);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const gallery = useMemo(
    () =>
      (project.story ?? []).flatMap((s) =>
        (s.media ?? []).filter((m) => m.kind !== "video")
      ),
    [project.story]
  );

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openLightbox = useCallback(
    (src: string) => {
      const idx = gallery.findIndex((m) => m.src === src);
      if (idx === -1) return;
      returnFocus.current = document.activeElement as HTMLElement | null;
      setLightboxIndex(idx);
    },
    [gallery]
  );

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    returnFocus.current?.focus();
  }, []);

  const stepLightbox = useCallback(
    (delta: number) => {
      if (gallery.length <= 1) return;
      setLightboxIndex((i) => (i === null ? i : (i + delta + gallery.length) % gallery.length));
    },
    [gallery.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, closeLightbox, stepLightbox]);

  const activeImage = lightboxIndex === null ? null : gallery[lightboxIndex];

  return (
    <main className="min-h-screen">
      <section className="px-4 pb-20 pt-6 lg:pt-10">
        <div className="max-w-4xl mx-auto">

          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All projects
            </Link>
          </motion.div>

          {/* Hero media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`relative aspect-video rounded-2xl overflow-hidden border border-border/50 bg-gradient-to-br ${project.accent} mb-10`}
          >
            {project.video ? (
              <video
                autoPlay
                loop
                muted
                playsInline
                poster={project.thumb}
                className="w-full h-full object-cover"
              >
                <source src={project.video} type="video/mp4" />
              </video>
            ) : project.thumb ? (
              <img
                src={project.thumb}
                alt={`${project.title} preview`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl md:text-8xl font-bold text-white/25 tracking-tight select-none">
                  {project.title}
                </span>
              </div>
            )}
          </motion.div>

          {/* Title + award */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{project.title}</h1>
              {project.award && <AwardBadge label={project.award} size="lg" />}
            </div>

            <p className="text-xl md:text-2xl leading-snug text-foreground/85 mb-8 max-w-3xl">
              {project.shortDesc}
            </p>

            {/* At a glance: role, timeline, team */}
            {(project.role || project.period || project.team) && (
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-4 py-5 mb-8 border-y border-border">
                {[
                  ["Role", project.role],
                  ["Timeline", project.period],
                  ["Team", project.team],
                ].map(([term, value]) =>
                  value ? (
                    <div key={term}>
                      <dt className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{term}</dt>
                      <dd className="text-sm font-medium text-foreground">{value}</dd>
                    </div>
                  ) : null
                )}
              </dl>
            )}

            {/* Key numbers */}
            {project.metrics && project.metrics.length > 0 && (
              <div className={`grid grid-cols-2 gap-3 mb-10 ${project.metrics.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
                {project.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-border bg-card/60 p-4">
                    <div className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{m.value}</div>
                    <div className="mt-1.5 text-xs leading-snug text-muted-foreground">{m.label}</div>
                  </div>
                ))}
              </div>
            )}

            <p className="text-lg md:text-xl leading-relaxed text-foreground/75 mb-8 max-w-3xl">{project.overview}</p>

            {/* Tech */}
            <div className="flex flex-wrap gap-2 mb-10">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 text-sm bg-accent/50 border border-border/50 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-background rounded-full hover:bg-foreground/90 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View Code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-border rounded-full hover:bg-accent transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  {project.demoLabel ?? "Live Demo"}
                </a>
              )}
              {project.links?.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-border rounded-full hover:bg-accent transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  {item.label}
                </a>
              ))}
            </div>

            {/* Press: one quiet line, so a long list does not push the story down */}
            {project.news && project.news.length > 0 && (
              <p className="mt-5 flex flex-wrap items-center gap-x-1 gap-y-1.5 text-sm text-muted-foreground">
                <Newspaper className="w-4 h-4 mr-1" aria-hidden="true" />
                <span className="mr-1">In the press:</span>
                {project.news.map((item, i) => (
                  <span key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/80 underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary transition-colors"
                    >
                      {item.label}
                    </a>
                    {i < project.news!.length - 1 && <span className="ml-1 text-muted-foreground/50">·</span>}
                  </span>
                ))}
              </p>
            )}
          </motion.div>

          {project.story?.map((section, i) => (
            <StoryBlock key={section.title} section={section} index={i} onZoom={openLightbox} />
          ))}

          {/* Previous / next */}
          <nav aria-label="More projects" className="mt-20 pt-8 border-t border-border grid grid-cols-2 gap-4">
            <Link href={`/portfolio/${prev.id}`} className="group rounded-xl p-4 -m-4 hover:bg-accent/50 transition-colors">
              <span className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-muted-foreground">
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                Previous
              </span>
              <span className="block mt-1.5 font-semibold group-hover:text-primary transition-colors">{prev.title}</span>
            </Link>
            <Link href={`/portfolio/${next.id}`} className="group rounded-xl p-4 -m-4 text-right hover:bg-accent/50 transition-colors">
              <span className="flex items-center justify-end gap-1.5 text-xs uppercase tracking-widest text-muted-foreground">
                Next
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
              <span className="block mt-1.5 font-semibold group-hover:text-primary transition-colors">{next.title}</span>
            </Link>
          </nav>
        </div>
      </section>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-background/95 backdrop-blur-sm p-4 md:p-8"
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
            }}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image preview"
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2.5 rounded-full bg-foreground/10 border border-border/50 hover:bg-foreground/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepLightbox(-1);
                  }}
                  className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-foreground/10 border border-border/50 hover:bg-foreground/20 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepLightbox(1);
                  }}
                  className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-foreground/10 border border-border/50 hover:bg-foreground/20 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
            <motion.figure
              key={activeImage.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImage.src}
                alt={activeImage.caption}
                className="max-h-[78vh] w-auto rounded-lg object-contain border border-border/40"
              />
              <figcaption className="mt-4 text-center max-w-2xl">
                <p className="text-sm text-foreground/85">{activeImage.caption}</p>
                {gallery.length > 1 && (
                  <p className="mt-1 font-mono text-xs tracking-widest text-muted-foreground">
                    {(lightboxIndex ?? 0) + 1} / {gallery.length}
                  </p>
                )}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
