"use client";

import { ChevronDown, Loader2, Sparkles } from "lucide-react";
import { useId, useState } from "react";
import {
  ADVANCED_OPTIONS,
  ASPECT_RATIOS,
  IMAGE_COUNTS,
  MODELS,
  STYLES,
} from "@/data/mock";
import styles from "./ControlPanel.module.css";

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className={styles.accordion}>
      <button
        type="button"
        className={styles.accordionTrigger}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{title}</span>
        <ChevronDown
          size={16}
          className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        id={panelId}
        className={`${styles.accordionPanel} ${open ? styles.accordionPanelOpen : ""}`}
        role="region"
      >
        <div className={styles.accordionInner}>{children}</div>
      </div>
    </div>
  );
}

export default function ControlPanel({
  mode,
  setMode,
  prompt,
  setPrompt,
  count,
  setCount,
  aspectRatio,
  setAspectRatio,
  model,
  setModel,
  selectedStyles,
  setSelectedStyles,
  isGenerating,
  onGenerate,
}) {
  const promptId = useId();

  const toggleStyle = (style) => {
    setSelectedStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style],
    );
  };

  return (
    <aside className={styles.panel} aria-label="Generation controls">
      <div
        className={styles.modeToggle}
        role="tablist"
        aria-label="Content type"
      >
        {["image", "video"].map((value) => {
          const selected = mode === value;
          return (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`${styles.modeButton} ${selected ? styles.modeButtonActive : ""}`}
              onClick={() => setMode(value)}
            >
              {value === "image" ? "Image" : "Video"}
            </button>
          );
        })}
      </div>

      <div className={styles.promptWrap}>
        <label htmlFor={promptId} className="sr-only">
          Prompt
        </label>
        <textarea
          id={promptId}
          className={styles.textarea}
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(event) => {
            if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
              event.preventDefault();
              onGenerate();
            }
          }}
          placeholder="Describe you imaginations to be converted to piece of art..."
          rows={8}
        />
        <button
          type="button"
          className={styles.generate}
          onClick={onGenerate}
          disabled={isGenerating || !prompt.trim()}
          aria-busy={isGenerating}
        >
          {isGenerating ? (
            <Loader2 size={16} className={styles.spinner} aria-hidden="true" />
          ) : (
            <Sparkles size={16} aria-hidden="true" />
          )}
          <span>{isGenerating ? "Generating…" : "Generate"}</span>
        </button>
      </div>

      <div className={styles.settingsRow}>
        <label className={styles.selectWrap}>
          <span className="sr-only">Number of images</span>
          <select
            className={styles.select}
            value={count}
            onChange={(event) => setCount(Number(event.target.value))}
            aria-label="Number of images"
          >
            {IMAGE_COUNTS.map((value) => (
              <option key={value} value={value}>
                # Images
              </option>
            ))}
          </select>
        </label>

        <label className={styles.selectWrap}>
          <span className="sr-only">Aspect ratio</span>
          <select
            className={styles.select}
            value={aspectRatio}
            onChange={(event) => setAspectRatio(event.target.value)}
            aria-label="Aspect ratio"
          >
            {ASPECT_RATIOS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.selectWrap}>
          <span className="sr-only">Model</span>
          <select
            className={styles.select}
            value={model}
            onChange={(event) => setModel(event.target.value)}
            aria-label="Model"
          >
            {MODELS.map((item) => (
              <option key={item.id} value={item.id}>
                Model: Name
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.accordions}>
        <Accordion title="Advance">
          <div className={styles.advancedGrid}>
            {ADVANCED_OPTIONS.map((option) => (
              <label key={option.id} className={styles.field}>
                <span>{option.label}</span>
                <input
                  type="text"
                  placeholder={option.placeholder}
                  className={styles.input}
                />
              </label>
            ))}
          </div>
        </Accordion>

        <Accordion title="Styles">
          <div className={styles.styleList} role="group" aria-label="Styles">
            {STYLES.map((style) => {
              const active = selectedStyles.includes(style);
              return (
                <button
                  key={style}
                  type="button"
                  className={`${styles.styleChip} ${active ? styles.styleChipActive : ""}`}
                  aria-pressed={active}
                  onClick={() => toggleStyle(style)}
                >
                  {style}
                </button>
              );
            })}
          </div>
        </Accordion>
      </div>
    </aside>
  );
}
