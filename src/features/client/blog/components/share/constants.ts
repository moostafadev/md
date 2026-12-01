import type { ShareTarget } from "./types";

export const SHARE_SHOW_AFTER_PX = 320;

export const COPIED_RESET_MS = 2200;

export const SHARE_TARGETS: readonly ShareTarget[] = [
  {
    key: "whatsapp",
    name: "WhatsApp",
    className: "hover:bg-[#25d366] hover:text-white",
  },
  {
    key: "x",
    name: "X",
    className: "hover:bg-black hover:text-white",
  },
  {
    key: "facebook",
    name: "Facebook",
    className: "hover:bg-[#1877f2] hover:text-white",
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    className: "hover:bg-[#0a66c2] hover:text-white",
  },
  {
    key: "telegram",
    name: "Telegram",
    className: "hover:bg-[#26a5e4] hover:text-white max-sm:hidden",
  },
];
