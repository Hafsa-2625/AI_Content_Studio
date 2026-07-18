import { NextResponse } from "next/server";
import { HISTORY_ITEMS } from "@/data/mock";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 200));

  return NextResponse.json({
    ok: true,
    items: HISTORY_ITEMS,
  });
}
