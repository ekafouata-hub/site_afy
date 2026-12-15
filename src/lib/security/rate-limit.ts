interface RateEntry {
  count: number;
  resetAt: number;
}

const memoryStore = new Map<string, RateEntry>();

export function checkRateLimit(
  identifier: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  const current = memoryStore.get(identifier);

  if (!current || current.resetAt <= now) {
    memoryStore.set(identifier, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1, retryAfterSeconds: 0 };
  }

  if (current.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000),
    };
  }

  current.count += 1;
  memoryStore.set(identifier, current);
  return {
    allowed: true,
    remaining: maxRequests - current.count,
    retryAfterSeconds: 0,
  };
}

export function isSuspiciousSubmission(
  honeypot?: string,
  startedAt?: number
): boolean {
  if (honeypot && honeypot.trim().length > 0) {
    return true;
  }
  if (typeof startedAt === "number" && Date.now() - startedAt < 1800) {
    return true;
  }
  return false;
}

