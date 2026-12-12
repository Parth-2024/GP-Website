/**
 * Simple in-memory sliding-window rate limiter for API routes.
 * Limits abusive burst submissions per client IP in a single runtime instance.
 */
interface RateLimitEntry {
  timestamps: number[];
}

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

const store = new Map<string, RateLimitEntry>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(identifier: string): RateLimitResult {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  const entry = store.get(identifier) ?? { timestamps: [] };
  const recent = entry.timestamps.filter((ts) => ts > windowStart);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldestInWindow = recent[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInWindow + WINDOW_MS - now) / 1000)
    );
    store.set(identifier, { timestamps: recent });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  recent.push(now);
  store.set(identifier, { timestamps: recent });

  // Occasional cleanup to prevent unbounded growth in long-running servers
  if (store.size > 1000) {
    for (const [key, value] of store.entries()) {
      const valid = value.timestamps.filter((ts) => ts > windowStart);
      if (valid.length === 0) {
        store.delete(key);
      } else {
        store.set(key, { timestamps: valid });
      }
    }
  }

  return {
    allowed: true,
    remaining: MAX_REQUESTS_PER_WINDOW - recent.length,
    retryAfterSeconds: 0,
  };
}
