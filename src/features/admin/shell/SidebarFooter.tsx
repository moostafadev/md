import { Globe, LogOut } from "lucide-react";

import { SubmitButton } from "@/components/custom/submit-button";

import { ADMIN_CONTENT } from "../content";
import { logoutAction, visitSiteAction } from "./actions";

export function SidebarFooter() {
  const content = ADMIN_CONTENT.shell;

  return (
    <div className="flex flex-col gap-2 border-t border-border pt-4">
      <form action={visitSiteAction}>
        <SubmitButton
          variant="outline"
          color="NEUTRAL"
          className="w-full justify-start"
        >
          <Globe aria-hidden="true" className="size-4" />
          {content.visitSite}
        </SubmitButton>
      </form>

      <form action={logoutAction}>
        <SubmitButton
          variant="soft"
          color="DANGER"
          className="w-full justify-start"
        >
          <LogOut aria-hidden="true" className="size-4 rtl:rotate-180" />
          {content.logout}
        </SubmitButton>
      </form>
    </div>
  );
}
