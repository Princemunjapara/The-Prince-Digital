import { handleRouteError, jsonOk } from "@/lib/server/api";
import { listPublishedFaqs } from "@/lib/server/content";

export async function GET() {
  try {
    const items = await listPublishedFaqs();
    return jsonOk(items);
  } catch (error) {
    return handleRouteError(error);
  }
}
