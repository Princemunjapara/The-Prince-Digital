import { handleRouteError, jsonOk } from "@/lib/server/api";
import { listPublishedTestimonials } from "@/lib/server/content";

export async function GET() {
  try {
    const items = await listPublishedTestimonials();
    return jsonOk(items);
  } catch (error) {
    return handleRouteError(error);
  }
}
