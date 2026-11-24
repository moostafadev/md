import type { Metadata } from "next";

import { LoginPage } from "@/features/admin/auth";
import { ADMIN_CONTENT } from "@/features/admin/content";

export const metadata: Metadata = {
  title: ADMIN_CONTENT.login.title,
};

export default function Login() {
  return <LoginPage />;
}
