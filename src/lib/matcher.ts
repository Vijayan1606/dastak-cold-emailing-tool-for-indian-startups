import {
  FounderStartupRecord,
  MatchReason,
  RankedFounder,
  UserBackground,
} from "@/lib/types";

function normalizeToken(value: string): string {
  return value.trim().toLowerCase();
}

function shareCollegeNetwork(userEdu: string[], founderEdu: string[]): {
  exact: string[];
  network: string | null;
} {
  const exact: string[] = [];
  for (const u of userEdu) {
    for (const f of founderEdu) {
      const ul = normalizeToken(u);
      const fl = normalizeToken(f);
      if (ul === fl || ul.includes(fl) || fl.includes(ul)) {
        exact.push(f);
      }
    }
  }

  if (exact.length > 0) {
    return { exact: Array.from(new Set(exact)), network: null };
  }

  const hasUserIIT = userEdu.some((e) => /\biit\b/i.test(e));
  const hasFounderIIT = founderEdu.some((e) => /\biit\b/i.test(e));
  if (hasUserIIT && hasFounderIIT) {
    return { exact: [], network: "IIT Alumni Network" };
  }

  const hasUserNIT = userEdu.some((e) => /\bnit\b/i.test(e));
  const hasFounderNIT = founderEdu.some((e) => /\bnit\b/i.test(e));
  if (hasUserNIT && hasFounderNIT) {
    return { exact: [], network: "NIT Alumni Network" };
  }

  const hasUserBITS = userEdu.some((e) => /\bbits\b/i.test(e));
  const hasFounderBITS = founderEdu.some((e) => /\bbits\b/i.test(e));
  if (hasUserBITS && hasFounderBITS) {
    return { exact: [], network: "BITS Pilani Network" };
  }

  return { exact: [], network: null };
}

function buildWhySummary(
  founder: FounderStartupRecord,
  reasons: MatchReason[]
): string {
  if (reasons.length === 0) {
    return `${founder.startup} is building ${founder.whatTheyBuild.toLowerCase()} in ${founder.city}.`;
  }
  const topLabels = reasons.slice(0, 3).map((r) => r.label);
  return `Matched via ${topLabels.join(" · ")} — ${founder.whyWorkHere}`;
}

export function rankFoundersForUser(
  user: UserBackground,
  startups: FounderStartupRecord[]
): RankedFounder[] {
  const userSkillsSet = new Set(user.extracted.skills.map(normalizeToken));
  const userCompaniesSet = new Set(
    user.extracted.pastCompanies.map(normalizeToken)
  );
  const userInterestsSet = new Set(user.extracted.interests.map(normalizeToken));
  const userCitiesSet = new Set(
    [...user.preferredCities, ...user.extracted.cities].map(normalizeToken)
  );
  const userSectorsSet = new Set(user.preferredSectors.map(normalizeToken));

  const corpusLower = `${user.rawResumeText} ${user.outsideActivitiesText} ${user.targetRole}`.toLowerCase();

  const scored = startups.map((founder) => {
    const reasons: MatchReason[] = [];
    let rawScore = 18; // Baseline pool relevance (curated Indian startups)

    // 1. Alma mater / college network
    const collegeMatch = shareCollegeNetwork(
      user.extracted.education,
      founder.education
    );
    if (collegeMatch.exact.length > 0) {
      rawScore += 28;
      reasons.push({
        category: "Alma Mater",
        label: collegeMatch.exact[0],
        weight: 28,
      });
    } else if (collegeMatch.network) {
      rawScore += 14;
      reasons.push({
        category: "Alma Mater",
        label: collegeMatch.network,
        weight: 14,
      });
    }

    // 2. Past company overlap
    const sharedCompanies = founder.pastCompanies.filter((company) =>
      userCompaniesSet.has(normalizeToken(company))
    );
    if (sharedCompanies.length > 0) {
      rawScore += 24;
      reasons.push({
        category: "Past Company",
        label: `Ex-${sharedCompanies[0]}`,
        weight: 24,
      });
    }

    // 3. Skill / tech stack overlap
    const sharedSkills = founder.techStackAndSkills.filter(
      (skill) =>
        userSkillsSet.has(normalizeToken(skill)) ||
        corpusLower.includes(normalizeToken(skill))
    );
    if (sharedSkills.length > 0) {
      const skillBonus = Math.min(28, sharedSkills.length * 6);
      rawScore += skillBonus;
      reasons.push({
        category: "Shared Skill / Stack",
        label: sharedSkills.slice(0, 2).join(" + "),
        weight: skillBonus,
      });
    }

    // 4. Community & interest overlap
    const sharedInterests = founder.interestsAndCommunities.filter(
      (interest) =>
        userInterestsSet.has(normalizeToken(interest)) ||
        corpusLower.includes(normalizeToken(interest))
    );
    if (sharedInterests.length > 0) {
      const interestBonus = Math.min(16, sharedInterests.length * 6);
      rawScore += interestBonus;
      reasons.push({
        category: "Community & Interest",
        label: sharedInterests[0],
        weight: interestBonus,
      });
    }

    // 5. Sector preference or inferred sector fit
    const sectorMatchesPreference =
      userSectorsSet.has(normalizeToken(founder.sector)) ||
      (founder.sector === "AI & Agents" && /\b(ai|llm|agent|ml|gpt)\b/i.test(corpusLower)) ||
      (founder.sector === "DevTools & Open Source" && /\b(open source|sdk|cli|api|devtools)\b/i.test(corpusLower)) ||
      (founder.sector === "Fintech & Payments" && /\b(fintech|upi|payments|banking|finance)\b/i.test(corpusLower));

    if (sectorMatchesPreference) {
      rawScore += 12;
      reasons.push({
        category: "Sector Fit",
        label: founder.sector,
        weight: 12,
      });
    }

    // 6. City preference match
    if (userCitiesSet.has(normalizeToken(founder.city))) {
      rawScore += 9;
      reasons.push({
        category: "City Match",
        label: founder.city,
        weight: 9,
      });
    }

    // 7. Early-stage founding-engineer affinity bonus
    if (founder.stage.startsWith("Seed")) {
      rawScore += 4;
    } else if (founder.stage === "Series A") {
      rawScore += 2;
    }

    reasons.sort((a, b) => b.weight - a.weight);

    const matchScore = Math.max(25, Math.min(98, rawScore));
    const primaryConnection =
      reasons[0]?.label || `${founder.sector} · ${founder.city}`;

    return {
      ...founder,
      rank: 0,
      matchScore,
      primaryConnection,
      reasons,
      whyRelevantSummary: buildWhySummary(founder, reasons),
    };
  });

  scored.sort((a, b) => {
    if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
    return b.foundedYear - a.foundedYear;
  });

  return scored.map((item, idx) => ({
    ...item,
    rank: idx + 1,
  }));
}
