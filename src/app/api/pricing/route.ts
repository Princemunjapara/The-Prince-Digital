import { handleRouteError, jsonOk } from "@/lib/server/api";
import { listPublishedPricing } from "@/lib/server/content";

export async function GET() {
  try {
    const items = await listPublishedPricing();
    return jsonOk(items);
  } catch (error) {
    return handleRouteError(error);
  }
}
