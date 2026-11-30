import { handleRouteError, jsonError, jsonOk } from "@/lib/server/api";
import { getSiteSettings } from "@/lib/server/content";

export async function GET() {
  try {
    const settings = await getSiteSettings();
    if (!settings) {
      return jsonError(404, "NOT_FOUND", "Site settings are not configured.");
    }
    return jsonOk(settings);
  } catch (error) {
    return handleRouteError(error);
  }
}
