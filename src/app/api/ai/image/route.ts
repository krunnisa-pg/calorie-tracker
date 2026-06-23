import { NextRequest, NextResponse } from "next/server";
import { analyzeImage } from "@/lib/gemini";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic"];

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("image");

  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "image field is required" }, { status: 400 });
  }

  if (!ALLOWED_MIME_TYPES.includes((file as File).type)) {
    return NextResponse.json(
      { error: `Unsupported image type. Allowed: ${ALLOWED_MIME_TYPES.join(", ")}` },
      { status: 415 }
    );
  }

  try {
    const arrayBuffer = await (file as File).arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const result = await analyzeImage(base64, (file as File).type);
    return NextResponse.json(result);
  } catch (err) {
    console.error("Gemini image analysis failed:", err);
    return NextResponse.json({ error: "Failed to analyze meal image" }, { status: 500 });
  }
}
