"use client";

import { useCallback, useState } from "react";
import { DEFAULT_PROMPT, SAMPLE_GENERATIONS } from "@/data/mock";

const INITIAL_RESULTS = SAMPLE_GENERATIONS.slice(0, 6).map((item, index) => ({
  ...item,
  id: `seed-${item.id}-${index}`,
}));

export function useGenerate() {
  const [mode, setMode] = useState("image");
  // Mockup shows placeholder in the textarea; results card carries the sample prompt.
  const [prompt, setPrompt] = useState("");
  const [count, setCount] = useState(8);
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [model, setModel] = useState("fomi-v2");
  const [selectedStyles, setSelectedStyles] = useState(["Editorial"]);
  const [results, setResults] = useState(INITIAL_RESULTS);
  const [activePrompt, setActivePrompt] = useState(DEFAULT_PROMPT);
  const [activeModel, setActiveModel] = useState("Model");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(42);

  const generate = useCallback(async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setError(null);
    setProgress(8);

    const progressTimer = setInterval(() => {
      setProgress((prev) => (prev >= 92 ? prev : prev + Math.random() * 12));
    }, 180);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: prompt.trim(),
          mode,
          count: mode === "video" ? Math.min(count, 4) : count,
          aspectRatio,
          model,
          styles: selectedStyles,
        }),
      });

      if (!response.ok) {
        throw new Error("Generation failed");
      }

      const data = await response.json();
      setResults(data.results ?? []);
      setActivePrompt(data.prompt);
      setActiveModel("Model");
      setProgress(100);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      clearInterval(progressTimer);
      setTimeout(() => {
        setIsGenerating(false);
        setProgress(42);
      }, 350);
    }
  }, [
    prompt,
    isGenerating,
    mode,
    count,
    aspectRatio,
    model,
    selectedStyles,
  ]);

  const loadHistoryItem = useCallback((item) => {
    if (!item) return;

    setResults([
      {
        id: `history-${item.id}-${Date.now()}`,
        src: item.src,
        alt: item.title || "History item",
      },
      ...SAMPLE_GENERATIONS.slice(0, 5).map((sample, index) => ({
        ...sample,
        id: `history-var-${sample.id}-${index}`,
      })),
    ]);
    setActivePrompt(item.title || DEFAULT_PROMPT);
    setPrompt(item.title || "");
    setMode(item.type === "video" ? "video" : "image");
    setActiveModel("Model");
    setError(null);
  }, []);

  return {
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
    results,
    activePrompt,
    activeModel,
    isGenerating,
    error,
    progress,
    generate,
    loadHistoryItem,
  };
}
