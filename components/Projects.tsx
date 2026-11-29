"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang, Project, UI, Vinculo } from "@/lib/content";
import { vinculoLabel } from "@/lib/content";

type Filter = "todos" | Vinculo;
const filters: Filter[] = ["todos", "bf", "freela", "pessoal"];

export default function Projects({ lang, t, projects }: { lang: Lang; t: UI; projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("todos");
  const [open, setOpen] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = projects.filter((p) => filter === "todos" || p.vinculo === filter);
  const featured = visible.filter((p) => p.video);
  const others = visible.filter((p) => !p.video);

  // Abre o diálogo depois que o vídeo do projeto escolhido já está no DOM.
  useEffect(() => {
    const d = dialogRef.current;
    if (!open || !d) return;
    if (!d.open) d.showModal();
    d.querySelector("video")?.play().catch(() => {});
  }, [open]);

  function watch(p: Project) {
    setOpen(p);
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <section id="projetos" className="section wrap" aria-labelledby="projetos-titulo">
      <div className="section-head">
        <h2 id="projetos-titulo">{t.projectsTitle}</h2>
        <p>{t.projectsLead}</p>
      </div>

      <div className="filters" role="group" aria-label={t.filterLabel}>
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className="chip"
            data-vinculo={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f === "todos" ? t.filterAll : vinculoLabel[f][lang]}
          </button>
        ))}
      </div>

      {visible.length === 0 ? <p className="empty">{t.noProjects}</p> : null}

      {featured.length > 0 ? (
        <ul className="featured">
          {featured.map((p) => (
            <li key={p.slug} className="feat">
              <button type="button" className="feat-cover" onClick={() => watch(p)} aria-label={`${t.watch}: ${p.name}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/videos/${p.slug}.webp`} alt="" loading="lazy" width={1280} height={720} />
                <span className="play" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M3 1.5v9L10.5 6z" />
                  </svg>
                </span>
              </button>
              <div className="feat-text">
                <p className="tag" data-vinculo={p.vinculo}>
                  {vinculoLabel[p.vinculo][lang]}
                </p>
                <h3>{p.name}</h3>
                <p className="feat-kind">{p.kind[lang]}</p>
                <p>{p.summary[lang]}</p>
                <ul className="feat-points">
                  {p.highlights[lang].map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className="stack-line">{p.stack.join(", ")}</p>
                <div className="feat-actions">
                  <button type="button" className="btn btn-ghost" onClick={() => watch(p)}>
                    {t.watch}
                  </button>
                  {p.url ? (
                    <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">
                      {t.openApp} <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      {others.length > 0 ? (
        <>
          <h3 className="others-title">{t.moreProjects}</h3>
          <ul className="others">
            {others.map((p) => (
              <li key={p.slug}>
                <p className="tag" data-vinculo={p.vinculo}>
                  {vinculoLabel[p.vinculo][lang]}
                </p>
                <h4>{p.name}</h4>
                <p className="feat-kind">{p.kind[lang]}</p>
                <p>{p.summary[lang]}</p>
                <p className="stack-line">{p.stack.join(", ")}</p>
                {p.url ? (
                  <a className="btn btn-ghost btn-small" href={p.url} target="_blank" rel="noopener noreferrer">
                    {t.openApp} <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <dialog
        ref={dialogRef}
        className="video-dialog"
        aria-labelledby="video-titulo"
        onClose={() => {
          dialogRef.current?.querySelector("video")?.pause();
          setOpen(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDialog();
        }}
      >
        {open ? (
          <>
            <div className="video-bar">
              <h3 id="video-titulo">{open.name}</h3>
              <button type="button" className="close" onClick={closeDialog} aria-label={t.close}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 3l10 10M13 3L3 13" />
                </svg>
              </button>
            </div>
            <video key={open.slug} controls playsInline preload="metadata" poster={`/videos/${open.slug}.webp`}>
              <source src={`/videos/${open.slug}.mp4`} type="video/mp4" />
              {t.videoFallback}
            </video>
            {open.note ? <p className="video-note">{open.note[lang]}</p> : null}
          </>
        ) : null}
      </dialog>
    </section>
  );
}
