import type { AuditAction, Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/server/db";

export async function writeAuditLog(input: {
  action: AuditAction;
  entityType: string;
  entityId?: string | null;
  summary: string;
  meta?: Prisma.InputJsonValue;
  actorId?: string | null;
  ipHash?: string | null;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId ?? null,
        summary: input.summary,
        meta: input.meta,
        actorId: input.actorId ?? null,
        ipHash: input.ipHash ?? null,
      },
    });
  } catch (error) {
    console.error("[audit]", error);
  }
}
