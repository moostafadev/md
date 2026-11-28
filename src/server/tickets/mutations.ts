import { prisma } from "@/server/db/prisma";
import type { ManageableTicketStatusValue } from "@/shared/tickets/constants";
import type { TicketInput } from "@/shared/tickets/schema";

import type { TicketMeta } from "./types";

export async function createTicket(input: TicketInput, meta: TicketMeta) {
  const base = {
    firstName: input.firstName,
    lastName: input.lastName,
    whatsapp: input.whatsapp,
    notes: input.notes,
    locale: meta.locale,
    ipHash: meta.ipHash,
  };

  if (input.clientType === "company") {
    await prisma.ticket.create({
      data: {
        ...base,
        clientType: "COMPANY",
        companyName: input.companyName,
        jobTitle: input.jobTitle,
        companySize: input.companySize,
        offerTitle: input.offerTitle,
        employmentType: input.employmentType,
        workMode: input.workMode,
      },
    });

    return;
  }

  await prisma.ticket.create({
    data: {
      ...base,
      clientType: "CUSTOMER",
      interest: input.interest === "product" ? "PRODUCT" : "SERVICE",
      choiceId: input.choice,
      choiceTitle: meta.choiceTitle,
    },
  });
}

export async function setTicketStatus(
  id: string,
  status: ManageableTicketStatusValue,
) {
  const { count } = await prisma.ticket.updateMany({
    where: { id },
    data: { status },
  });

  return count > 0;
}

export async function markTicketViewed(id: string) {
  await prisma.ticket.updateMany({
    where: { id, status: "NEW" },
    data: { status: "VIEWED" },
  });

  return true;
}

export async function deleteTicket(id: string) {
  const { count } = await prisma.ticket.deleteMany({ where: { id } });

  return count > 0;
}
