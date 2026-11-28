import type { Ticket } from "@prisma/client";

import type { AdminTicket } from "./types";

export function toAdminTicket(record: Ticket): AdminTicket {
  return {
    id: record.id,
    clientType: record.clientType,
    status: record.status,
    locale: record.locale,
    firstName: record.firstName,
    lastName: record.lastName,
    whatsapp: record.whatsapp,
    companyName: record.companyName,
    jobTitle: record.jobTitle,
    companySize: record.companySize,
    interest: record.interest,
    choiceTitle: record.choiceTitle,
    offerTitle: record.offerTitle,
    employmentType: record.employmentType,
    workMode: record.workMode,
    notes: record.notes,
    createdAt: record.createdAt.toISOString(),
  };
}
