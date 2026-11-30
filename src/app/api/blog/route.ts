import {
  getPagination,
  handleRouteError,
  jsonOk,
  parseSearchParams,
} from "@/lib/server/api";
import { listPublishedBlog } from "@/lib/server/content";
import { publicListQuerySchema } from "@/lib/server/validators";

export async function GET(request: Request) {
  try {
    const raw = Object.fromEntries(parseSearchParams(request.url).entries());
    const query = publicListQuerySchema.parse(raw);
    const { page, pageSize, skip, take } = getPagination(
      new URLSearchParams(
        Object.entries({
          page: String(query.page ?? 1),
          pageSize: String(query.pageSize ?? 12),
        }),
      ),
    );

    const { items, total } = await listPublishedBlog({
      skip,
      take,
      q: query.q,
      category: query.category,
      sort: query.sort,
    });

    return jsonOk(items, {
      meta: {
        page,
        pageSize,
        total,
        pageCount: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
