/** Booking URLs carry private credentials. Reject current and queued/referrer data. */
export function isBookingUrl(value: string): boolean {
  try {
    return /(^|\/)(?:book|personal-book)(?:\/|$)/.test(new URL(value, 'https://sundae.io').pathname);
  } catch { return false; }
}

export function containsBookingData(value: unknown): boolean {
  // SDK events may contain circular references or deeply nested replay data.
  // Never fail open or throw from a telemetry hook while reporting another error.
  // A getter can synthesize a fresh object on every read. Bound work even
  // when there is no repeated identity for the WeakSet to recognize.
  let remaining = 100_000;
  const pending: unknown[] = [value];
  const seen = new WeakSet<object>();
  try {
    while (pending.length) {
      const current = pending.pop();
      if (typeof current === 'string') {
        if (isBookingUrl(current) || /[?&](?:token|verificationId)=/.test(current)) return true;
      } else if (current && typeof current === 'object' && !seen.has(current)) {
        seen.add(current);
        for (const key of Object.keys(current)) {
          if (remaining-- <= 0) return true;
          pending.push((current as Record<string, unknown>)[key]);
        }
      }
    }
    return false;
  } catch {
    // An unreadable event cannot be cleared for submission.
    return true;
  }
}
