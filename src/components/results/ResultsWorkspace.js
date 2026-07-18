"use client";

import Image from "next/image";
import { ImageOff, Play } from "lucide-react";
import styles from "./ResultsWorkspace.module.css";

function PromptCard({ prompt, model }) {
  return (
    <article className={styles.promptCard}>
      <p className={styles.promptText}>{prompt}</p>
      <span className={styles.modelTag}>{model}</span>
    </article>
  );
}

function ResultCard({ item, mode }) {
  return (
    <figure className={styles.card}>
      <Image
        src={item.src}
        alt={item.alt || "Generated result"}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 20vw"
        className={styles.image}
      />
      {mode === "video" && (
        <span className={styles.videoBadge} aria-hidden="true">
          <Play size={14} fill="currentColor" />
          {item.duration || "0:04"}
        </span>
      )}
      <figcaption className="sr-only">{item.alt}</figcaption>
    </figure>
  );
}

function SkeletonGrid({ count = 8 }) {
  return (
    <div className={styles.grid} aria-hidden="true">
      <div className={`${styles.skeleton} ${styles.promptSkeleton} animate-shimmer`} />
      {Array.from({ length: count - 1 }).map((_, index) => (
        <div key={index} className={`${styles.skeleton} animate-shimmer`} />
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className={styles.empty} role="status">
      <ImageOff size={28} strokeWidth={1.5} aria-hidden="true" />
      <p>Your generations will appear here</p>
      <span>Write a prompt and press Generate to begin.</span>
    </div>
  );
}

export default function ResultsWorkspace({
  results,
  prompt,
  model,
  mode,
  isGenerating,
  error,
}) {
  // Left column is prompt-only (spans 2 rows); images fill the remaining cells.
  const images = results.slice(0, 6);

  return (
    <section className={styles.workspace} aria-label="Results workspace">
      {error && (
        <div className={styles.error} role="alert">
          {error}. Please try again.
        </div>
      )}

      {isGenerating ? (
        <SkeletonGrid count={mode === "video" ? 4 : 7} />
      ) : images.length === 0 ? (
        <EmptyState />
      ) : (
        <div className={`${styles.grid} stagger`}>
          <PromptCard prompt={prompt} model={model} />
          {images.map((item) => (
            <ResultCard key={item.id} item={item} mode={mode} />
          ))}
        </div>
      )}
    </section>
  );
}
