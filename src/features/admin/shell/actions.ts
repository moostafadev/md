"use server";

import { redirect } from "next/navigation";

import { destroySession } from "@/server/auth/session";
import { getLastPublicPath } from "@/server/navigation/last-page";

export async function logoutAction() {
  await destroySession();

  redirect(await getLastPublicPath());
}

export async function visitSiteAction() {
  redirect(await getLastPublicPath());
}
