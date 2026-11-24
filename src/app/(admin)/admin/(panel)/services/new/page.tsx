import type { Metadata } from "next";

import { SERVICES_CONTENT, ServiceCreatePage } from "@/features/admin/services";

export const metadata: Metadata = {
  title: SERVICES_CONTENT.form.createTitle,
};

export default function AdminServiceNew() {
  return <ServiceCreatePage />;
}
