import { cacheLife } from "next/cache";
import { guests as defaultGuests, type Guest } from "@/data/guests";
import { getHeroState, type HeroState } from "@/lib/hero";

export async function getHeroSnapshot(
  list: Guest[] = defaultGuests,
): Promise<{ now: number; state: HeroState }> {
  "use cache";
  cacheLife("max");

  const now = Date.now();
  return { now, state: getHeroState(now, list) };
}
