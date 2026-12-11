import { Suspense } from "react";
import type { Metadata } from "next";

import { AdminHomePage } from "@/features/admin/home";
import type { AdminHomePageProps } from "@/features/admin/home";
import { AdminLoading, getAdminNavItem } from "@/features/admin/shell";

export const metadata: Metadata = {
  title: getAdminNavItem("home").label,
};

export default function AdminHome({ searchParams }: AdminHomePageProps) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminHomePage searchParams={searchParams} />
    </Suspense>
  );
}
