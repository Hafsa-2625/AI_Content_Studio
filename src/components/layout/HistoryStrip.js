"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./HistoryStrip.module.css";

export default function HistoryStrip({ onViewAll, onSelectItem, selectedId }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/history");
        const data = await res.json();
        if (!cancelled) {
          setItems(data.items ?? []);
        }
      } catch {
        if (!cancelled) setItems([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className={styles.wrap} aria-label="Generation history">
      <div className={styles.bar}>
        <div className={styles.historyCard}>
          <p className={styles.title}>History</p>
          <button
            type="button"
            className={styles.viewAll}
            onClick={() => onViewAll?.()}
          >
            View All
          </button>
        </div>

        <div className={`${styles.scroller} scrollbar-thin`} role="list">
          {loading
            ? Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={i}
                  className={`${styles.thumb} animate-shimmer`}
                  aria-hidden="true"
                />
              ))
            : items.map((item) => {
                const isSelected = selectedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="listitem"
                    className={`${styles.thumbButton} ${isSelected ? styles.thumbSelected : ""}`}
                    onClick={() => onSelectItem?.(item)}
                    aria-label={`Open ${item.title}`}
                    aria-pressed={isSelected}
                  >
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 68px, 7vw"
                      className={styles.thumbImage}
                    />
                  </button>
                );
              })}
        </div>
      </div>
    </section>
  );
}
