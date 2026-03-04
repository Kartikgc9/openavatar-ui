/**
 * useGamification — live XP, level, streak, and leaderboard data.
 */

import { useState, useEffect } from "react";
import { gamification, GamificationProfile, LeaderboardEntry } from "@/lib/api";

export function useGamification(userId: string | null) {
  const [profile, setProfile] = useState<GamificationProfile | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!userId) return;
    setIsLoading(true);
    Promise.all([
      gamification.getProfile(userId),
      gamification.getLeaderboard(10),
    ])
      .then(([prof, lb]) => {
        setProfile(prof);
        setLeaderboard(lb.leaderboard);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [userId]);

  return { profile, leaderboard, isLoading };
}
