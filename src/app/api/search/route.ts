import {
  getPagination,
  handleRouteError,
  jsonOk,
  parseSearchParams,
} from "@/lib/server/api";
import { searchPublishedContent } from "@/lib/server/content";
import { searchQuerySchema } from "@/lib/server/validators";

export async function GET(request: Request) {
  try {
    const raw = Object.fromEntries(parseSearchParams(request.url).entries());
    const query = searchQuerySchema.parse(raw);
    const { page, pageSize, skip, take } = getPagination(
      new URLSearchParams(
        Object.entries({
          page: String(query.page ?? 1),
          pageSize: String(query.pageSize ?? 20),
        }),
      ),
    );

    const { items, total } = await searchPublishedContent({
      q: query.q,
      skip,
      take,
    });

    return jsonOk(items, {
      meta: {
        page,
        pageSize,
        total,
        pageCount: Math.ceil(total / pageSize),
        q: query.q,
      },
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
