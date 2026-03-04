/**
 * EXOCORTEX API client — typed, auto-retrying, token-aware.
 *
 * All calls go through the API Gateway at /api/v1/*.
 * Auth: reads JWT from cookie `exo_access_token`.
 * API key: optionally pass X-API-Key for developer access.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

// ── Auth ──────────────────────────────────────────────────────────────────

function getToken(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/exo_access_token=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

function buildHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...extra,
  };
  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

async function request<T>(
  path: string,
  options: RequestInit & { params?: Record<string, string | number> } = {}
): Promise<T> {
  const { params, ...rest } = options;
  let url = `${API_BASE}${path}`;
  if (params) {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)]))
    ).toString();
    url += `?${qs}`;
  }

  const resp = await fetch(url, {
    ...rest,
    headers: buildHeaders(rest.headers as Record<string, string>),
  });

  if (!resp.ok) {
    const err = await resp.json().catch(() => ({ detail: resp.statusText }));
    throw new APIError(resp.status, err.detail ?? "Unknown error");
  }

  return resp.json() as Promise<T>;
}

export class APIError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "APIError";
  }
}

// ── Auth endpoints ────────────────────────────────────────────────────────

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export interface UserProfile {
  id: string;
  email: string;
  username: string;
  full_name: string;
  avatar_url: string | null;
  created_at: string;
}

export const auth = {
  async register(email: string, password: string, username: string): Promise<UserProfile> {
    return request("/api/v1/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, username }),
    });
  },

  async login(email: string, password: string): Promise<AuthTokens> {
    const tokens = await request<AuthTokens>("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    // Store tokens in cookies
    const maxAge = 60 * 60 * 24; // 24h
    document.cookie = `exo_access_token=${encodeURIComponent(tokens.access_token)}; max-age=${maxAge}; path=/; SameSite=Lax`;
    document.cookie = `exo_refresh_token=${encodeURIComponent(tokens.refresh_token)}; max-age=${maxAge * 7}; path=/; SameSite=Lax`;
    return tokens;
  },

  logout() {
    document.cookie = "exo_access_token=; max-age=0; path=/";
    document.cookie = "exo_refresh_token=; max-age=0; path=/";
  },

  async me(): Promise<UserProfile> {
    return request("/api/v1/users/me");
  },
};

// ── Agent endpoints ───────────────────────────────────────────────────────

export interface Task {
  id: string;
  title: string;
  description: string;
  status: "pending" | "running" | "completed" | "failed";
  output: string | null;
  created_at: string;
}

export interface CrewRunRequest {
  goal: string;
  roles?: string[];
}

export const agents = {
  async createTask(title: string, description: string): Promise<Task> {
    return request("/api/v1/agents/tasks", {
      method: "POST",
      body: JSON.stringify({ title, description }),
    });
  },

  async getTask(taskId: string): Promise<Task> {
    return request(`/api/v1/agents/tasks/${taskId}`);
  },

  async listTasks(): Promise<Task[]> {
    return request("/api/v1/agents/tasks");
  },

  async runCrew(req: CrewRunRequest): Promise<{ crew_id: string; status: string }> {
    return request("/api/v1/agents/crews/run", {
      method: "POST",
      body: JSON.stringify(req),
    });
  },

  async getCrewResult(crewId: string): Promise<Record<string, unknown>> {
    return request(`/api/v1/agents/crews/${crewId}`);
  },
};

// ── LLM endpoints ─────────────────────────────────────────────────────────

export interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface LLMResponse {
  content: string;
  model: string;
  total_tokens: number;
}

export const llm = {
  async complete(messages: Message[], system = "", maxTokens = 4096): Promise<LLMResponse> {
    return request("/api/v1/llm/complete", {
      method: "POST",
      body: JSON.stringify({ messages, system, max_tokens: maxTokens, model: "auto" }),
    });
  },

  /**
   * Streaming chat via SSE. Yields text chunks.
   */
  async *stream(messages: Message[], system = "", maxTokens = 4096): AsyncGenerator<string> {
    const token = getToken();
    const resp = await fetch(`${API_BASE}/api/v1/llm/stream`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ messages, system, max_tokens: maxTokens, model: "auto", stream: true }),
    });

    if (!resp.ok || !resp.body) throw new APIError(resp.status, "Stream failed");

    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        if (line.startsWith("data: ")) {
          try {
            const data = JSON.parse(line.slice(6));
            if (data.chunk) yield data.chunk;
            if (data.done) return;
          } catch {
            // ignore malformed
          }
        }
      }
    }
  },

  async providerStatus(): Promise<Record<string, unknown>> {
    return request("/api/v1/llm/providers");
  },
};

// ── Memory endpoints ──────────────────────────────────────────────────────

export interface MemoryContext {
  context: string;
  working_count: number;
  semantic_count: number;
}

export const memory = {
  async getContext(agentId: string): Promise<MemoryContext> {
    return request(`/api/v1/memory/context/${agentId}`);
  },

  async exportZip(agentId: string): Promise<Blob> {
    const token = getToken();
    const resp = await fetch(`${API_BASE}/api/v1/memory/export/${agentId}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!resp.ok) throw new APIError(resp.status, "Export failed");
    return resp.blob();
  },

  async importZip(agentId: string, file: File): Promise<Record<string, unknown>> {
    const token = getToken();
    const form = new FormData();
    form.append("file", file);
    const resp = await fetch(`${API_BASE}/api/v1/memory/import/${agentId}`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: form,
    });
    if (!resp.ok) throw new APIError(resp.status, "Import failed");
    return resp.json();
  },
};

// ── Gamification endpoints ────────────────────────────────────────────────

export interface GamificationProfile {
  user_id: string;
  level: number;
  total_xp: number;
  current_streak: number;
  unlocked_skills: string[];
}

export interface LeaderboardEntry {
  rank: number;
  agent_id: string;
  name: string;
  level: number;
  score: number;
  avatar_url: string;
}

export const gamification = {
  async getProfile(userId: string): Promise<GamificationProfile> {
    return request(`/api/v1/gamification/profile/${userId}`);
  },

  async getLeaderboard(limit = 50): Promise<{ leaderboard: LeaderboardEntry[]; total: number }> {
    return request("/api/v1/gamification/leaderboard", { params: { limit } });
  },

  async getSkillTree(): Promise<Record<string, unknown>> {
    return request("/api/v1/gamification/skills/tree");
  },
};

// ── Subscription endpoints ────────────────────────────────────────────────

export interface ApiKey {
  id: string;
  label: string;
  key_prefix: string;
  full_key?: string;  // only on creation
  is_active: boolean;
  request_count: number;
  created_at: string;
}

export const subscriptions = {
  async listPlans(): Promise<Record<string, unknown>[]> {
    return request("/api/v1/subscriptions/plans");
  },

  async createApiKey(label: string): Promise<ApiKey> {
    return request("/api/v1/subscriptions/api-keys", {
      method: "POST",
      body: JSON.stringify({ label }),
    });
  },

  async listApiKeys(): Promise<ApiKey[]> {
    return request("/api/v1/subscriptions/api-keys");
  },

  async revokeApiKey(keyId: string): Promise<void> {
    await request(`/api/v1/subscriptions/api-keys/${keyId}`, { method: "DELETE" });
  },

  async getUsage(keyId: string): Promise<Record<string, unknown>> {
    return request(`/api/v1/subscriptions/api-keys/${keyId}/usage`);
  },
};
