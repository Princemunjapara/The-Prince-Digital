import { handleRouteError, jsonError, jsonOk } from "@/lib/server/api";
import { getPublishedServiceBySlug } from "@/lib/server/content";

type RouteProps = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: RouteProps) {
  try {
    const { slug } = await params;
    const service = await getPublishedServiceBySlug(slug);
    if (!service) {
      return jsonError(404, "NOT_FOUND", "Service not found.");
    }
    return jsonOk(service);
  } catch (error) {
    return handleRouteError(error);
  }
}
