import { NextResponse } from "next/server";
import { SAMPLE_GENERATIONS, VIDEO_GENERATIONS } from "@/data/mock";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      prompt = "",
      mode = "image",
      count = 8,
      aspectRatio = "1:1",
      model = "fomi-v2",
      styles = [],
    } = body;

    // Simulate network + generation latency
    await new Promise((resolve) => setTimeout(resolve, 1200 + Math.random() * 800));

    const pool = mode === "video" ? VIDEO_GENERATIONS : SAMPLE_GENERATIONS;
    const safeCount = Math.min(Math.max(Number(count) || 4, 1), pool.length);

    const results = Array.from({ length: safeCount }, (_, index) => {
      const base = pool[index % pool.length];
      return {
        ...base,
        id: `${base.id}-${Date.now()}-${index}`,
        aspectRatio,
        model,
      };
    });

    return NextResponse.json({
      ok: true,
      mode,
      prompt,
      model,
      aspectRatio,
      styles,
      createdAt: new Date().toISOString(),
      results,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to generate content" },
      { status: 500 },
    );
  }
}
