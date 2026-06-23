import { NextRequest, NextResponse } from "next/server";
import { analyzeText } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const description: string = body.description?.trim();

  if (!description) {
    return NextResponse.json({ error: "description is required" }, { status: 400 });
  }

  try {
    const result = await analyzeText(description);
    return NextResponse.json(result);
  } catch (err) {
    console.error("Gemini text analysis failed:", err);
    return NextResponse.json({ error: "Failed to analyze food description" }, { status: 500 });
  }
}
