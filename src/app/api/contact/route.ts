import { handleRouteError, jsonError, jsonOk } from "@/lib/server/api";
import { submitContactInquiry } from "@/lib/server/inquiries";
import { enforceRateLimit } from "@/lib/server/rate-limit";
import {
  assertSameOrigin,
  getRequestIp,
  getUserAgent,
  hashIp,
} from "@/lib/server/security";
import { contactBodySchema } from "@/lib/server/validators";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);

    const ip = getRequestIp(request);
    await enforceRateLimit({
      key: `contact:${ip ?? "unknown"}`,
      limit: 5,
      windowMs: 15 * 60 * 1000,
    });

    const json = await request.json();
    const body = contactBodySchema.parse(json);

    // Honeypot field — bots that fill `website` are rejected quietly.
    if (body.website) {
      return jsonOk({
        received: true,
        inquiryId: null,
        emailQueued: false,
        emailNote: "Ignored.",
      });
    }

    const result = await submitContactInquiry({
      body,
      ipHash: hashIp(ip),
      userAgent: getUserAgent(request),
    });

    return jsonOk(
      {
        received: true,
        inquiryId: result.inquiryId,
        emailQueued: result.emailQueued,
        emailNote: result.emailNote,
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_ORIGIN") {
      return jsonError(403, "FORBIDDEN", "Invalid request origin.");
    }
    return handleRouteError(error);
  }
}
