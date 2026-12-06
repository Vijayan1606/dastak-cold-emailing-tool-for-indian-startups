import { NextRequest, NextResponse } from "next/server";
import { INDIAN_STARTUPS } from "@/data/indianStartups";
import { rankFoundersForUser } from "@/lib/matcher";
import { UserBackground } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const user: UserBackground | undefined = body.profile;

    if (!user || !user.extracted) {
      return NextResponse.json(
        { error: "Missing parsed user background." },
        { status: 400 }
      );
    }

    const ranked = rankFoundersForUser(user, INDIAN_STARTUPS);

    return NextResponse.json({
      totalPool: INDIAN_STARTUPS.length,
      ranked,
    });
  } catch (err) {
    console.error("Match ranking error:", err);
    return NextResponse.json(
      { error: "Failed to rank startups." },
      { status: 500 }
    );
  }
}
