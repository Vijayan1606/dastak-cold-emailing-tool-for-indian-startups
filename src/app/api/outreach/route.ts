import { NextRequest, NextResponse } from "next/server";
import { readOutreachRecords, upsertOutreachRecord } from "@/lib/outreachStore";
import { OutreachStatus } from "@/lib/types";

export async function GET() {
  const records = await readOutreachRecords();
  return NextResponse.json({ records });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const founderId = String(body.founderId || "").trim();
    if (!founderId) {
      return NextResponse.json({ error: "founderId is required" }, { status: 400 });
    }

    const allowedStatuses: OutreachStatus[] = [
      "not_started",
      "drafted",
      "test_sent",
      "follow_up",
      "replied",
    ];
    const status: OutreachStatus = allowedStatuses.includes(body.status)
      ? body.status
      : "drafted";

    const records = await upsertOutreachRecord({
      founderId,
      founderName: String(body.founderName || ""),
      startup: String(body.startup || ""),
      domain: String(body.domain || ""),
      role: String(body.role || ""),
      city: String(body.city || ""),
      status,
      subject: String(body.subject || ""),
      body: String(body.body || ""),
      testRecipient: body.testRecipient ? String(body.testRecipient) : undefined,
      etherealPreviewUrl: body.etherealPreviewUrl
        ? String(body.etherealPreviewUrl)
        : undefined,
      sentMode: body.sentMode,
      notes: String(body.notes || ""),
      updatedAt: new Date().toISOString(),
    });

    return NextResponse.json({ records });
  } catch (err) {
    console.error("Outreach update error:", err);
    return NextResponse.json(
      { error: "Failed to save outreach record." },
      { status: 500 }
    );
  }
}
