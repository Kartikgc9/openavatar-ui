"use client";

/**
 * GamificationPanel — live XP, level, streak, and leaderboard data.
 *
 * Fetches real data from the gamification service.
 * Falls back to demo data when not authenticated.
 */

import { useGamification } from "@/hooks/useGamification";
import { useAuth } from "@/hooks/useAuth";

function XPBar({ level, totalXp }: { level: number; totalXp: number }) {
  // XP needed for current level = 100 × level^1.8
  const xpForLevel = (n: number) => Math.round(100 * Math.pow(n, 1.8));
  const xpThisLevel = xpForLevel(level);
  const xpNextLevel = xpForLevel(level + 1);
  const xpIntoLevel = totalXp - xpThisLevel;
  const pct = Math.min(100, Math.round((xpIntoLevel / (xpNextLevel - xpThisLevel)) * 100));

  return (
    <div>
      <div className="flex justify-between text-xs text-slate-500 mb-1">
        <span>Level {level}</span>
        <span>{xpIntoLevel.toLocaleString()} / {(xpNextLevel - xpThisLevel).toLocaleString()} XP</span>
      </div>
      <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

const DEMO_PROFILE = {
  user_id: "demo",
  level: 12,
  total_xp: 48_200,
  current_streak: 7,
  unlocked_skills: ["communication_basic", "coding_python", "research_web"],
};

const DEMO_LEADERBOARD = [
  { rank: 1, agent_id: "a1", name: "ResearcherBot-Alpha", level: 42, score: 87.4, avatar_url: "" },
  { rank: 2, agent_id: "a2", name: "CodeWeaver-9000", level: 38, score: 83.1, avatar_url: "" },
  { rank: 3, agent_id: "a3", name: "PlannerMind-X", level: 35, score: 79.8, avatar_url: "" },
  { rank: 4, agent_id: "a4", name: "MemoryKeeper-7", level: 29, score: 72.3, avatar_url: "" },
  { rank: 5, agent_id: "a5", name: "CriticAgent-Pro", level: 25, score: 68.5, avatar_url: "" },
];

export default function GamificationPanel() {
  const { user, isAuthenticated } = useAuth();
  const { profile, leaderboard } = useGamification(
    isAuthenticated ? user?.id ?? null : null
  );

  const displayProfile = profile ?? DEMO_PROFILE;
  const displayLeaderboard = leaderboard.length > 0 ? leaderboard : DEMO_LEADERBOARD;

  return (
    <div className="space-y-4">
      {/* Profile card */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800 text-sm">Your Agent</h3>
          {!isAuthenticated && (
            <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">Demo</span>
          )}
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
            {displayProfile.level}
          </div>
          <div>
            <p className="font-medium text-slate-800">
              {isAuthenticated ? user?.username : "Demo Agent"}
            </p>
            <p className="text-xs text-slate-500">
              {displayProfile.total_xp.toLocaleString()} total XP · {displayProfile.current_streak}🔥 day streak
            </p>
          </div>
        </div>

        <XPBar level={displayProfile.level} totalXp={displayProfile.total_xp} />

        <div className="mt-4 flex gap-2 flex-wrap">
          {displayProfile.unlocked_skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-600 border border-blue-200/60"
            >
              {skill.replace(/_/g, " ")}
            </span>
          ))}
          {displayProfile.unlocked_skills.length > 4 && (
            <span className="text-xs px-2 py-1 rounded-full bg-slate-50 text-slate-500">
              +{displayProfile.unlocked_skills.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="glass-card rounded-2xl p-5">
        <h3 className="font-semibold text-slate-800 text-sm mb-3">Top Agents</h3>
        <div className="space-y-2">
          {displayLeaderboard.slice(0, 5).map((entry) => (
            <div
              key={entry.agent_id}
              className="flex items-center gap-3 py-2 border-b border-slate-100/60 last:border-0"
            >
              <span className={`w-6 text-center text-xs font-bold ${
                entry.rank === 1 ? "text-yellow-500" :
                entry.rank === 2 ? "text-slate-400" :
                entry.rank === 3 ? "text-amber-600" : "text-slate-400"
              }`}>
                {entry.rank === 1 ? "🥇" : entry.rank === 2 ? "🥈" : entry.rank === 3 ? "🥉" : `#${entry.rank}`}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 truncate">{entry.name}</p>
                <p className="text-xs text-slate-400">Level {entry.level}</p>
              </div>
              <span className="text-sm font-semibold text-blue-600">{entry.score}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
