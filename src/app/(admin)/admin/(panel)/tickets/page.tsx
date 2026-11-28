import { Suspense } from "react";
import type { Metadata } from "next";

import { AdminLoading, getAdminNavItem } from "@/features/admin/shell";
import { TicketsPage } from "@/features/admin/tickets";
import type { TicketsPageProps } from "@/features/admin/tickets";

export const metadata: Metadata = {
  title: getAdminNavItem("tickets").label,
};

export default function AdminTickets({ searchParams }: TicketsPageProps) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <TicketsPage searchParams={searchParams} />
    </Suspense>
  );
}
