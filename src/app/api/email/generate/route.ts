import { NextRequest, NextResponse } from "next/server";
import {
  buildOllamaRefinementPrompt,
  composeGroundedEmail,
  DraftTone,
} from "@/lib/emailComposer";
import { RankedFounder, UserBackground } from "@/lib/types";

async function tryOllamaRefine(
  prompt: string,
  modelName = "llama3.2"
): Promise<{ subject: string; body: string } | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);

    const res = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: modelName,
        prompt,
        stream: false,
        format: "json",
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) return null;
    const data = await res.json();
    const parsed = JSON.parse(data.response || "{}");
    if (typeof parsed.subject === "string" && typeof parsed.body === "string") {
      return { subject: parsed.subject, body: parsed.body };
    }
    return null;
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const profile: UserBackground | undefined = body.profile;
    const founder: RankedFounder | undefined = body.founder;
    const tone: DraftTone = body.tone || "shared-roots";
    const useOllama = Boolean(body.useOllama);
    const ollamaModel = typeof body.ollamaModel === "string" ? body.ollamaModel : "llama3.2";

    if (!profile || !founder) {
      return NextResponse.json(
        { error: "Missing profile or founder context." },
        { status: 400 }
      );
    }

    const baseDraft = composeGroundedEmail(profile, founder, tone);

    if (useOllama) {
      const prompt = buildOllamaRefinementPrompt(profile, founder, baseDraft);
      const refined = await tryOllamaRefine(prompt, ollamaModel);
      if (refined) {
        return NextResponse.json({
          draft: {
            ...baseDraft,
            subject: refined.subject,
            body: refined.body,
            generatedBy: "ollama-local",
            updatedAt: new Date().toISOString(),
          },
          ollamaUsed: true,
        });
      }
    }

    return NextResponse.json({
      draft: baseDraft,
      ollamaUsed: false,
    });
  } catch (err) {
    console.error("Email draft error:", err);
    return NextResponse.json(
      { error: "Failed to generate email draft." },
      { status: 500 }
    );
  }
}
