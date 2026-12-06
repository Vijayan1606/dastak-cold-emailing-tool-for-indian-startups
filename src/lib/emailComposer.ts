import { EmailDraft, RankedFounder, UserBackground } from "@/lib/types";

export type DraftTone = "shared-roots" | "builder-pitch" | "concise-ask";

export function composeGroundedEmail(
  user: UserBackground,
  founder: RankedFounder,
  tone: DraftTone = "shared-roots"
): EmailDraft {
  const firstName = founder.firstName;
  const userFirstName = user.fullName.split(" ")[0] || user.fullName;
  const almaReason = founder.reasons.find((r) => r.category === "Alma Mater");
  const companyReason = founder.reasons.find((r) => r.category === "Past Company");
  const skillReason = founder.reasons.find(
    (r) => r.category === "Shared Skill / Stack"
  );
  const interestReason = founder.reasons.find(
    (r) => r.category === "Community & Interest"
  );

  const groundingFacts: string[] = [];
  const rawHighlight = user.extracted.highlights[0]?.replace(/\.$/, "").trim();
  const stackFallback =
    user.extracted.skills.length > 0
      ? `built full-stack projects with ${user.extracted.skills.slice(0, 3).join(", ")}`
      : `shipped product-focused full-stack web apps`;

  // Format proof point naturally whether it starts with a verb ("Shipped...") or noun
  const formatProofSentence = (highlight?: string) => {
    if (!highlight) return `Recently, I ${stackFallback}.`;
    if (/^(built|shipped|created|led|launched|scaled|engineered|won|designed|developed|automated|published)\b/i.test(highlight)) {
      return `Recently, I ${highlight.charAt(0).toLowerCase()}${highlight.slice(1)}.`;
    }
    return `Recently, I worked on ${highlight.charAt(0).toLowerCase()}${highlight.slice(1)}.`;
  };

  // Opening hook grounded strictly in verified overlaps
  let opener = "";
  let angleUsed = "Builder Fit";

  if (tone === "shared-roots" && almaReason) {
    opener = `Fellow ${almaReason.label} builder here — I've been following what you're building at ${founder.startup} and wanted to reach out directly.`;
    angleUsed = `Shared ${almaReason.label}`;
    groundingFacts.push(`Education overlap: ${almaReason.label}`);
  } else if (tone === "shared-roots" && companyReason) {
    opener = `Having spent time at ${companyReason.label.replace(/^Ex-/, "")}, I've admired how you've carried that product rigor into ${founder.startup}.`;
    angleUsed = companyReason.label;
    groundingFacts.push(`Company overlap: ${companyReason.label}`);
  } else if (interestReason) {
    opener = `I've been deep in ${interestReason.label.toLowerCase()} and following ${founder.startup}'s work (${founder.whatTheyBuild.replace(/\.$/, "")}).`;
    angleUsed = interestReason.label;
    groundingFacts.push(`Shared interest: ${interestReason.label}`);
  } else {
    opener = `I've been following ${founder.startup} in ${founder.city} — especially your focus on ${founder.sector.toLowerCase()}.`;
    angleUsed = `${founder.sector} Focus`;
  }

  if (skillReason) {
    groundingFacts.push(`Stack overlap: ${skillReason.label}`);
  }
  if (rawHighlight) {
    groundingFacts.push(`User proof point: ${rawHighlight}`);
  }

  const proofLine = formatProofSentence(rawHighlight);
  const stackLine = skillReason
    ? `I work primarily with ${skillReason.label}. ${proofLine}`
    : proofLine;

  let subject = "";
  let body = "";

  if (tone === "concise-ask") {
    subject = `${user.targetRole} — ${founder.startup}${
      almaReason ? ` (${almaReason.label})` : ""
    }`;
    body = [
      `Hi ${firstName},`,
      "",
      opener,
      "",
      `${stackLine} Given ${founder.startup}'s stage (${founder.stage}), I'd love to contribute as a ${user.targetRole}.`,
      "",
      `Attached my resume — open to a quick 15-min chat or sharing a small teardown relevant to ${founder.startup}?`,
      "",
      `Best,`,
      user.fullName,
    ].join("\n");
  } else if (tone === "builder-pitch") {
    subject = `Building with ${skillReason?.label || founder.sector} for ${founder.startup}`;
    body = [
      `Hi ${firstName},`,
      "",
      opener,
      "",
      `${stackLine} What drew me to ${founder.startup} specifically: ${founder.whyWorkHere}`,
      "",
      `I'm looking for a ${user.targetRole} role where I can own end-to-end product engineering and ship fast with the founding team.`,
      "",
      `Would love to share my resume and send over a short product/code idea for ${founder.startup} if you're open to it.`,
      "",
      `Best,`,
      `${userFirstName} (${user.fullName})`,
    ].join("\n");
  } else {
    subject = almaReason
      ? `${almaReason.label} -> ${founder.startup} (${user.targetRole})`
      : `${user.targetRole} interest — ${founder.startup}`;
    body = [
      `Hi ${firstName},`,
      "",
      opener,
      "",
      stackLine,
      "",
      `I'm exploring ${user.targetRole} roles in ${founder.city === "Bengaluru" || user.preferredCities.includes(founder.city) ? founder.city : "India's early-stage ecosystem"}, and ${founder.startup} is at the top of my list — ${founder.whyWorkHere}`,
      "",
      `Happy to keep this brief (resume attached). Would you be open to a quick 15-min chat next week?`,
      "",
      `Thanks,`,
      user.fullName,
    ].join("\n");
  }

  return {
    founderId: founder.id,
    subject,
    body,
    angleUsed,
    groundingFacts:
      groundingFacts.length > 0
        ? groundingFacts
        : [`Curated startup match: ${founder.startup} (${founder.city})`],
    generatedBy: "grounded-composer",
    updatedAt: new Date().toISOString(),
  };
}

export function buildOllamaRefinementPrompt(
  user: UserBackground,
  founder: RankedFounder,
  draft: EmailDraft
): string {
  return `You are editing a cold email from a job/internship candidate to an Indian startup founder.
STRICT RULES:
1. Only use facts explicitly listed below. Do NOT invent metrics, degrees, companies, or claims.
2. Keep the email under 130 words, warm, direct, and founder-friendly.
3. Return strictly JSON with keys "subject" and "body".

Candidate: ${user.fullName}
Target Role: ${user.targetRole}
Candidate Education: ${user.extracted.education.join(", ") || "Not specified"}
Candidate Skills: ${user.extracted.skills.join(", ") || "Full-stack engineering"}
Candidate Highlights: ${user.extracted.highlights.join(" | ") || user.outsideActivitiesText}

Founder: ${founder.founderName} (${founder.role} at ${founder.startup}, ${founder.city})
Founder Education: ${founder.degree}
Founder Past Companies: ${founder.pastCompanies.join(", ")}
What ${founder.startup} builds: ${founder.whatTheyBuild}
Verified Shared Connections: ${founder.reasons.map((r) => r.label).join(", ")}

Current Draft Subject: ${draft.subject}
Current Draft Body:
${draft.body}`;
}
