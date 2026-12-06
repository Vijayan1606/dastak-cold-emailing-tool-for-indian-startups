import { NextRequest, NextResponse } from "next/server";
import dns from "dns/promises";
import { MxVerificationResult } from "@/lib/types";

function detectMailProvider(exchanges: string[]): string {
  const joined = exchanges.join(" ").toLowerCase();
  if (joined.includes("google") || joined.includes("aspmx")) {
    return "Google Workspace";
  }
  if (joined.includes("outlook") || joined.includes("protection.outlook")) {
    return "Microsoft 365";
  }
  if (joined.includes("zoho")) {
    return "Zoho Mail";
  }
  if (joined.includes("mimecast") || joined.includes("pphosted")) {
    return "Enterprise Secure Gateway";
  }
  if (joined.includes("amazonses") || joined.includes("mailgun") || joined.includes("sendgrid")) {
    return "Cloud Email Relay";
  }
  return exchanges.length > 0 ? "Custom Domain MX" : "No MX Found";
}

function buildPatternPermutations(
  firstName: string,
  lastName: string,
  domain: string
): string[] {
  const first = firstName.trim().toLowerCase().replace(/[^a-z]/g, "");
  const last = lastName.trim().toLowerCase().replace(/[^a-z]/g, "");
  const f = first.slice(0, 1);

  return [
    `${first}@${domain}`,
    `${first}.${last}@${domain}`,
    `${f}${last}@${domain}`,
    `${first}_${last}@${domain}`,
  ];
}

async function resolveMxWithFallback(
  domain: string
): Promise<{ exchange: string; priority: number }[]> {
  try {
    const records = await dns.resolveMx(domain);
    if (records.length > 0) {
      return records
        .map((r) => ({ exchange: r.exchange, priority: r.priority }))
        .sort((a, b) => a.priority - b.priority);
    }
  } catch {
    // Fall back to zero-key public DNS-over-HTTPS (Google Public DNS)
  }

  try {
    const res = await fetch(
      `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`,
      { signal: AbortSignal.timeout(5000) }
    );
    if (!res.ok) return [];
    const data = await res.json();
    const answers: { data?: string; type?: number }[] = data.Answer || [];
    return answers
      .filter((a) => a.type === 15 && typeof a.data === "string")
      .map((a) => {
        const parts = String(a.data).trim().split(/\s+/);
        return {
          priority: Number(parts[0]) || 10,
          exchange: (parts[1] || "").replace(/\.$/, ""),
        };
      })
      .filter((r) => Boolean(r.exchange))
      .sort((a, b) => a.priority - b.priority);
  } catch {
    return [];
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const domain = String(body.domain || "").trim().toLowerCase();
    const firstName = String(body.firstName || "founder");
    const lastName = String(body.lastName || "name");
    const recommendedPatternTemplate = String(
      body.emailPattern || "{first}@{domain}"
    );

    if (!domain || !domain.includes(".")) {
      return NextResponse.json({ error: "Invalid domain" }, { status: 400 });
    }

    const mxRecords = await resolveMxWithFallback(domain);
    const hasMx = mxRecords.length > 0;
    const provider = detectMailProvider(mxRecords.map((m) => m.exchange));
    const candidatePatterns = buildPatternPermutations(firstName, lastName, domain);

    const first = firstName.trim().toLowerCase().replace(/[^a-z]/g, "");
    const last = lastName.trim().toLowerCase().replace(/[^a-z]/g, "");
    const recommendedPattern = recommendedPatternTemplate
      .replace("{first}", first)
      .replace("{last}", last)
      .replace("{domain}", domain);

    const result: MxVerificationResult = {
      domain,
      hasMx,
      provider,
      mxRecords: mxRecords.slice(0, 3),
      candidatePatterns,
      recommendedPattern,
      confidenceLabel: hasMx
        ? `Live DNS MX Verified (${provider})`
        : "DNS lookup offline or no MX record",
      checkedAt: new Date().toISOString(),
    };

    return NextResponse.json(result);
  } catch (err) {
    console.error("MX check error:", err);
    return NextResponse.json(
      { error: "Failed to verify domain MX records." },
      { status: 500 }
    );
  }
}
