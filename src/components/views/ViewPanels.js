"use client";

import Image from "next/image";
import {
  Crop,
  Download,
  Sparkles,
  Type,
  Wand2,
} from "lucide-react";
import styles from "./ViewPanels.module.css";

export function EditPanel({ results, onBack }) {
  const selected = results[0];

  return (
    <section className={styles.panel} aria-label="Edit workspace">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Edit</p>
          <h2 className={styles.title}>Refine your generation</h2>
        </div>
        <button type="button" className={styles.ghostBtn} onClick={onBack}>
          Back to Create
        </button>
      </header>

      <div className={styles.editLayout}>
        <div className={styles.preview}>
          {selected ? (
            <Image
              src={selected.src}
              alt={selected.alt || "Selected generation"}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.previewImage}
            />
          ) : (
            <p className={styles.emptyHint}>Generate something first to edit it.</p>
          )}
        </div>

        <div className={styles.tools}>
          <p className={styles.toolsLabel}>Tools</p>
          <div className={styles.toolGrid}>
            {[
              { icon: Wand2, label: "Enhance", desc: "Sharpen detail & lighting" },
              { icon: Crop, label: "Recrop", desc: "Adjust framing" },
              { icon: Type, label: "Restyle", desc: "Apply a new style preset" },
              { icon: Sparkles, label: "Variations", desc: "Create close alternatives" },
              { icon: Download, label: "Export", desc: "Download PNG / MP4" },
            ].map(({ icon: Icon, label, desc }) => (
              <button key={label} type="button" className={styles.toolCard}>
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  <strong>{label}</strong>
                  <small>{desc}</small>
                </span>
              </button>
            ))}
          </div>
          <label className={styles.noteField}>
            <span>Edit instruction</span>
            <textarea
              rows={4}
              placeholder="e.g. Soften the background, warmer skin tones…"
            />
          </label>
          <button type="button" className={styles.primaryBtn}>
            <Sparkles size={16} aria-hidden="true" />
            Apply edit
          </button>
        </div>
      </div>
    </section>
  );
}

export function LibraryPanel({ items, loading, onSelect, onBack }) {
  return (
    <section className={styles.panel} aria-label="Library">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Library</p>
          <h2 className={styles.title}>Your generations</h2>
        </div>
        <button type="button" className={styles.ghostBtn} onClick={onBack}>
          Back to Create
        </button>
      </header>

      <div className={styles.libraryGrid}>
        {loading
          ? Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className={`${styles.libThumb} animate-shimmer`} />
            ))
          : items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.libThumb}
                onClick={() => onSelect?.(item)}
                aria-label={item.title}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 33vw, 16vw"
                  className={styles.libImage}
                />
              </button>
            ))}
      </div>
    </section>
  );
}

export function SupportModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className={styles.modalOverlay} role="presentation" onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="support-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="support-title">Support</h2>
        <p>
          Need help with Fomi? Reach us at{" "}
          <a href="mailto:hello@fomi.studio">hello@fomi.studio</a> or browse the
          docs for prompting tips and model guides.
        </p>
        <button type="button" className={styles.primaryBtn} onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}
