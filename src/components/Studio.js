"use client";

import { useEffect, useState } from "react";
import ControlPanel from "@/components/controls/ControlPanel";
import HistoryStrip from "@/components/layout/HistoryStrip";
import Navbar from "@/components/layout/Navbar";
import ResultsWorkspace from "@/components/results/ResultsWorkspace";
import {
  EditPanel,
  LibraryPanel,
  SupportModal,
} from "@/components/views/ViewPanels";
import { useGenerate } from "@/hooks/useGenerate";
import styles from "./Studio.module.css";

export default function Studio() {
  const state = useGenerate();
  const [activeView, setActiveView] = useState("home");
  const [supportOpen, setSupportOpen] = useState(false);
  const [libraryItems, setLibraryItems] = useState([]);
  const [libraryLoading, setLibraryLoading] = useState(false);

  const [historySelectedId, setHistorySelectedId] = useState(null);

  useEffect(() => {
    if (activeView !== "folder") return undefined;

    let cancelled = false;
    setLibraryLoading(true);

    fetch("/api/history")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setLibraryItems(data.items ?? []);
      })
      .catch(() => {
        if (!cancelled) setLibraryItems([]);
      })
      .finally(() => {
        if (!cancelled) setLibraryLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeView]);

  const handleNavigate = (viewId) => {
    if (viewId === "image") {
      state.setMode("image");
      setActiveView("image");
      return;
    }

    if (viewId === "video") {
      state.setMode("video");
      setActiveView("video");
      return;
    }

    setActiveView(viewId);
  };

  const showCreate =
    activeView === "home" || activeView === "image" || activeView === "video";

  const openHistoryItem = (item) => {
    setHistorySelectedId(item.id);
    state.loadHistoryItem(item);
    setActiveView("home");
  };

  return (
    <div className={styles.app}>
      <Navbar
        progress={state.progress}
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenSupport={() => setSupportOpen(true)}
      />
      <HistoryStrip
        selectedId={historySelectedId}
        onViewAll={() => setActiveView("folder")}
        onSelectItem={openHistoryItem}
      />

      <main className={`${styles.main} ${!showCreate ? styles.mainSingle : ""}`}>
        {showCreate ? (
          <>
            <ControlPanel
              mode={state.mode}
              setMode={(next) => {
                state.setMode(next);
                setActiveView(next === "video" ? "video" : "image");
              }}
              prompt={state.prompt}
              setPrompt={state.setPrompt}
              count={state.count}
              setCount={state.setCount}
              aspectRatio={state.aspectRatio}
              setAspectRatio={state.setAspectRatio}
              model={state.model}
              setModel={state.setModel}
              selectedStyles={state.selectedStyles}
              setSelectedStyles={state.setSelectedStyles}
              isGenerating={state.isGenerating}
              onGenerate={state.generate}
            />

            <div className={`${styles.results} scrollbar-thin`}>
              <ResultsWorkspace
                results={state.results}
                prompt={state.activePrompt}
                model={state.activeModel}
                mode={state.mode}
                isGenerating={state.isGenerating}
                error={state.error}
              />
            </div>
          </>
        ) : activeView === "edit" ? (
          <div className={styles.fullPanel}>
            <EditPanel
              results={state.results}
              onBack={() => setActiveView("home")}
            />
          </div>
        ) : (
          <div className={styles.fullPanel}>
            <LibraryPanel
              items={libraryItems}
              loading={libraryLoading}
              onSelect={openHistoryItem}
              onBack={() => setActiveView("home")}
            />
          </div>
        )}
      </main>

      <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} />
    </div>
  );
}
