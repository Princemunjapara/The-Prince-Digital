import { handleRouteError, jsonError, jsonOk } from "@/lib/server/api";
import { getPublishedPortfolioBySlug } from "@/lib/server/content";

type RouteProps = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: RouteProps) {
  try {
    const { slug } = await params;
    const project = await getPublishedPortfolioBySlug(slug);
    if (!project) {
      return jsonError(404, "NOT_FOUND", "Portfolio project not found.");
    }
    return jsonOk(project);
  } catch (error) {
    return handleRouteError(error);
  }
}
