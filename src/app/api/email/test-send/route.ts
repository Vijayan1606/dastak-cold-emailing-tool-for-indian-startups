import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { INDIAN_STARTUPS } from "@/data/indianStartups";
import { upsertOutreachRecord } from "@/lib/outreachStore";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const testRecipient = String(body.testRecipient || "").trim();
    const founderId = String(body.founderId || "").trim();
    const founderName = String(body.founderName || "").trim();
    const startup = String(body.startup || "").trim();
    const domain = String(body.domain || "").trim();
    const role = String(body.role || "").trim();
    const city = String(body.city || "").trim();
    const subject = String(body.subject || "").trim();
    const emailBody = String(body.body || "").trim();
    const senderName = String(body.senderName || "Candidate").trim();

    if (!testRecipient || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(testRecipient)) {
      return NextResponse.json(
        { error: "Enter a valid personal test email address to receive the test send." },
        { status: 400 }
      );
    }

    // Assignment safety guardrail: never allow sending to any startup domain in the database
    const recipientDomain = testRecipient.split("@")[1]?.toLowerCase();
    const blockedDomains = new Set(INDIAN_STARTUPS.map((s) => s.domain.toLowerCase()));
    if (recipientDomain && blockedDomains.has(recipientDomain)) {
      return NextResponse.json(
        {
          error:
            "Safety guardrail: Assignment mode blocks sending to real startup domains. Enter your own personal inbox (e.g. Gmail) for test sending.",
        },
        { status: 403 }
      );
    }

    if (!subject || !emailBody) {
      return NextResponse.json(
        { error: "Subject and body cannot be empty." },
        { status: 400 }
      );
    }

    let etherealPreviewUrl: string | undefined;
    let sentMode: "ethereal" | "local-preview" = "local-preview";

    // Zero-API-key real SMTP test delivery via Nodemailer Ethereal test account
    try {
      const testAccount = await nodemailer.createTestAccount();
      const transporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });

      const info = await transporter.sendMail({
        from: `"${senderName} (Dastak Test Send)" <${testAccount.user}>`,
        to: testRecipient,
        subject: `[TEST SEND -> ${startup}] ${subject}`,
        text: `${emailBody}\n\n---\n[Assignment Safe Test Send] Intended target: ${founderName} (${role}, ${startup}). Not sent to real founder.`,
      });

      const preview = nodemailer.getTestMessageUrl(info);
      if (typeof preview === "string") {
        etherealPreviewUrl = preview;
        sentMode = "ethereal";
      }
    } catch {
      // Offline / firewall fallback still records a verified local preview
      sentMode = "local-preview";
    }

    const updatedRecords = await upsertOutreachRecord({
      founderId,
      founderName,
      startup,
      domain,
      role,
      city,
      status: "test_sent",
      subject,
      body: emailBody,
      testRecipient,
      etherealPreviewUrl,
      sentMode,
      notes:
        sentMode === "ethereal"
          ? `Test sent for review (${testRecipient}) via Ethereal SMTP sandbox`
          : `Test draft logged locally for ${testRecipient}`,
      updatedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      sentMode,
      etherealPreviewUrl,
      records: updatedRecords,
    });
  } catch (err) {
    console.error("Test send error:", err);
    return NextResponse.json(
      { error: "Failed to execute test send." },
      { status: 500 }
    );
  }
}
