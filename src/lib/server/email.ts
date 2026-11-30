import { getServerEnv, hasEmailConfigured } from "@/lib/server/env";

export type OutboundEmail = {
  to: string;
  subject: string;
  text: string;
};

/**
 * Email notification interface prepared for Resend (Phase 6).
 * Returns whether delivery was attempted and confirmed.
 */
export async function sendNotificationEmail(
  message: OutboundEmail,
): Promise<{ sent: boolean; reason?: string }> {
  if (!hasEmailConfigured()) {
    return {
      sent: false,
      reason: "Email provider is not configured (RESEND_API_KEY / EMAIL_FROM).",
    };
  }

  const env = getServerEnv();
  // Reserved for Phase 6 Resend integration — do not claim delivery without a provider response.
  void env;
  void message;
  return {
    sent: false,
    reason: "Resend integration ships in Phase 6.",
  };
}

export function getAdminNotificationAddress() {
  const env = getServerEnv();
  return env.ADMIN_NOTIFICATION_EMAIL || null;
}
