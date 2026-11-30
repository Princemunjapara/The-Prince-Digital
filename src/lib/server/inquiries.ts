import {
  InquiryType,
  LeadStatus,
  QuoteStatus,
  type Prisma,
} from "@/generated/prisma/client";
import { writeAuditLog } from "@/lib/server/audit";
import { prisma } from "@/lib/server/db";
import {
  getAdminNotificationAddress,
  sendNotificationEmail,
} from "@/lib/server/email";
import type { ContactBody, QuoteBody } from "@/lib/server/validators";

type Tx = Prisma.TransactionClient;

async function upsertLeadTx(
  tx: Tx,
  input: {
    email: string;
    fullName: string;
    phone: string;
    company: string;
    source: string;
  },
) {
  const existing = await tx.lead.findFirst({
    where: { email: { equals: input.email, mode: "insensitive" } },
    orderBy: { createdAt: "desc" },
  });

  if (existing) {
    return tx.lead.update({
      where: { id: existing.id },
      data: {
        fullName: input.fullName,
        phone: input.phone,
        company: input.company,
        source: input.source,
      },
    });
  }

  return tx.lead.create({
    data: {
      email: input.email.toLowerCase(),
      fullName: input.fullName,
      phone: input.phone,
      company: input.company,
      status: LeadStatus.NEW,
      source: input.source,
    },
  });
}

async function nextQuoteReference(tx: Tx) {
  const year = new Date().getUTCFullYear();
  const current = await tx.quoteSequence.findUnique({ where: { id: "quote" } });

  if (!current) {
    await tx.quoteSequence.create({
      data: { id: "quote", year, lastValue: 1 },
    });
    return `TPD-Q-${year}-00001`;
  }

  if (current.year !== year) {
    await tx.quoteSequence.update({
      where: { id: "quote" },
      data: { year, lastValue: 1 },
    });
    return `TPD-Q-${year}-00001`;
  }

  const updated = await tx.quoteSequence.update({
    where: { id: "quote" },
    data: { lastValue: { increment: 1 } },
  });

  return `TPD-Q-${year}-${String(updated.lastValue).padStart(5, "0")}`;
}

export async function submitContactInquiry(input: {
  body: ContactBody;
  ipHash: string | null;
  userAgent: string | null;
}) {
  const { body, ipHash, userAgent } = input;

  const result = await prisma.$transaction(async (tx) => {
    const lead = await upsertLeadTx(tx, {
      email: body.email,
      fullName: body.fullName,
      phone: body.phone,
      company: body.company,
      source: "contact-form",
    });

    const inquiry = await tx.inquiry.create({
      data: {
        type: InquiryType.CONTACT,
        fullName: body.fullName,
        email: body.email.toLowerCase(),
        phone: body.phone,
        company: body.company,
        services: body.services,
        budget: body.budget,
        timeline: body.timeline,
        description: body.description,
        ipHash,
        userAgent,
        leadId: lead.id,
      },
    });

    await tx.leadActivity.create({
      data: {
        leadId: lead.id,
        type: "INQUIRY_RECEIVED",
        summary: "Contact form inquiry received",
        meta: { inquiryId: inquiry.id },
      },
    });

    return { inquiry, leadId: lead.id };
  });

  await writeAuditLog({
    action: "CREATE",
    entityType: "Inquiry",
    entityId: result.inquiry.id,
    summary: "Public contact inquiry created",
    ipHash,
    meta: { type: "CONTACT" },
  });

  const admin = getAdminNotificationAddress();
  const emailResult = admin
    ? await sendNotificationEmail({
        to: admin,
        subject: `New contact inquiry from ${body.fullName}`,
        text: [
          `Name: ${body.fullName}`,
          `Email: ${body.email}`,
          `Phone: ${body.phone}`,
          `Company: ${body.company}`,
          `Services: ${body.services.join(", ")}`,
          `Budget: ${body.budget}`,
          `Timeline: ${body.timeline}`,
          "",
          body.description,
        ].join("\n"),
      })
    : { sent: false, reason: "ADMIN_NOTIFICATION_EMAIL is not set." };

  return {
    inquiryId: result.inquiry.id,
    emailQueued: emailResult.sent,
    emailNote: emailResult.reason,
  };
}

export async function submitQuoteRequest(input: {
  body: QuoteBody;
  ipHash: string | null;
  userAgent: string | null;
}) {
  const { body, ipHash, userAgent } = input;

  const result = await prisma.$transaction(async (tx) => {
    const lead = await upsertLeadTx(tx, {
      email: body.email,
      fullName: body.fullName,
      phone: body.phone,
      company: body.company,
      source: "quote-form",
    });

    const reference = await nextQuoteReference(tx);

    const matchedServices = await tx.service.findMany({
      where: { title: { in: body.services } },
      select: { id: true, title: true },
    });

    const quote = await tx.quote.create({
      data: {
        reference,
        status: QuoteStatus.DRAFT,
        fullName: body.fullName,
        email: body.email.toLowerCase(),
        phone: body.phone,
        company: body.company,
        budget: body.budget,
        timeline: body.timeline,
        description: body.description,
        leadId: lead.id,
        items: {
          create: body.services.map((title, index) => {
            const matched = matchedServices.find(
              (service) => service.title === title,
            );
            return {
              title,
              serviceId: matched?.id,
              sortOrder: index,
            };
          }),
        },
      },
    });

    const inquiry = await tx.inquiry.create({
      data: {
        type: InquiryType.QUOTE,
        fullName: body.fullName,
        email: body.email.toLowerCase(),
        phone: body.phone,
        company: body.company,
        services: body.services,
        budget: body.budget,
        timeline: body.timeline,
        description: body.description,
        ipHash,
        userAgent,
        leadId: lead.id,
      },
    });

    await tx.leadActivity.create({
      data: {
        leadId: lead.id,
        type: "QUOTE_REQUESTED",
        summary: `Quote request ${reference}`,
        meta: { quoteId: quote.id, inquiryId: inquiry.id },
      },
    });

    return { quote, inquiry, leadId: lead.id };
  });

  await writeAuditLog({
    action: "CREATE",
    entityType: "Quote",
    entityId: result.quote.id,
    summary: `Public quote request ${result.quote.reference}`,
    ipHash,
    meta: { reference: result.quote.reference },
  });

  const admin = getAdminNotificationAddress();
  const emailResult = admin
    ? await sendNotificationEmail({
        to: admin,
        subject: `New quote request ${result.quote.reference}`,
        text: [
          `Reference: ${result.quote.reference}`,
          `Name: ${body.fullName}`,
          `Email: ${body.email}`,
          `Phone: ${body.phone}`,
          `Company: ${body.company}`,
          `Services: ${body.services.join(", ")}`,
          `Budget: ${body.budget}`,
          `Timeline: ${body.timeline}`,
          "",
          body.description,
        ].join("\n"),
      })
    : { sent: false, reason: "ADMIN_NOTIFICATION_EMAIL is not set." };

  return {
    quoteId: result.quote.id,
    reference: result.quote.reference,
    inquiryId: result.inquiry.id,
    emailQueued: emailResult.sent,
    emailNote: emailResult.reason,
  };
}
