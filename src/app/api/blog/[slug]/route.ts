import { handleRouteError, jsonError, jsonOk } from "@/lib/server/api";
import {
  getPublishedBlogBySlug,
  listRelatedBlog,
} from "@/lib/server/content";

type RouteProps = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: RouteProps) {
  try {
    const { slug } = await params;
    const article = await getPublishedBlogBySlug(slug);
    if (!article) {
      return jsonError(404, "NOT_FOUND", "Article not found.");
    }
    const related = await listRelatedBlog(slug, article.category?.slug);
    return jsonOk({ ...article, related });
  } catch (error) {
    return handleRouteError(error);
  }
}
