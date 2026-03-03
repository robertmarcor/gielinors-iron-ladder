import { NextRequest, NextResponse } from "next/server";
import {
  fetchHiscores,
  hiscoresSkillsToPlayerSkills,
  calculateCombatLevel,
  HiscoresError,
} from "../highscores";
import type { IronmanMode } from "../../lib/playerData";

const VALID_MODES = new Set<string>(["normal", "ironman", "hardcore", "ultimate"]);

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const username = searchParams.get("username")?.trim();
  const mode = searchParams.get("mode") ?? "ironman";

  if (!username) {
    return NextResponse.json(
      { error: "Missing required query param: username" },
      { status: 400 },
    );
  }

  if (!VALID_MODES.has(mode)) {
    return NextResponse.json(
      { error: `Invalid mode "${mode}". Must be one of: ${[...VALID_MODES].join(", ")}` },
      { status: 400 },
    );
  }

  try {
    const data = await fetchHiscores(username, mode as IronmanMode | "normal");
    return NextResponse.json({
      username: data.username,
      mode: data.mode,
      totalLevel: data.totalLevel,
      combatLevel: calculateCombatLevel(data.skills),
      skills: hiscoresSkillsToPlayerSkills(data.skills),
    });
  } catch (err) {
    if (err instanceof HiscoresError) {
      return NextResponse.json(
        { error: err.message },
        { status: err.status ?? 502 },
      );
    }
    return NextResponse.json({ error: "Unexpected error fetching hiscores." }, { status: 500 });
  }
}
