import type { AdminNavKey } from "../shell/types";

export type AdminPlaceholderProps = {
  section: Exclude<AdminNavKey, "home">;
};
