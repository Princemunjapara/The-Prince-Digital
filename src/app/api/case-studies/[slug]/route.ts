import { handleRouteError, jsonError, jsonOk } from "@/lib/server/api";
import { getPublishedCaseStudyBySlug } from "@/lib/server/content";

type RouteProps = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: RouteProps) {
  try {
    const { slug } = await params;
    const study = await getPublishedCaseStudyBySlug(slug);
    if (!study) {
      return jsonError(404, "NOT_FOUND", "Case study not found.");
    }
    return jsonOk(study);
  } catch (error) {
    return handleRouteError(error);
  }
}
