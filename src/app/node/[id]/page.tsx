import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { resolveEdgeDossier } from "@/domain/edgeDossier";
import { ERA_COLORS_LIGHT } from "@/domain/types";
import { CiteCard } from "@/components/layout/CiteCard";

interface NodePageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return KNOWLEDGE_GRAPH.nodes.map((node) => ({ id: node.id }));
}

export async function generateMetadata({ params }: NodePageProps): Promise<Metadata> {
  const { id } = await params;
  const node = NODE_BY_ID[id];
  if (!node) return { title: "Not Found — Logos Atlas" };

  return {
    title: `${node.ka.name} (${node.en.name}) — Logos Atlas`,
    description: `${node.ka.essence} ${node.en.essence}`,
    alternates: {
      canonical: `/node/${node.id}`,
    },
    openGraph: {
      title: `${node.ka.name} · ${node.year} — Logos Atlas`,
      description: node.en.essence,
      type: "article",
    },
  };
}

export default async function NodeDossierPage({ params }: NodePageProps) {
  const { id } = await params;
  const node = NODE_BY_ID[id];
  if (!node) notFound();

  const connectedEdges = KNOWLEDGE_GRAPH.edges.filter(
    (e) => e.source === node.id || e.target === node.id
  );
  const eraColor = ERA_COLORS_LIGHT[node.era];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${node.ka.name} — ${node.en.name}`,
    description: node.en.essence,
    inLanguage: ["ka", "en"],
    isPartOf: {
      "@type": "WebApplication",
      name: "Logos Atlas",
    },
    citation: node.citations.map((c) => `${c.label} (${c.archive})`),
  };

  return (
    <div className="h-dvh w-screen overflow-y-auto bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="sticky top-0 z-20 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex h-14 max-w-[920px] items-center justify-between px-6">
          <Link
            href="/"
            className="font-display text-[17px] font-semibold tracking-[0.03em] text-[var(--text-primary)] hover:opacity-80"
          >
            Logos Atlas
          </Link>
          <Link
            href={`/?node=${node.id}`}
            className="inline-flex h-[34px] items-center rounded-[6px] bg-[var(--chrome-active-bg)] px-4 text-[12.5px] font-medium text-[var(--chrome-active-ink)] hover:opacity-90"
          >
            გახსენი ატლასში / Open in Atlas →
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[920px] px-6 py-10 pb-20">
        {/* Archival Dossier Header */}
        <div className="border-b border-[var(--border-hairline)] pb-6">
          <div className="flex flex-wrap items-center gap-2 font-mono-num text-[11px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: eraColor }}
            />
            <span>{node.code}</span>
            <span>·</span>
            <span>{node.year}</span>
            <span>·</span>
            <span>
              {node.geo.ka} / {node.geo.en} ({node.geo.coords})
            </span>
          </div>

          <h1 className="mt-3 font-display text-[34px] leading-[1.12] font-semibold text-[var(--text-primary)] sm:text-[42px]">
            {node.ka.name}
          </h1>
          <p className="mt-1 font-display text-[20px] text-[var(--text-secondary)]">
            {node.en.name}
          </p>
          <p className="mt-3 text-[15px] text-[var(--text-secondary)]">
            {node.ka.subtitle} · {node.en.subtitle}
          </p>

          {node.original && (
            <div className="mt-4 inline-block rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-num text-[12px] text-[var(--text-primary)]">
              {node.original}
            </div>
          )}
        </div>

        {/* Bilingual Essence & Connections */}
        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
              ქართული დოსიე · არსი
            </div>
            <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[var(--text-primary)]">
              {node.ka.essence}
            </p>
            <h2 className="mt-4 font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
              კავშირები
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              {node.ka.connections}
            </p>
          </article>

          <article className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
              English Dossier · Essence
            </div>
            <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[var(--text-primary)]">
              {node.en.essence}
            </p>
            <h2 className="mt-4 font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
              Intellectual Connections
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              {node.en.connections}
            </p>
          </article>
        </section>

        {/* Dual Lens: Tradition vs Secular Philosophy */}
        <section className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <h2 className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
              საეკლესიო ტრადიცია / Ecclesiastical Tradition
            </h2>
            <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--text-primary)]">
              {node.ka.tradition}
            </p>
            <p className="mt-2 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
              {node.en.tradition}
            </p>
          </div>
          <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <h2 className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
              ფილოსოფიური ანალიზი / Secular Philosophy
            </h2>
            <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--text-primary)]">
              {node.ka.secular}
            </p>
            <p className="mt-2 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
              {node.en.secular}
            </p>
          </div>
        </section>

        {/* Connected Nodes (Internal Linking Graph + Deep Connection Analysis) */}
        <section className="mt-8">
          <h2 className="font-display text-[22px] font-semibold text-[var(--text-primary)]">
            დაკავშირებული კვანძები და ანალიზი / Connected Nodes &amp; Analysis ({connectedEdges.length})
          </h2>
          <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
            {connectedEdges.map((edge) => {
              const peerId = edge.source === node.id ? edge.target : edge.source;
              const peer = NODE_BY_ID[peerId];
              const src = NODE_BY_ID[edge.source];
              const tgt = NODE_BY_ID[edge.target];
              if (!peer || !src || !tgt) return null;
              const dossier = resolveEdgeDossier(edge, src, tgt);
              return (
                <Link
                  key={edge.id}
                  href={`/node/${peer.id}`}
                  className="block rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition hover:border-[var(--border-hover)]"
                >
                  <div className="flex items-center justify-between gap-2 font-mono-num text-[10.5px] text-[var(--text-muted)]">
                    <span>{peer.year}</span>
                    <span className="uppercase">{edge.type}</span>
                  </div>
                  <div className="mt-1 text-[14.5px] font-semibold text-[var(--text-primary)]">
                    {peer.ka.name} · {peer.en.name}
                  </div>
                  <div className="mt-1 font-mono-num text-[11px] text-[var(--accent-bright)]">
                    {dossier.bridgeTerm}
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                    {dossier.analysis.ka}
                  </p>
                  {dossier.isCurated && (
                    <div className="mt-2 border-l-2 border-[var(--accent)] pl-2.5 text-[11.5px] italic text-[var(--text-muted)]">
                      {dossier.sourceQuote.ka}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Primary Citations */}
        {node.citations.length > 0 && (
          <section className="mt-8 border-t border-[var(--border-hairline)] pt-6">
            <h2 className="font-mono-num text-[11px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
              წყაროები / Primary Citations
            </h2>
            <ul className="mt-3 space-y-2">
              {node.citations.map((c, idx) => (
                <li key={idx} className="text-[13px] text-[var(--text-secondary)]">
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--accent-bright)] underline-offset-4 hover:underline"
                  >
                    {c.label} ↗
                  </a>{" "}
                  <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                    ({c.archive})
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Academic Citation Card (SEP Standard: APA 7, Chicago, BibTeX) */}
        <CiteCard
          nodeId={node.id}
          titleKa={node.ka.name}
          titleEn={node.en.name}
          year={node.year}
        />
      </main>
    </div>
  );
}
