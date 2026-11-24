import { Suspense } from "react";
import type { ReactNode } from "react";

import { AdminGate, AdminLoading } from "@/features/admin/shell";

export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}
