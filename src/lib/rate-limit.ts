/**
 * Small in-memory limit. Each server instance keeps its own count, which is enough to slow down
 * casual abuse. For heavy traffic, replace this with a shared store or your host's firewall rules.
 */
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, limit = 5, windowMs = 10 * 60_000, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (hits.size > 5000) hits.clear();
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }
  hits.set(key, [...recent, now]);
  return false;
}
