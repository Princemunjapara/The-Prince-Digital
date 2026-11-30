import { jsonError, jsonOk } from "@/lib/server/api";
import { checkDatabaseHealth } from "@/lib/server/db";

export async function GET() {
  try {
    const health = await checkDatabaseHealth();
    return jsonOk({
      status: "ok",
      database: health,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[health]", error);
    return jsonError(503, "DB_UNAVAILABLE", "Database health check failed.");
  }
}
