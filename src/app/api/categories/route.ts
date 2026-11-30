import { handleRouteError, jsonOk, parseSearchParams } from "@/lib/server/api";
import { listPublishedCategories } from "@/lib/server/content";

export async function GET(request: Request) {
  try {
    const type = parseSearchParams(request.url).get("type") ?? undefined;
    const items = await listPublishedCategories(type || undefined);
    return jsonOk(items);
  } catch (error) {
    return handleRouteError(error);
  }
}
