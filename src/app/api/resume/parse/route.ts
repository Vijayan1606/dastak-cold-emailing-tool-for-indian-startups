import { NextRequest, NextResponse } from "next/server";
import { extractText } from "unpdf";
import { extractUserFacts } from "@/lib/resumeParser";

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file") as File | null;
      const outsideActivitiesText =
        (formData.get("outsideActivitiesText") as string) || "";
      const fullName = (formData.get("fullName") as string) || "";
      const email = (formData.get("email") as string) || "";
      const targetRole = (formData.get("targetRole") as string) || "";
      const preferredCitiesRaw =
        (formData.get("preferredCities") as string) || "";
      const preferredSectorsRaw =
        (formData.get("preferredSectors") as string) || "";

      let rawResumeText = (formData.get("rawResumeText") as string) || "";
      let resumeFileName: string | undefined;

      if (file) {
        resumeFileName = file.name;
        const lowerName = file.name.toLowerCase();
        const bytes = new Uint8Array(await file.arrayBuffer());

        if (lowerName.endsWith(".pdf")) {
          const result = await extractText(bytes, { mergePages: true });
          rawResumeText = result.text || "";
        } else {
          rawResumeText = new TextDecoder("utf-8").decode(bytes);
        }
      }

      if (!rawResumeText.trim() && !outsideActivitiesText.trim()) {
        return NextResponse.json(
          { error: "Please upload a readable PDF/TXT resume or paste your background." },
          { status: 400 }
        );
      }

      const profile = extractUserFacts({
        fullName,
        email,
        resumeFileName,
        rawResumeText,
        outsideActivitiesText,
        targetRole,
        preferredCities: preferredCitiesRaw
          ? preferredCitiesRaw.split(",").map((s) => s.trim()).filter(Boolean)
          : [],
        preferredSectors: preferredSectorsRaw
          ? preferredSectorsRaw.split(",").map((s) => s.trim()).filter(Boolean)
          : [],
      });

      return NextResponse.json({ profile });
    }

    const body = await req.json();
    const profile = extractUserFacts({
      fullName: body.fullName,
      email: body.email,
      resumeFileName: body.resumeFileName,
      rawResumeText: body.rawResumeText || "",
      outsideActivitiesText: body.outsideActivitiesText || "",
      targetRole: body.targetRole,
      preferredCities: body.preferredCities,
      preferredSectors: body.preferredSectors,
    });

    return NextResponse.json({ profile });
  } catch (err) {
    console.error("Resume parse error:", err);
    return NextResponse.json(
      { error: "Could not parse the resume. Try a text-based PDF or paste your resume text." },
      { status: 500 }
    );
  }
}
