/**
 * Normalize Postgres URLs for `pg` / `@prisma/adapter-pg`.
 * Explicit `sslmode=verify-full` keeps today's secure behavior and silences
 * the upcoming pg-connection-string deprecation warning for `require`.
 */
export function normalizePostgresUrl(connectionString: string): string {
  try {
    const url = new URL(connectionString);
    const mode = url.searchParams.get("sslmode");
    if (mode === "require" || mode === "prefer" || mode === "verify-ca") {
      url.searchParams.set("sslmode", "verify-full");
    } else if (!mode && (url.protocol === "postgres:" || url.protocol === "postgresql:")) {
      // Hosted Postgres (e.g. Prisma Postgres) expects TLS.
      url.searchParams.set("sslmode", "verify-full");
    }
    return url.toString();
  } catch {
    return connectionString;
  }
}
