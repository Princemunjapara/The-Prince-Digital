/**
 * Server-only content loaders with explicit failure signalling.
 * Never silently substitute demo content when the database fails.
 */

export type ContentResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export async function loadContent<T>(
  label: string,
  loader: () => Promise<T>,
): Promise<ContentResult<T>> {
  try {
    const data = await loader();
    return { ok: true, data };
  } catch (error) {
    console.error(`[content:${label}]`, error);
    return {
      ok: false,
      error: `Unable to load ${label} from the database.`,
    };
  }
}
