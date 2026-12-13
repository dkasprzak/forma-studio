/**
 * Limits live in memory, so each server instance counts separately and a
 * restart clears them. A shared store would be needed for a hard guarantee.
 */
const windowMs = 10 * 60 * 1000;
const requestsPerWindow = 5;
const defaultDailyLimit = 50;

const requests = new Map<string, number[]>();
let day = '';
let modelCalls = 0;

/** Seconds to wait before the next request, or 0 when it is allowed. */
export function takeRequest(client: string, now = Date.now()): number {
  for (const [key, times] of requests) {
    const recent = times.filter((time) => now - time < windowMs);
    if (recent.length > 0) requests.set(key, recent);
    else requests.delete(key);
  }
  const times = requests.get(client) ?? [];
  const [oldest] = times;
  if (oldest !== undefined && times.length >= requestsPerWindow) {
    return Math.ceil((oldest + windowMs - now) / 1000);
  }
  requests.set(client, [...times, now]);
  return 0;
}

/** Counts one paid call. Returns false when the daily limit is used up. */
export function takeModelCall(now = new Date()): boolean {
  const today = now.toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    modelCalls = 0;
  }
  const configured = Number.parseInt(
    process.env.ASSISTANT_DAILY_LIMIT ?? '',
    10,
  );
  const limit = Number.isNaN(configured) ? defaultDailyLimit : configured;
  if (modelCalls >= limit) return false;
  modelCalls += 1;
  return true;
}
