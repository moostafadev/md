"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/custom/button";
import { useDialog } from "@/providers/dialog";

import { FAQS_CONTENT } from "../content";
import { FaqForm } from "./FaqForm";

export function AddFaqButton() {
  const { openDialog } = useDialog();

  const handleClick = () => {
    openDialog({
      title: FAQS_CONTENT.form.addTitle,
      size: "xl",
      children: <FaqForm />,
    });
  };

  return (
    <Button color="MAIN" shadow className="w-fit" onClick={handleClick}>
      <Plus aria-hidden="true" className="size-4" />
      {FAQS_CONTENT.panel.add}
    </Button>
  );
}
