import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { LOGIN_PATH } from "@/server/auth/constants";
import { isAuthenticated } from "@/server/auth/session";

import { AdminShell } from "./AdminShell";

export async function AdminGate({ children }: { children: ReactNode }) {
  if (!(await isAuthenticated())) redirect(LOGIN_PATH);

  return <AdminShell>{children}</AdminShell>;
}
