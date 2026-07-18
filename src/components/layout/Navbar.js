"use client";

import {
  Folder,
  Headphones,
  Home,
  Image as ImageIcon,
  Moon,
  PenLine,
  Sun,
  Video,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "image", label: "Image", icon: ImageIcon },
  { id: "video", label: "Video", icon: Video },
  { id: "edit", label: "Edit", icon: PenLine },
  { id: "folder", label: "Library", icon: Folder },
];

export default function Navbar({
  progress = 42,
  activeView = "home",
  onNavigate,
  onOpenSupport,
}) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const stored = window.localStorage.getItem("fomi-theme");
    const initial = stored === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("fomi-theme", next);
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <button
          type="button"
          className={styles.logo}
          aria-label="Fomi home"
          onClick={() => onNavigate?.("home")}
        >
          F
        </button>

        <nav className={styles.nav} aria-label="Primary">
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Generation progress"
          >
            <span
              className={styles.progressFill}
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>

          <ul className={styles.navList}>
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeView === id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    className={`${styles.navButton} ${isActive ? styles.navButtonActive : ""}`}
                    aria-label={label}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => onNavigate?.(id)}
                  >
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.textAction}
            onClick={() => onNavigate?.("folder")}
          >
            <ImageIcon size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>Gallery</span>
          </button>
          <button
            type="button"
            className={styles.textAction}
            onClick={() => onOpenSupport?.()}
          >
            <Headphones size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>Support</span>
          </button>
          <button
            type="button"
            className={styles.iconAction}
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          >
            {theme === "light" ? (
              <Moon size={17} strokeWidth={1.75} />
            ) : (
              <Sun size={17} strokeWidth={1.75} />
            )}
          </button>
          <button type="button" className={styles.avatar} aria-label="Account menu">
            <Image
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80"
              alt=""
              width={32}
              height={32}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
